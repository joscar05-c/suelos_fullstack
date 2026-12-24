# 06. Plantilla de Manuscrito para Revista Científica Internacional (Elsevier *SoftwareX* / *Smart Agricultural Technology*)

Esta plantilla integra **todos los datos técnicos, ecuaciones y métricas verificadas de Edafix Perú** en el formato estándar exigido por revistas internacionales indexadas en Scopus/Web of Science (especialmente **Elsevier *SoftwareX*** y adaptable en minutos a ***Smart Agricultural Technology*** o ***Computers and Electronics in Agriculture***).

---

## 1. Propuestas de Título (En Inglés y Español)

* **Opción 1 (Ideal para *SoftwareX*):**  
  *Edafix Perú: An offline-first, zero-server-cost agronomic decision support system with stoichiometric cascading fertilization for Coffea arabica and Theobroma cacao*
* **Opción 2 (Ideal para *Smart Agricultural Technology* / *COMPAG*):**  
  *Design and validation of an offline-first mobile decision support system for precision soil fertilization in smallholder coffee and cacao systems*
* **Versión en Español (para revistas bilingües/iberoamericanas):**  
  *Edafix Perú: Sistema móvil offline-first de costo cero para la interpretación de análisis de suelo y fertilización en cascada en cultivos de café y cacao*

---

## 2. Highlights (Obligatorio en Elsevier — 3 a 5 viñetas, máx. 85 caracteres cada una)

* Offline-first mobile ADSS for coffee and cacao soil fertilization at \$0/month.
* Pure TypeScript engine runs in 0.24 ms locally with 100% deterministic outputs.
* Cascading deduction cuts redundant Urea by 14.8–50.6% and agricultural lime by 16%.
* Negative-ID deferred sync and immutable JSONB snapshots ensure field traceability.
* Validated against UNALM/INIA agronomic benchmarks with <0.01% numerical deviation.

*(Todas verificadas con <= 85 caracteres).*

---

## 3. Abstract (Inglés — ~205 palabras)

> Smallholder coffee (*Coffea arabica*) and cacao (*Theobroma cacao*) producers across Latin America face two persistent barriers to adopting precision fertilization tools: limited cellular connectivity in rural mountain and Amazonian zones, and unsustainable server operating costs for small cooperatives and research initiatives. We present **Edafix Perú**, an open, offline-first mobile and progressive web Agronomic Decision Support System (ADSS) built under Clean Architecture principles with zero recurring server costs (\$0.00/month). The software decouples a zero-dependency TypeScript domain engine (`SoilCalculationEngine`) directly onto the user's smartphone, executing soil fertility diagnostics, continuous yield-target interpolation, cationic balance evaluation, and a multi-element stoichiometric cascading fertilization algorithm that deducts secondary nutrient contributions from organic and compound fertilizers (e.g., Guano de Isla and DAP). Verification against reference agronomic methodologies (UNALM, ICAFE, JNC/INIA, and ICT) across four coffee and cacao scenarios yielded <0.01% numerical deviation, 100% bit-for-bit determinism, and 0.237 ms mean execution latency (4,182 calculations/s), while preventing 14.83–50.58% excess Urea and 16.02% excess lime applications. Deferred offline-to-cloud synchronization via negative temporary IDs, immutable JSONB snapshots in Supabase PostgreSQL, passwordless SMS OTP authentication, and offline PDF report generation make Edafix Perú a reproducible, low-barrier tool for precision agriculture in connectivity-constrained environments.

**Keywords:** Precision agriculture; Offline-first architecture; Soil fertility analysis; *Coffea arabica*; *Theobroma cacao*; Agronomic decision support system.

---

## 4. Estructura Detallada del Manuscrito (*SoftwareX* / IMRaD)

### Section 1. Motivation and Significance
* **Contexto:** Importancia socioeconómica del café (*Coffea arabica*) y cacao (*Theobroma cacao*) en Perú y Latinoamérica; brecha de conectividad rural (>70 % zonas cafetaleras sin cobertura continua) y pérdidas por sobrefertilización o dosificación empírica.
* **Brecha en la literatura:** Insertar versión resumida de la **Tabla Comparativa** de [04_MATRIZ_COMPARATIVA_ESTADO_DEL_ARTE.md](./04_MATRIZ_COMPARATIVA_ESTADO_DEL_ARTE.md) demostrando por qué las hojas de cálculo, apps online y SaaS comerciales no resuelven simultáneamente *offline-first + deducción en cascada + costo \$0/mes + trazabilidad inmutable*.
* **Objetivo:** Presentar el diseño arquitectónico, la formalización matemática, la verificación empírica y el impacto práctico de **Edafix Perú v1.0.0**.

### Section 2. Software Description
#### 2.1. Software Architecture
* Insertar **Figura 1:** Diagrama de Clean Architecture de 4 capas (Presentación Ionic 8 / Angular 20 / Capacitor 7 → Aplicación → Dominio TypeScript Puro → Infraestructura LocalStorage + Supabase PostgreSQL + Firebase Phone Auth) de [ARQUITECTURA_CIENTIFICA.md](../ARQUITECTURA_CIENTIFICA.md).
* Explicar el **Patrón Snapshot JSONB Inmutable** con índices GIN y la **Sincronización Diferida con Cascada de IDs Negativos** (**Figura 2:** diagrama de secuencia de [03_ARQUITECTURA_DATOS_Y_SEGURIDAD.md](./03_ARQUITECTURA_DATOS_Y_SEGURIDAD.md)).

#### 2.2. Software Functionalities and Agronomic Model
* Presentar de forma compacta las ecuaciones clave de [02_ESPECIFICACION_MATEMATICA_Y_VALIDACION.md](./02_ESPECIFICACION_MATEMATICA_Y_VALIDACION.md):
  * Peso de la Capa Arable ($\text{PCA}$), suministro edáfico ($N, \text{P}_2\text{O}_5, \text{K}_2\text{O}, \text{MgO}, S$), CICE y relaciones catiónicas.
  * Interpolación lineal continua multi-cultivo (Café $10\text{–}60\text{ qq/ha}$, Cacao $10\text{–}40\text{ qq/ha}$).
  * **Algoritmo en Cascada (5 pasos + Enmienda Cálcica + Cronograma en 3 épocas + g/planta)**.
* Describir funcionalidades operativas: modo invitado libre, autenticación passwordless SMS OTP, sincronización dinámica de catálogos vía panel admin, exportación de reportes A4 en PDF sin conexión.

### Section 3. Illustrative Examples and Validation
* **3.1. Illustrative Workflow (Capturas de pantalla reales de la app):**
  * **Figura 3 (compuesta a–d):** (a) Onboarding / Selector de cultivo (Café/Cacao), (b) Ingreso de análisis de laboratorio, (c) Diagnóstico de alertas + plan en cascada (kg/ha, sacos y g/planta), (d) Reporte PDF generado offline.
* **3.2. Mathematical Verification and Cascading Impact:**
  * Insertar **Tabla 1:** Matriz de exactitud analítica vs. `SoilCalculationEngine` (4 casos Café y Cacao, error $< 0.01\%$) y **Tabla 2:** Ahorro porcentual del algoritmo en cascada (-25.37 % Urea y -16.02 % Cal con Guano; -50.58 % Urea en Cacao con DAP) de [02_ESPECIFICACION_MATEMATICA_Y_VALIDACION.md](./02_ESPECIFICACION_MATEMATICA_Y_VALIDACION.md).
* **3.3. Computational Performance and Offline Storage Capacity:**
  * Reportar resultados del benchmark de 10,000 iteraciones (`0.237 ms` media, `p95 = 0.575 ms`, `4,182 calc/s`, `100 %` determinismo, `5.06 KB` por snapshot, `~1,010` registros en 5 MB `localStorage`, `10.83 MB` AAB Android).
* **3.4. Pilot Usability Evaluation (SUS/TAM — Completar tras aplicar el protocolo 05):**
  * Insertar resultados estadísticos del estudio piloto con tus testers/técnicos usando las tablas de [05_PROTOCOLO_EVALUACION_USABILIDAD_Y_CAMPO.md](./05_PROTOCOLO_EVALUACION_USABILIDAD_Y_CAMPO.md).

### Section 4. Impact, Limitations, and Future Work
* **Impacto en investigación y campo:** Democratización de la agricultura de precisión sin costos de nube; plataforma reproducible para tesistas, cooperativas e investigadores agronómicos; facilidad para agregar nuevos cultivos (e.g., palto, banano, papa) mediante el panel administrativo sin recompilar la app.
* **Limitaciones y trabajo futuro:** Resumir sección 4 de [04_MATRIZ_COMPARATIVA_ESTADO_DEL_ARTE.md](./04_MATRIZ_COMPARATIVA_ESTADO_DEL_ARTE.md).

### Section 5. Conclusions
* Síntesis de las 4 contribuciones verificadas (arquitectura offline \$0/mes, exactitud matemática y ahorro en cascada, resiliencia de sincronización e inclusión rural).

### Mandatory Journal Declarations
* **CRediT authorship contribution statement:** *(Definir roles: Conceptualization, Methodology, Software, Validation, Writing – original draft, Supervision).*
* **Declaration of Competing Interest:** The authors declare that they have no known competing financial interests or personal relationships that could have appeared to influence the work reported in this paper.
* **Data and Code Availability:** Código fuente disponible en `https://github.com/joscar05-c/suelos_fullstack` (v1.0.0) y archivado permanentemente en Zenodo (`DOI: [Completar]`). Todos los resultados numéricos y benchmarks son reproducibles ejecutando `node docs-cientificos/scripts/validar_motor.cjs`.
* **Ethics Statement:** *(Incluir consentimiento informado anónimo si se incluyen encuestas SUS/TAM con usuarios).*

---

## 5. Base Bibliográfica Inicial (BibTeX — Referencias Clave)

```bibtex
@book{martin2017clean,
  title     = {Clean Architecture: A Craftsman's Guide to Software Structure and Design},
  author    = {Martin, Robert C.},
  year      = {2017},
  publisher = {Prentice Hall}
}

@article{barker2022introducing,
  title     = {Introducing the {FAIR} Principles for research software},
  author    = {Barker, Michelle and Chue Hong, Neil P. and Katz, Daniel S. and Lamprecht, Anna-Lena and Martinez-Ortiz, Carlos and Psomopoulos, Fotis and Harrow, Jennifer and Castro, Leyla Jael and Gruenpeter, Morane and Martinez, Paula Andrea and Honeyman, Tom},
  journal   = {Scientific Data},
  volume    = {9},
  number    = {1},
  pages     = {622},
  year      = {2022},
  doi       = {10.1038/s41597-022-01710-x}
}

@incollection{brooke1996sus,
  title     = {{SUS}: A `Quick and Dirty' Usability Scale},
  author    = {Brooke, John},
  booktitle = {Usability Evaluation in Industry},
  pages     = {189--194},
  year      = {1996},
  publisher = {CRC Press}
}

@article{bangor2009determining,
  title     = {Determining What Individual {SUS} Scores Mean: Adding an Adjective Rating Scale},
  author    = {Bangor, Aaron and Kortum, Philip and Miller, James},
  journal   = {Journal of Usability Studies},
  volume    = {4},
  number    = {3},
  pages     = {114--123},
  year      = {2009}
}

@article{davis1989perceived,
  title     = {Perceived Usefulness, Perceived Ease of Use, and User Acceptance of Information Technology},
  author    = {Davis, Fred D.},
  journal   = {MIS Quarterly},
  volume    = {13},
  number    = {3},
  pages     = {319--340},
  year      = {1989},
  doi       = {10.2307/249008}
}

@book{carvajal1984cafeto,
  title     = {Cafeto: Cultivo y Fertilizaci{\'o}n},
  author    = {Carvajal, Jos{\'e} F.},
  edition   = {2},
  year      = {1984},
  publisher = {Instituto Internacional de la Potasa (IIP), Berna}
}

@manual{unalm_suelos,
  title        = {Manual de Interpretaci{\'o}n de An{\'a}lisis de Suelos y Formulaci{\'o}n de Planes de Fertilizaci{\'o}n},
  organization = {Universidad Nacional Agraria La Molina (UNALM)},
  address      = {Lima, Per{\'u}},
  note         = {Metodolog{\'i}a de referencia (DOC 1)}
}

@manual{jnc_inia_cafe,
  title        = {Programa de Asistentes T{\'e}cnicos en Caf{\'e}s Especiales: Nutrici{\'o}n y Fertilizaci{\'o}n},
  organization = {Junta Nacional del Caf{\'e} (JNC) / Instituto Nacional de Innovaci{\'o}n Agraria (INIA)},
  address      = {Lima, Per{\'u}},
  note         = {Metodolog{\'i}a de referencia (DOC 2)}
}
```

> **Consejo para el envío a revista Q1/Q2:** Complementa esta base bibliográfica con **15–20 artículos recientes (2022–2026)** de revistas como *Computers and Electronics in Agriculture*, *Smart Agricultural Technology* y *SoftwareX* sobre aplicaciones móviles de agricultura de precisión, sistemas *offline-first* en países en desarrollo y balance nutricional en café y cacao.
