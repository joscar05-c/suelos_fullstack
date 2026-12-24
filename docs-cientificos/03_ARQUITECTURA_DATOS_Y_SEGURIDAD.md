# 03. Arquitectura de Datos, Diccionario de Datos y Gobernanza de Seguridad

Este documento describe formalmente el modelo de persistencia híbrida (**PostgreSQL en Supabase + Caché LocalStorage Offline-First**), el diccionario de datos auditado directamente contra los servicios de la aplicación, el protocolo de sincronización diferida y los controles de seguridad, privacidad y ética de datos exigidos en publicaciones científicas.

---

## 1. Diagrama Entidad-Relación (PostgreSQL 3NF + Patrón Snapshot JSONB)

```mermaid
erDiagram
    USUARIOS ||--o{ CHACRAS : "posee"
    CHACRAS ||--o{ CALCULOS_SUELO : "registra"
    USUARIOS ||--o{ CALCULOS_SUELO : "ejecuta"

    USUARIOS {
        bigint id PK
        text firebase_uid UK
        text telefono
        text nombre
        text email
        text rol "ADMIN | PRODUCTOR | TECNICO"
        boolean activo
        timestamptz updated_at
    }

    CHACRAS {
        bigint id PK
        text usuario_id FK "firebase_uid"
        text nombre
        numeric area_ha
        text ubicacion
        text descripcion
        timestamptz created_at
        timestamptz updated_at
    }

    CALCULOS_SUELO {
        bigint id PK
        bigint chacra_id FK
        text usuario_id FK "firebase_uid"
        text nombre_muestra
        jsonb datos_entrada "Snapshot inmutable + indice GIN"
        jsonb resultados "Snapshot inmutable + indice GIN"
        timestamptz created_at
    }

    FUENTES_FERTILIZANTES {
        bigint id PK
        text nombre
        text clasificacion
        numeric porc_n
        numeric porc_p2o5
        numeric porc_k2o
        numeric porc_cao
        numeric porc_mgo
        numeric porc_s
    }

    REQUERIMIENTOS_CULTIVO {
        bigint id PK
        text cultivo "Cafe | Cacao | extensible"
        numeric meta_quintales
        numeric n
        numeric p2o5
        numeric k2o
        numeric cao
        numeric mgo
        numeric s
        numeric b
        numeric cu
        numeric zn
        numeric mn
        numeric fe
    }

    TEXTURAS_SUELO {
        bigint id PK
        text nombre
        numeric densidad_aparente
    }

    TASAS_MINERALIZACION {
        bigint id PK
        text zona
        numeric tasa
    }
```

---

## 2. Diccionario de Datos (Auditado contra Servicios de Producción)

### 2.1. Entidades Operativas y de Auditoría Científica

| Tabla / Vista | Campo | Tipo | Descripción y Propósito Científico |
| :--- | :--- | :--- | :--- |
| **`usuarios`** | `firebase_uid` | `TEXT (UK)` | Identificador único federado desde Firebase Phone Auth (sincronizado vía `upsert` en `SupabaseService.ensureUserRegistered`). |
| | `telefono`, `nombre`, `email` | `TEXT` | Datos mínimos de perfil del productor o técnico. |
| | `rol` | `TEXT` | Rol de autorización (`ADMIN`, `PRODUCTOR`, `TECNICO`). |
| | `activo` | `BOOLEAN` | Estado lógico de la cuenta. |
| **`chacras`** | `id` | `BIGINT (PK)` | Identificador autoincremental en nube; en offline adopta `tempId = -|Date.now()|`. |
| | `usuario_id` | `TEXT (FK)` | Vincula la parcela con el `firebase_uid` del propietario (base para RLS). |
| | `nombre`, `area_ha` | `TEXT`, `NUMERIC` | Identificación de la parcela y superficie cultivada (ha). |
| | `ubicacion`, `descripcion` | `TEXT` | Referencia geográfica/localidad y notas agronómicas de la parcela. |
| **`calculos_suelo`** | `id`, `chacra_id`, `usuario_id` | `BIGINT`, `TEXT` | Claves de trazabilidad por parcela y usuario. |
| | `nombre_muestra` | `TEXT` | Código o etiqueta de la muestra de laboratorio (e.g., `"Lote Norte 2026"`). |
| | `datos_entrada` | `JSONB` | **Snapshot inmutable** del DTO `DatosEntradaCalculo` (pH, CE, MO, P, K, cationes, micronutrientes, cultivo, meta, densidad y fuentes). Indexado con GIN. |
| | `resultados` | `JSONB` | **Snapshot inmutable** del DTO `ResultadoCalculo` (PCA, suministros, CICE, balance nutricional, cascada, enmienda, cronograma en 3 etapas y alertas). Indexado con GIN. |
| **`v_chacras_resumen`** *(Vista)* | `id`, `nombre`, `areaHa`, `totalCalculos`, `ultimoCalculo` | Vista SQL | Vista agregada consumida por `ChacrasService.getChacras()` para renderizar el dashboard con latencia mínima. |

### 2.2. Catálogos Maestros Normalizados (3NF) con Sincronización Dinámica a Caché Local

Las tablas `fuentes_fertilizantes` (24 fuentes iniciales en 7 clasificaciones), `requerimientos_cultivo` (6 metas de Café + 4 metas de Cacao, extensibles vía `AdminService`), `texturas_suelo` (5 clases texturales) y `tasas_mineralizacion` (5 zonas ecológicas) se sincronizan dinámicamente desde Supabase hacia `localStorage` (`suelos_offline_catalogos`) mediante `SueloService.syncCatalogosFromSupabase()` e inyectan al motor puro vía `SoilCalculationEngine.setCatalogosDinamicos()`. Si el dispositivo nunca ha tenido conexión, el motor opera de forma transparente con las tablas certificadas compiladas en el binario (`agronomic-tables.constant.ts`).

---

## 3. Máquina de Estados de Sincronización Offline-First

El servicio [sync.service.ts](file:///c:/laragon/www/suelos_fullstack/frontend-suelos/src/app/core/services/sync.service.ts) y [offline-storage.service.ts](file:///c:/laragon/www/suelos_fullstack/frontend-suelos/src/app/core/services/offline-storage.service.ts) implementan un protocolo determinista de sincronización diferida que preserva integridad referencial entre entidades padre (`chacras`) e hijas (`calculos_suelo`):

```mermaid
sequenceDiagram
    participant U as Usuario en Campo (Sin Señal)
    participant CS as ChacrasService / SueloService
    participant LS as OfflineStorageService (LocalStorage)
    participant SS as SyncService
    participant SB as Supabase PostgreSQL

    U->>CS: Crea Parcela "Lote Cafetal 1" (Offline)
    CS->>LS: addPendingChacra() → tempId = -1735050001000 (PENDING)
    U->>CS: Ejecuta y guarda Análisis de Suelo (Offline)
    CS->>LS: addPendingCalculo(chacraId = -1735050001000, status = PENDING)
    Note over U,LS: Usuario regresa a zona con cobertura 4G/Wi-Fi
    U-->>SS: Evento window 'online' / inicio de sesión
    SS->>LS: getPendingChacras(uid)
    SS->>SB: INSERT INTO chacras (...) RETURNING id
    SB-->>SS: id definitivo = 42
    SS->>LS: updateChacraIdAfterSync(-1735050001000 → 42)
    Note over LS: Reemplazo en cascada de chacraId en cálculos hijos
    SS->>LS: getPendingCalculos(uid) (filtra chacraId > 0)
    SS->>SB: INSERT INTO calculos_suelo (chacra_id = 42, ...) RETURNING id
    SB-->>SS: id definitivo = 108
    SS->>LS: markCalculoAsSynced(tempCalcId → 108, status = SYNCED)
    SS-->>U: Actualiza contador reactivo pendingCount$ = 0
```

### Garantías de Integridad del Protocolo
1. **Prevención de colisiones de claves primarias:** Los IDs temporales son estrictamente negativos (`-Math.abs(Date.now())`), disjuntos del dominio positivo `BIGSERIAL` de PostgreSQL.
2. **Orden topológico garantizado:** Ningún cálculo con `chacraId < 0` se envía a la nube hasta que su parcela padre haya recibido un `id > 0` confirmado (`if (calc.chacraId < 0) continue;`).
3. **Bloqueo contra condiciones de carrera:** `SyncService` mantiene una bandera reactiva `isSyncingSubject` que evita ejecuciones concurrentes de `syncAll()` ante eventos intermitentes de red rural.
4. **Aislamiento multiusuario en dispositivo compartido:** Todas las lecturas/escrituras locales filtran explícitamente por `usuarioId`, permitiendo que varios técnicos compartan un mismo dispositivo sin mezclar registros.

---

## 4. Seguridad, Privacidad y Ética de Datos (Estándar para Revisión por Pares)

1. **Autenticación sin contraseñas (*Passwordless SMS OTP*):** Gestionada por Firebase Auth con protección anti-abuso `RecaptchaVerifier` invisible ([firebase-auth.service.ts](file:///c:/laragon/www/suelos_fullstack/frontend-suelos/src/app/services/firebase-auth.service.ts)). Reduce drásticamente el abandono por olvido de credenciales entre pequeños agricultores.
2. **Aislamiento de datos a nivel de fila (PostgreSQL RLS):** Las tablas operativas (`chacras`, `calculos_suelo`) aplican políticas de seguridad donde cada usuario autenticado solo accede a sus propios registros.
3. **Control de acceso basado en roles (RBAC):** Las rutas administrativas (`/admin`) requieren simultáneamente autenticación activa (`firebaseAuthGuard`) y rol `ADMIN` (`adminGuard`) para editar catálogos agronómicos globales.
4. **Minimización de datos y cumplimiento legal:**
   * Modo invitado completamente funcional sin recolección de datos personales.
   * Política de privacidad accesible directamente en `/privacidad` y `/privacy-policy`.
   * Exención de responsabilidad explícita aclarando que Edafix Perú es un sistema independiente de apoyo a la decisión sin afiliación gubernamental.
   * Para fines de publicación científica, los análisis históricos exportados desde `calculos_suelo` pueden anonimizarse fácilmente omitiendo `usuario_id` y `telefono` y conservando únicamente las variables agronómicas en `datos_entrada` y `resultados`.
