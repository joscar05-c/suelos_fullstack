# 01. Metadatos del Software y Protocolo de Reproducibilidad (Estándar Elsevier *SoftwareX* & FAIR4RS)

Este documento proporciona las tablas obligatorias de metadatos de software exigidas por revistas científicas internacionales de software de investigación (en particular **Elsevier *SoftwareX***, *Journal of Open Source Software — JOSS*, y anexos de reproducibilidad en *Smart Agricultural Technology* y *Computers and Electronics in Agriculture*), así como la lista de verificación **FAIR4RS** (*Findable, Accessible, Interoperable, Reusable for Research Software*).

---

## 1. Tabla de Metadatos del Código (Code Metadata — *SoftwareX*)

> **Nota para el envío:** Reemplaza los campos marcados con `[Completar]` (como el DOI de Zenodo o la versión etiquetada) inmediatamente antes del envío final a la revista.

| Nr. | Descripción de Metadato (*Code metadata description*) | Valor para **Edafix Perú** |
| :--- | :--- | :--- |
| **C1** | Current code version | `v1.0.0` (Android `versionCode 8`) |
| **C2** | Permanent link to code/repository used for this code version | `https://github.com/joscar05-c/suelos_fullstack` *(crear tag `v1.0.0` y archivar en Zenodo)* |
| **C3** | Permanent link to Reproducible Capsule / Archive DOI | `[Generar DOI en Zenodo tras crear Release v1.0.0]` |
| **C4** | Legal Code License | MIT License ([LICENSE](../LICENSE)) *(o cambiar a Apache-2.0 si la institución lo requiere)* |
| **C5** | Code versioning system used | Git |
| **C6** | Software code languages, tools, and services used | TypeScript 5.9, Angular 20.3, Ionic 8.0, Capacitor 7.6 (Android), Tailwind CSS 4.2, RxJS 7.8, jsPDF 4.2, PostgreSQL (Supabase), Firebase Auth (Phone SMS OTP), Java 17 / Gradle (Android SDK 36) |
| **C7** | Compilation requirements, operating environments & dependencies | Node.js `>= 20.x` (validado en `v24.21.0`), npm `>= 10.x`; ejecución web en cualquier navegador moderno (Chrome, Edge, Safari, Firefox); ejecución móvil en **Android 7.0+ (`minSdkVersion 24`, `targetSdkVersion 36`)** |
| **C8** | If available Link to developer documentation/manual | [README.md](../README.md), [ARQUITECTURA_CIENTIFICA.md](../ARQUITECTURA_CIENTIFICA.md) y carpeta `docs-cientificos/` |
| **C9** | Support email for questions | `pizangojosec@gmail.com` |

---

## 2. Tabla de Metadatos del Software Ejecutable (Software Metadata — *SoftwareX*)

| Nr. | Descripción de Metadato (*Software metadata description*) | Valor para **Edafix Perú** |
| :--- | :--- | :--- |
| **S1** | Current software version | `1.0.0` (`com.suelos.app`, `versionCode 8`) |
| **S2** | Permanent link to executables of this version | Google Play Store (`com.suelos.app`) / Release `app-release.aab` (10.83 MB) |
| **S3** | Permanent link to Reproducible Capsule | `node docs-cientificos/scripts/validar_motor.cjs` (verificación determinista offline del dominio) |
| **S4** | Legal Software License | MIT License (código fuente) / Distribución gratuita para agricultores y técnicos |
| **S5** | Computing platforms / Operating Systems | Android (`API 24–36`), Web / Progressive Web App (Windows, macOS, Linux, iOS navegador) |
| **S6** | Installation requirements & dependencies | Dispositivo Android 7.0+ con >= 30 MB de espacio libre; navegador moderno para versión Web/PWA. Sin necesidad de conexión a internet para la calculadora agronómica ni generación PDF. |
| **S7** | If available, link to user manual | Onboarding interactivo de 3 pasos integrado en la app + Caso Ilustrativo en [02_ESPECIFICACION_MATEMATICA_Y_VALIDACION.md](./02_ESPECIFICACION_MATEMATICA_Y_VALIDACION.md) |
| **S8** | Support email for questions | `pizangojosec@gmail.com` |

---

## 3. Cumplimiento de Principios FAIR4RS (Barker et al., 2022)

| Principio | Criterio Internacional | Estado en Edafix Perú | Evidencia / Acción Recomendada |
| :--- | :--- | :---: | :--- |
| **F — Findable** | Identificador persistente y metadatos legibles por máquina | ✅ / ⏳ | [`CITATION.cff`](../CITATION.cff) creado. **Acción final:** vincular GitHub con Zenodo y publicar release `v1.0.0` para obtener DOI permanente. |
| **A — Accessible** | Recuperable mediante protocolo estándar abierto (HTTPS/Git) | ✅ | Repositorio Git + distribución Android Play Store + acceso libre en modo invitado sin registro. |
| **I — Interoperable** | Formatos estándar de intercambio de datos | ✅ | Entradas/salidas estructuradas en JSON tipado (`DatosEntradaCalculo` / `ResultadoCalculo`), exportación de reportes en PDF (A4) y persistencia estándar PostgreSQL/JSONB. |
| **R — Reusable** | Licencia clara, arquitectura desacoplada y pruebas reproducibles | ✅ | Licencia [`LICENSE`](../LICENSE), motor puro TypeScript compilable sin framework (`SoilCalculationEngine`), pruebas unitarias y script reproducible `validar_motor.cjs`. |

---

## 4. Protocolo de Reproducibilidad Paso a Paso (Para Revisores)

### 4.1. Entorno de Referencia Verificado
* **Sistema operativo de verificación:** Windows (compatible con Linux/macOS)
* **Runtime JavaScript:** Node.js `v24.21.0` / npm `11.19.0`
* **Compilador TypeScript:** `typescript ~5.9.0`
* **Tamaño de artefactos verificados:**
  * Web production bundle (`frontend-suelos/www`): **5.60 MB**
  * Android App Bundle (`app-release.aab`): **10.83 MB**

### 4.2. Verificación Independiente del Motor Científico (Sin Internet ni Credenciales)
Cualquier revisor puede auditar la exactitud matemática, el determinismo y la latencia del núcleo agronómico en menos de 10 segundos:

```bash
# 1. Clonar el repositorio y entrar a la carpeta del frontend
git clone https://github.com/joscar05-c/suelos_fullstack.git
cd suelos_fullstack/frontend-suelos
npm install

# 2. Ejecutar el script reproducible de validación y benchmark desde la raíz
cd ..
node docs-cientificos/scripts/validar_motor.cjs
```

El script realiza automáticamente:
1. Compilación aislada de `src/app/core/domain/engine/soil-calculation.engine.ts` a JavaScript puro CommonJS (demostrando cero dependencias de Angular/Ionic/Supabase/Firebase).
2. Ejecución de los **4 escenarios de validación agronómica** (Café simple, Café con Guano de Isla en cascada, Café interpolado 35 qq/ha con DAP, y Cacao ácido 25 qq/ha con Dolomita).
3. Verificación automática de tolerancia numérica contra los valores analíticos manuales esperados.
4. Verificación de **determinismo bit a bit** (1,000 iteraciones idénticas).
5. Benchmark de latencia sobre **10,000 ejecuciones** (media, p50, p95, p99, throughput y tamaño de snapshot JSON).

### 4.3. Procedimiento para Archivar la Versión Científica en Zenodo (DOI)
Antes de someter el manuscrito a la revista internacional:
1. Confirma que no existan llaves privadas (`.jks`, credenciales secretas de producción) rastreadas en el repositorio público si decides abrirlo; añade `*.jks` y `*.pem` a `.gitignore` si el repositorio se hace público.
2. Inicia sesión en [zenodo.org](https://zenodo.org) con tu cuenta de GitHub y activa la integración del repositorio `joscar05-c/suelos_fullstack`.
3. Crea un **GitHub Release** con el tag `v1.0.0` (incluyendo los cambios de `docs-cientificos/`).
4. Zenodo generará automáticamente un **DOI citable** (ej. `10.5281/zenodo.XXXXXXX`).
5. Inserta ese DOI en `CITATION.cff`, `README.md`, la tabla **C3** de este documento y la sección *Data and Code Availability* del manuscrito.
