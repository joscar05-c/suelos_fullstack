# 05. Protocolo de Evaluación Empírica: Usabilidad (SUS / TAM) y Pruebas de Campo Offline

Las revistas científicas internacionales solicitan evidencia empírica con usuarios reales para respaldar las afirmaciones de usabilidad, utilidad percibida y confiabilidad en campo. Este protocolo está listo para aplicarse a tus verificadores de la prueba cerrada, estudiantes de agronomía, técnicos de campo y productores cafetaleros/cacaoteros ($n \ge 15\text{–}30$ participantes para un estudio piloto sólido).

---

## 1. Diseño del Estudio Empírico

* **Población objetivo:** Productores de café/cacao, asistentes técnicos agrónomos, cooperativistas y estudiantes de últimos ciclos de Ingeniería Agronómica.
* **Tamaño muestral recomendado:** Mínimo **$n = 15$** (óptimo **$n = 25\text{–}40$**) para reportar estadística descriptiva robusta (media, desviación estándar, mediana, rango intercuartílico e intervalo de confianza al 95 %).
* **Consentimiento informado:** Al inicio del formulario (Google Forms o impreso en campo), incluir una casilla de aceptación voluntaria indicando que las respuestas son anónimas, no recopilan datos personales sensibles y se usarán únicamente con fines de investigación académica.

### Tareas Estandarizadas Antes de Responder la Encuesta (Protocolo Think-Aloud / Campo)
Cada participante debe completar 5 tareas concretas en su dispositivo Android (registrando tiempo de completado y si logró completarla sin ayuda):

| ID | Tarea de Evaluación | Condición de Red | Métrica Registrada |
| :-: | :--- | :---: | :--- |
| **T1** | Completar el onboarding de 3 pasos y acceder a la calculadora en modo invitado | Sin internet (Modo Avión) | Éxito (Sí/No) + Tiempo (s) |
| **T2** | Ingresar un análisis de suelo de prueba (Café 20 qq/ha) con Guano de Isla y generar el plan | Sin internet (Modo Avión) | Éxito (Sí/No) + Tiempo (s) |
| **T3** | Cambiar el cultivo a Cacao (25 qq/ha) e interpretar las alertas diagnósticas y dosis por planta | Sin internet (Modo Avión) | Éxito (Sí/No) + Tiempo (s) |
| **T4** | Crear una parcela, guardar el análisis offline y exportar el reporte en PDF | Sin internet (Modo Avión) | Éxito (Sí/No) + PDF generado |
| **T5** | Desactivar Modo Avión, verificar sincronización automática (`PENDING` → `SYNCED`) y consultar el historial | Con red (4G / Wi-Fi) | Éxito de sincronización (%) |

---

## 2. Instrumento 1: System Usability Scale (SUS — Brooke, 1996)

Escala estándar internacional de **10 ítems** en escala Likert de **1 (Totalmente en desacuerdo)** a **5 (Totalmente de acuerdo)**:

| # | Ítem en Español (Aplicar al Usuario) | Equivalente Estándar en Inglés (Para el Paper) | Polaridad |
| :-: | :--- | :--- | :---: |
| 1 | Creo que me gustaría utilizar **Edafix Perú** con frecuencia en mi trabajo de campo. | I think that I would like to use this system frequently. | Positiva (+) |
| 2 | Encontré la aplicación innecesariamente compleja. | I found the system unnecessarily complex. | Negativa (-) |
| 3 | Pensé que la aplicación era fácil de usar. | I thought the system was easy to use. | Positiva (+) |
| 4 | Creo que necesitaría el apoyo de un técnico informático para poder utilizar esta aplicación. | I think that I would need the support of a technical person to be able to use this system. | Negativa (-) |
| 5 | Encontré que las diversas funciones de la aplicación estaban bien integradas. | I found the various functions in this system were well integrated. | Positiva (+) |
| 6 | Pensé que había demasiada inconsistencia en la aplicación. | I thought there was too much inconsistency in this system. | Negativa (-) |
| 7 | Imagino que la mayoría de las personas aprenderían a usar esta aplicación muy rápidamente. | I would imagine that most people would learn to use this system very quickly. | Positiva (+) |
| 8 | Encontré la aplicación muy incómoda o engorrosa de usar. | I found the system very cumbersome to use. | Negativa (-) |
| 9 | Me sentí muy seguro al utilizar la aplicación. | I felt very confident using the system. | Positiva (+) |
| 10 | Necesité aprender muchas cosas antes de poder empezar a usar la aplicación. | I needed to learn a lot of things before I could get going with this system. | Negativa (-) |

### Fórmula de Puntuación SUS (0 a 100)
Para cada participante $k$:

$$\text{SUS}_k = 2.5 \times \left[ \sum_{i \in \{1,3,5,7,9\}} (x_{k,i} - 1) + \sum_{j \in \{2,4,6,8,10\}} (5 - x_{k,j}) \right]$$

* **Criterio de interpretación internacional (Bangor et al., 2009):**
  * $\ge 85$: Excelente / *Best imaginable*
  * $71.4\text{–}84.9$: Bueno (*Good*, aceptable para publicación internacional)
  * $68.0$: Promedio global de la industria (*Benchmark* mínimo recomendable)
  * $< 51$: Deficiente (requiere rediseño UX)

---

## 3. Instrumento 2: Adopción Rural y Utilidad Percibida (Módulo TAM Adaptado — Davis, 1989)

Agregar 5 preguntas breves (Likert 1–5) específicas para tecnología agrícola rural:

1. **Utilidad percibida (PU1):** Edafix Perú me permite calcular recomendaciones de fertilización más rápido que mediante métodos manuales o tablas impresas.
2. **Utilidad percibida (PU2):** La expresión de dosis en *gramos por planta* y *sacos de 50 kg* facilita la aplicación práctica en campo.
3. **Confiabilidad Offline (OR1):** Poder realizar cálculos y generar reportes PDF sin cobertura de internet es fundamental para mi zona agrícola.
4. **Claridad Agronómica (AC1):** Las alertas de pH, relaciones catiónicas y deficiencias de micronutrientes son comprensibles y útiles para tomar decisiones.
5. **Intención de uso (BI1):** Recomendaría Edafix Perú a otros productores, técnicos o cooperativas cafetaleras/cacaoteras.

---

## 4. Plantillas de Tablas de Resultados (Listas para Completar con Datos del Piloto)

### Tabla A. Caracterización de Participantes ($n = \text{[Completar]}$)

| Perfil del Participante | Cantidad ($n$) | Porcentaje (%) | Experiencia Promedio (años) |
| :--- | :---: | :---: | :---: |
| Productores cafetaleros / cacaoteros | `[ ]` | `[ ] %` | `[ ]` |
| Técnicos agrónomos / Asistentes de campo | `[ ]` | `[ ] %` | `[ ]` |
| Estudiantes / Investigadores en Agronomía | `[ ]` | `[ ] %` | `[ ]` |
| **Total** | **`[ ]`** | **100 %** | **`[ ]`** |

### Tabla B. Resultados de Desempeño en Tareas y Resiliencia Offline

| Tarea | Tasa de Éxito (%) | Tiempo Medio (s) ± DE | Errores de Sincronización |
| :--- | :---: | :---: | :---: |
| **T1:** Onboarding + Acceso invitado offline | `[ ] %` | `[ ] ± [ ]` | N/A |
| **T2:** Cálculo Café + Guano en cascada (offline) | `[ ] %` | `[ ] ± [ ]` | N/A |
| **T3:** Cálculo Cacao + Diagnóstico (offline) | `[ ] %` | `[ ] ± [ ]` | N/A |
| **T4:** Guardado local + Exportación PDF (offline) | `[ ] %` | `[ ] ± [ ]` | N/A |
| **T5:** Sincronización automática al reconectar | `[ ] %` | `[ ] ± [ ]` | `0 %` *(objetivo)* |

### Tabla C. Resumen Estadístico SUS y TAM

| Indicador | Media | Desviación Estándar (DE) | Mediana | Mín – Máx | Interpretación |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Puntaje Global SUS (0–100)** | `[ ]` | `[ ]` | `[ ]` | `[ ] – [ ]` | `[Bueno / Excelente]` |
| **Utilidad Percibida (TAM, 1–5)** | `[ ]` | `[ ]` | `[ ]` | `[ ] – [ ]` | `[Alta]` |
| **Confiabilidad Offline (1–5)** | `[ ]` | `[ ]` | `[ ]` | `[ ] – [ ]` | `[Muy alta]` |
| **Intención de Adopción (1–5)** | `[ ]` | `[ ]` | `[ ]` | `[ ] – [ ]` | `[Alta]` |
