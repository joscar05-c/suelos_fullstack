# Edafix Perú — Offline-First Agronomic Decision Support System for Coffee (*Coffea arabica*) and Cacao (*Theobroma cacao*) Fertilization

[![Version](https://img.shields.io/badge/version-1.0.0%20(Android%20v8)-brightgreen.svg)](./frontend-suelos/android/app/build.gradle)
[![Architecture](https://img.shields.io/badge/architecture-Offline--First%20%7C%20Clean%20Architecture-blue.svg)](./ARQUITECTURA_CIENTIFICA.md)
[![Stack](https://img.shields.io/badge/stack-Angular%2020%20%7C%20Ionic%208%20%7C%20Capacitor%207-3880FF.svg)](./frontend-suelos/package.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

**Edafix Perú** (`com.suelos.app`) es un sistema móvil y web progresivo de soporte a decisiones agronómicas (*Agronomic Decision Support System — ADSS*) diseñado bajo principios de **Clean Architecture** y paradigma **Offline-First** con costo operativo de servidor de **\$0.00 USD/mes**. Permite a productores, técnicos de campo, cooperativas e investigadores interpretar análisis físico-químicos de suelo y generar planes de fertilización precisos en zonas rurales sin cobertura celular.

---

## Contribuciones Científicas Principales

1. **Motor Agronómico Puro en Cliente (*Zero-Dependency Domain Engine*):** Implementación determinista en TypeScript puro (`SoilCalculationEngine`) de la metodología de balance nutricional (UNALM, ICAFE, JNC/INIA, ICT), ejecutándose en **0.237 ms** en promedio sin conectividad ni servidores backend.
2. **Algoritmo de Fertilización en Cascada con Compensación Estequiométrica:** Secuencia de cálculo $\text{P}_2\text{O}_5 \to \text{K}_2\text{O} \to \text{N} \to \text{MgO} \to \text{S} \to \text{CaO}$ que descuenta automáticamente aportes secundarios de fertilizantes compuestos y orgánicos (e.g., Guano de Isla, DAP), demostrando reducciones de hasta **25.37 % en Urea** y **16.02 % en Cal Agrícola** (hasta **50.58 % en Urea** en cacao con DAP) frente a esquemas sin deducción.
3. **Sincronización Diferida Offline-First con Cascada de IDs Negativos:** Persistencia local en `localStorage` mediante identificadores temporales negativos ($\text{tempId} = -\lvert\text{Date.now}()\rvert$) y reconciliación referencial automática hacia PostgreSQL (Supabase) al recuperar señal.
4. **Trazabilidad Científica mediante Snapshots JSONB Inmutables:** Congelamiento íntegro de entradas y resultados (`~5.06 KB` por análisis) indexados con GIN para auditoría retrospectiva y reproducibilidad de campo.

---

## Estructura del Repositorio y Documentación Científica

```text
suelos_fullstack/
├── README.md                              # Guía principal y reproducibilidad (FAIR4RS)
├── CITATION.cff                           # Metadatos de citación académica (CFF v1.2.0)
├── LICENSE                                # Licencia de software (MIT)
├── ARQUITECTURA_CIENTIFICA.md             # Especificación técnica y arquitectónica central
├── docs-info/                             # Documentos agronómicos de referencia (DOC 1 y DOC 2)
├── docs-cientificos/                      # Paquete documental para revista internacional
│   ├── 01_METADATOS_SOFTWARE_Y_REPRODUCIBILIDAD.md
│   ├── 02_ESPECIFICACION_MATEMATICA_Y_VALIDACION.md
│   ├── 03_ARQUITECTURA_DATOS_Y_SEGURIDAD.md
│   ├── 04_MATRIZ_COMPARATIVA_ESTADO_DEL_ARTE.md
│   ├── 05_PROTOCOLO_EVALUACION_USABILIDAD_Y_CAMPO.md
│   ├── 06_PLANTILLA_MANUSCRITO_REVISTA_INTERNACIONAL.md
│   └── scripts/
│       └── validar_motor.cjs              # Script reproducible de validación y benchmark
└── frontend-suelos/                       # Aplicación Angular 20 + Ionic 8 + Capacitor 7 (Android)
    └── src/app/core/domain/               # Núcleo agronómico puro (sin dependencias externas)
```

---

## Reproducibilidad Rápida (Para Revisores e Investigadores)

### Requisitos del Entorno
* **Node.js:** `>= 20.x` (verificado en `v24.21.0`) y `npm >= 10.x`
* **Android (opcional, para compilar AAB/APK):** JDK 17, Android SDK 36 (`minSdkVersion 24`, `targetSdkVersion 36`)

### 1. Reproducir la Validación Matemática y el Benchmark del Motor (sin credenciales en la nube)
El motor agronómico es 100 % autónomo. Para compilarlo en aislamiento y reproducir exactamente los **4 casos de validación (Café y Cacao)** y el **benchmark de 10,000 iteraciones** reportados en la documentación científica:

```bash
cd frontend-suelos
npm install
cd ..
node docs-cientificos/scripts/validar_motor.cjs
```

### 2. Ejecutar la Aplicación en Modo Desarrollo (Web/PWA)
```bash
cd frontend-suelos
npm install
npm start
```
> La calculadora agronómica es accesible directamente en modo invitado sin iniciar sesión (`/home`). Para persistencia en la nube y autenticación SMS OTP, configure las credenciales de Supabase y Firebase en `frontend-suelos/src/environments/`.

### 3. Compilar el Paquete Android (Capacitor)
```bash
cd frontend-suelos
npm run build
npx cap sync android
```

---

## Cómo Citar este Software

Si utilizas **Edafix Perú** o su motor de cálculo agronómico en una investigación, por favor cita el software utilizando los metadatos en [`CITATION.cff`](./CITATION.cff) o el siguiente bloque BibTeX (actualiza el DOI tras archivar la versión `v1.0.0` en Zenodo):

```bibtex
@software{pizango2026edafix,
  author       = {Pizango, Jos{\'e} Carlos},
  title        = {{Edafix Per{\'u}: An Offline-First Agronomic Decision Support System for Coffee and Cacao Fertilization}},
  version      = {1.0.0},
  year         = {2026},
  url          = {https://github.com/joscar05-c/suelos_fullstack},
  note         = {Android package com.suelos.app (versionCode 8)}
}
```

---

## Exención de Responsabilidad Técnica
Edafix Perú es una herramienta tecnológica independiente de apoyo a la decisión agronómica basada en literatura científica publicada. No sustituye el criterio profesional de un ingeniero agrónomo colegiado ni mantiene afiliación con entidades gubernamentales.
