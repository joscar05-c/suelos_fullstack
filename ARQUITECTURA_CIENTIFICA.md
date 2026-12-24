# Arquitectura de Software y Modelado Agronómico: Edafix Perú — Sistema Offline-First para Fertilización de Café (*Coffea arabica*) y Cacao (*Theobroma cacao*)

> **Documento de Especificación Técnica y Arquitectónica para Artículo Científico**  
> **Producto Tecnológico:** Edafix Perú (`com.suelos.app`, v1.0.0 / Android `versionCode 8`)  
> **Arquitectura:** Clean Architecture + Client-Side Pure Domain Engine + Edge BaaS (Supabase PostgreSQL + Firebase Phone Auth)  
> **Coste de Operación en Servidor:** \$0.00 USD / mes (Free Tier sostenible para investigación y cooperativas)

---

## 1. Resumen Ejecutivo y Motivación

En las zonas cafetaleras y cacaoteras del Perú y Latinoamérica (Selva Central, San Martín, Amazonas, Cajamarca, Cusco y Puno), los productores y técnicos agrónomos enfrentan dos barreras estructurales para adoptar herramientas de agricultura de precisión:

1. **Brecha de Conectividad (Zonas Blancas de Telecomunicaciones):** Más del 70 % de las parcelas rurales carecen de cobertura celular continua (3G/4G/5G). Los sistemas cliente-servidor tradicionales fallan en campo por dependencia de latencia HTTP y disponibilidad de red.
2. **Costo de Infraestructura y Sostenibilidad:** El mantenimiento de servidores dedicados, contenedores VPS o microservicios monolíticos genera costos mensuales recurrentes que dificultan la continuidad de plataformas tecnológicas en proyectos académicos y pequeñas cooperativas agrarias.

Para resolver ambas limitaciones, se diseñó e implementó **Edafix Perú**, una aplicación móvil híbrida multiplataforma (**Android** vía Capacitor 7 y **Web/PWA**) con arquitectura **Offline-First de costo operativo cero (\$0.00/mes)**. El sistema desacopla completamente el motor matemático agronómico hacia la CPU del dispositivo móvil (*Client-Side Pure Engine*) y combina un modelo **Backend-as-a-Service (BaaS)** distribuido (**Supabase PostgreSQL** con Row Level Security + **Firebase Phone Auth SMS OTP**) con sincronización asíncrona diferida, gestión de catálogos dinámicos y exportación local de reportes en PDF.

---

## 2. Clean Architecture (Arquitectura Limpia)

El sistema implementa los principios de **Clean Architecture** (Martin, 2017), aislando el núcleo matemático agronómico de los frameworks de interfaz, almacenamiento y servicios en la nube:

```mermaid
flowchart TD
    UI["Capa de Presentación / UI<br/>Ionic 8 + Angular 20 Standalone + Tailwind CSS 4 + Capacitor 7<br/>(Landing, Onboarding, Calculadora Libre, Dashboard, Detalle Parcela/Cálculo, Admin, Privacidad)"]
    APP["Capa de Aplicación / Orquestación<br/>SueloService · ChacrasService · SyncService · AdminService · PdfExportService · FirebaseAuthService"]
    DOM["Capa de Dominio Agronómico (100% TypeScript Puro)<br/>SoilCalculationEngine · agronomic.models.ts · agronomic-tables.constant.ts"]
    INF["Capa de Infraestructura y Persistencia<br/>OfflineStorageService (LocalStorage) · SupabaseService (PostgreSQL + RLS + GIN) · Firebase Auth (SMS OTP)"]

    UI --> APP
    APP --> DOM
    APP --> INF
```

### Regla de Dependencia Estricta
El motor agronómico ([soil-calculation.engine.ts](file:///c:/laragon/www/suelos_fullstack/frontend-suelos/src/app/core/domain/engine/soil-calculation.engine.ts)) **no importa Angular, Ionic, Supabase, Firebase ni librerías externas**. Es TypeScript puro compilable de forma aislada, garantizando:
* **Determinismo matemático (100 %):** Verificado empíricamente sobre 1,000 ejecuciones consecutivas con salidas idénticas bit a bit.
* **Latencia sub-milisegundo:** Tiempo medio de ejecución local de **0.237 ms** (p50 = **0.105 ms**, p95 = **0.575 ms**, rendimiento de **4,182 cálculos/s** en ejecución aislada Node.js v24), frente a 300–1,500 ms típicos de peticiones HTTP en redes móviles rurales.
* **Portabilidad científica:** Reutilizable directamente en web, Android, pruebas automatizadas y auditorías de reproducibilidad sin levantar servidores.

---

## 3. Fundamentación Agronómica y Fórmulas del Motor

El motor implementa la metodología técnica documentada en la literatura agronómica de referencia para suelos tropicales y andinos:
* **DOC 1:** *Manual de Interpretación de Análisis de Suelo y Planes de Fertilización* (UNALM, Carvajal, ICAFE, Sánchez, Villagarcía, Guerrero, Sociedad Colombiana de la Ciencia del Suelo).
* **DOC 2:** *Programa de Asistentes Técnicos en Cafés Especiales* (JNC / INIA) y tablas de extracción nutricional para **Cacao (*Theobroma cacao* L.)** del INIA / Instituto de Cultivos Tropicales (ICT).

> La derivación completa, todas las tablas de constantes y la validación contra casos de referencia se detallan en [docs-cientificos/02_ESPECIFICACION_MATEMATICA_Y_VALIDACION.md](file:///c:/laragon/www/suelos_fullstack/docs-cientificos/02_ESPECIFICACION_MATEMATICA_Y_VALIDACION.md).

### 3.1. Peso de la Capa Arable (PCA)
Para una parcela de área $A$ (ha) y profundidad efectiva $h$ (m):

$$\text{PCA (t)} = (A \times 10{,}000\text{ m}^2/\text{ha}) \times \text{DA (t/m}^3) \times h\text{ (m)}$$

Donde la **Densidad Aparente ($\text{DA}$)** se asigna según la clase textural (Anexo 2 — UNALM, [agronomic-tables.constant.ts](file:///c:/laragon/www/suelos_fullstack/frontend-suelos/src/app/core/domain/constants/agronomic-tables.constant.ts#L31-L37)):
* **Arenoso:** $1.70\text{ g/cm}^3$
* **Franco Arenoso:** $1.60\text{ g/cm}^3$
* **Franco:** $1.50\text{ g/cm}^3$
* **Franco Arcilloso:** $1.35\text{ g/cm}^3$
* **Arcilloso:** $1.20\text{ g/cm}^3$

### 3.2. Suministro de Nutrientes del Suelo
1. **Nitrógeno disponible ($N_{\text{disp}}$, kg/ha):**
   $$N_{\text{disp}} = \text{PCA} \times \left(\frac{\%MO}{100}\right) \times 0.05 \times \left(\frac{\%\text{Min}}{100}\right) \times 1{,}000 \times 0.30$$
   *Con tasas de mineralización por región ecológica (Anexo 3 — UNALM): Costa $2.0\%$, Sierra $>4000\text{ m}$ $0.9\%$, Sierra $<4000\text{ m}$ $1.5\%$, Selva $>600\text{ m}$ $3.0\%$, Selva $<600\text{ m}$ $3.5\%$.*
2. **Fósforo disponible ($\text{P}_2\text{O}_{5,\text{disp}}$, kg/ha):**
   $$\text{P}_2\text{O}_{5,\text{disp}} = \left(\frac{P_{\text{ppm}} \times \text{PCA}}{1{,}000}\right) \times 2.29 \times 0.20$$
3. **Potasio disponible ($\text{K}_2\text{O}_{\text{disp}}$, kg/ha):**
   $$\text{K}_2\text{O}_{\text{disp}} = \left(\frac{K_{\text{ppm}} \times \text{PCA}}{1{,}000}\right) \times 1.205 \times 0.40$$
4. **Magnesio disponible ($\text{MgO}_{\text{disp}}$, kg/ha):**
   $$\text{MgO}_{\text{disp}} = (Mg_{\text{meq/100g}} \times 12.15 \times 10) \times \left(\frac{\text{PCA}}{1{,}000}\right) \times 1.658 \times 0.70$$
5. **Azufre disponible ($S_{\text{disp}}$, kg/ha):** Cuando el análisis reporta $S_{\text{ppm}}$, $S_{\text{disp}} = (S_{\text{ppm}} \times \text{PCA}) / 1{,}000$.

### 3.3. Balance Nutricional Multi-Cultivo con Interpolación Lineal Continua
El sistema soporta nativamente **Café (*Coffea arabica*, metas $10\text{–}60\text{ qq/ha}$)** y **Cacao (*Theobroma cacao*, metas $10\text{–}40\text{ qq/ha}$)**, además de cultivos extensibles dinámicamente desde el panel administrativo. Para metas intermedias (e.g., $25$ o $35\text{ qq/ha}$), el motor aplica **interpolación lineal continua** entre los niveles adyacentes del catálogo.

### 3.4. Algoritmo de Fertilización en Cascada con Deducción Multielemental
Los fertilizantes compuestos y orgánicos aportan nutrientes secundarios (por ejemplo, el **Guano de Isla** aporta $13\%\text{ N}$, $12\%\text{ P}_2\text{O}_5$, $2.5\%\text{ K}_2\text{O}$, $11\%\text{ CaO}$, $1.0\%\text{ MgO}$ y $1.5\%\text{ S}$; el **DAP** aporta $18\%\text{ N}$ y $46\%\text{ P}_2\text{O}_5$). Para evitar sobrefertilización y sobrecostos, el motor ejecuta una secuencia estricta en cascada con un acumulador estequiométrico de 11 elementos:

1. **Paso 1 — Fósforo ($\text{P}_2\text{O}_5$, eficiencia $25\%$):** Calcula la fuente fosfatada seleccionada y acumula sus aportes secundarios de $\text{N}$, $\text{K}_2\text{O}$, $\text{CaO}$ (solo fuentes orgánicas/enmiendas), $\text{MgO}$ y $\text{S}$.
2. **Paso 2 — Potasio ($\text{K}_2\text{O}$, eficiencia $70\%$):** Descuenta el $\text{K}_2\text{O}$ ya aportado en el Paso 1 antes de dosificar la fuente potásica.
3. **Paso 3 — Nitrógeno ($\text{N}$, eficiencia $60\%$):** Calcula la demanda teórica corregida por eficiencia y resta el $\text{N}$ acumulado por fuentes fosfatadas/potásicas previas.
4. **Paso 4 — Magnesio ($\text{MgO}$):** Si existe déficit neto, selecciona automáticamente **Dolomita** cuando $\text{pH} < 5.5$ o **Sulpomag** cuando $\text{pH} \ge 5.5$.
5. **Paso 5 — Azufre ($\text{S}$):** Si se reportó azufre y persiste déficit neto tras el acumulador, complementa con **Sulfato de Amonio**.
6. **Paso 6 — Enmienda Cálcica ($\text{CaO}$, eficiencia $70\%$):** Si $\text{Ca}/\text{Mg} < 5.0$, calcula el déficit de calcio con la regla del $10\%$ de área efectiva localizada y descuenta el $\text{CaO}$ ya aportado por fuentes orgánicas (e.g., Guano de Isla).
7. **Paso 7 — Cronograma Fenológico en 3 Épocas y Dosis por Planta:**
   * **Etapa 1 (Inicio de Floración, Mes 1–2):** 100 % de P, K, Mg, enmienda cálcica y cuota ajustada de N (descontando el N basal aportado por fuentes compuestas/orgánicas).
   * **Etapa 2 (Llenado de Grano, Mes 4–5):** Segunda cuota de N.
   * **Etapa 3 (Inicio de Maduración, Mes 7–8):** Tercera cuota de N.
   * **Conversión operativa:** Expresa cada aplicación en $\text{kg/ha}$, **sacos de 50 kg** y **gramos por planta** ($\text{g/planta} = (\text{kg/ha} / \text{densidad}) \times 1{,}000$; por defecto $5{,}000\text{ plantas/ha}$ en café y configurable para cacao u otros marcos de plantación).

---

## 4. Normalización de Base de Datos y Patrón Snapshot Inmutable

La persistencia en la nube utiliza **PostgreSQL gestionado en Supabase** (región Sudamérica `sa-east-1`), combinando **Tercera Forma Normal (3NF)** para catálogos maestros con **Snapshots JSONB inmutables** para resultados experimentales:

* **Catálogos y entidades 3NF:** `texturas_suelo`, `tasas_mineralizacion`, `factores_nutrientes`, `eficiencias_nutrientes`, `rangos_ideales`, `relaciones_cationicas`, `niveles_criticos_micro`, `requerimientos_cultivo`, `fuentes_fertilizantes`, `usuarios`, `chacras` y la vista agregada `v_chacras_resumen`.
* **Inmutabilidad científica (`calculos_suelo`):** Almacena `datos_entrada (JSONB)` y `resultados (JSONB)` congelados al instante del cálculo (~5.06 KB por registro) con índices GIN (`idx_calculos_resultados_gin`, `idx_calculos_datos_gin`). Así, futuras actualizaciones de catálogos desde el panel administrativo nunca alteran análisis históricos.

> El diccionario de datos completo y el diagrama Entidad-Relación se encuentran en [docs-cientificos/03_ARQUITECTURA_DATOS_Y_SEGURIDAD.md](file:///c:/laragon/www/suelos_fullstack/docs-cientificos/03_ARQUITECTURA_DATOS_Y_SEGURIDAD.md).

---

## 5. Arquitectura Offline-First y Sincronización Asíncrona Diferida

```mermaid
flowchart TD
    A["Acción del Usuario<br/>(Crear Parcela / Guardar Análisis)"] --> B{"¿Conectividad activa<br/>y chacra sincronizada?"}
    B -- "Sí" --> C["Inserción directa en Supabase Cloud"]
    C --> D["Caché local en LocalStorage<br/>syncStatus = 'SYNCED'"]
    C -. "Error de red" .-> E
    B -- "No" --> E["Persistencia en LocalStorage<br/>tempId = -Date.now()<br/>syncStatus = 'PENDING'"]
    E --> F["Evento window 'online' /<br/>Inicio de sesión con red"]
    F --> G["SyncService.syncAll()<br/>1. Push chacras PENDING<br/>2. Reemplazo en cascada ID (- → +)<br/>3. Push cálculos PENDING<br/>4. Actualizar contador reactivo"]
```

### Estrategia de Identificadores Temporales Negativos
Cuando un usuario crea una parcela o análisis sin conectividad, `OfflineStorageService` asigna un identificador negativo ($\text{tempId} = -\lvert\text{Date.now}()\rvert$), evitando colisiones con las secuencias positivas `bigint` de PostgreSQL. Al recuperar señal, `SyncService` inserta primero las parcelas pendientes, obtiene su `id` definitivo desde Supabase, reasigna en cascada `chacraId` en todos los análisis locales asociados y finalmente sincroniza los cálculos sin pérdida de integridad referencial.

Adicionalmente, `SueloService.syncCatalogosFromSupabase()` sincroniza en segundo plano las tablas maestras (`fuentes_fertilizantes`, `requerimientos_cultivo`, `texturas_suelo`, `tasas_mineralizacion`) hacia caché local, inyectándolas al motor offline mediante `SoilCalculationEngine.setCatalogosDinamicos()`.

---

## 6. Seguridad, Privacidad y Cumplimiento de Plataformas

1. **Autenticación sin contraseñas (Firebase Phone Auth SMS OTP + Invisible reCAPTCHA):** Elimina la fricción del manejo de contraseñas complejas en entornos rurales, sincronizando el perfil de usuario mediante `upsert` por `firebase_uid` en Supabase.
2. **Acceso libre en modo invitado:** La calculadora agronómica completa funciona sin requerir registro previo, reduciendo barreras de adopción.
3. **Row Level Security (RLS) y Roles:** Aislamiento estricto por usuario en PostgreSQL y control de acceso basado en roles (`ADMIN`, `PRODUCTOR`, `TECNICO`) con `adminGuard` para la gestión de catálogos.
4. **Cumplimiento Google Play Store:** Empaquetado Android nativo (`minSdkVersion 24`, `targetSdkVersion 36`, `app-release.aab` de **10.83 MB**), página de política de privacidad dedicada (`/privacidad`) y exención de responsabilidad técnica explícita.

---

## 7. Viabilidad Económica (\$0.00 USD / mes)

| Componente | Tier Utilizado | Consumo Estimado del Piloto | Costo Mensual |
| :--- | :--- | :--- | :--- |
| **Motor de Cálculo Agronómico** | Client-Side (CPU del smartphone) | Ilimitado (~0.24 ms/cálculo) | **\$0.00** |
| **Base de Datos (Supabase)** | Free Tier (500 MB PostgreSQL) | ~25 MB para 5,000 snapshots JSONB | **\$0.00** |
| **Autenticación (Firebase Auth)** | Spark/Blaze Free Tier (Phone OTP) | < 500 verificaciones/mes | **\$0.00** |
| **Distribución Web & Móvil** | Vercel (PWA) + Android Capacitor AAB | 5.60 MB web / 10.83 MB AAB | **\$0.00** |
| **Exportación de Reportes** | Client-Side (`jsPDF`) | Generación 100 % offline | **\$0.00** |
| **TOTAL OPERATIVO** | — | — | **\$0.00 USD** |
