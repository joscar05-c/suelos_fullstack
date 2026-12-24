# 04. Matriz Comparativa (Estado del Arte), Viabilidad Económica y Limitaciones

Este documento establece el posicionamiento científico de **Edafix Perú** frente a las soluciones existentes de soporte a la decisión en fertilización de suelos, demuestra su viabilidad económica (*Total Cost of Ownership*) y declara de manera rigurosa las **amenazas a la validez** y **limitaciones**, tal como exigen los revisores de revistas Q1/Q2 (*SoftwareX*, *Smart Agricultural Technology*, *Computers and Electronics in Agriculture*).

---

## 1. Matriz Comparativa Frente a Soluciones Existentes

| Criterio Técnico / Agronómico | Hojas de Cálculo Tradicionales (Excel) | Calculadoras Web Institucionales / Online | Apps Agrícolas Comerciales de Precisión | **Edafix Perú (Este Trabajo)** |
| :--- | :---: | :---: | :---: | :---: |
| **Operación 100 % Offline en campo** | Parcial (solo PC/tablet, fórmulas frágiles en móvil) | ❌ Requiere internet continuo | Parcial (funciones avanzadas requieren nube) | ✅ **Offline-First nativo (motor local < 1 ms)** |
| **Sincronización diferida con nube** | ❌ Manual / propensa a conflictos | N/A (siempre online) | ✅ (sujeta a suscripción) | ✅ **Automática con cascada de IDs negativos** |
| **Algoritmo en cascada multielemental** *(deducción N, K₂O, CaO en fuentes compuestas/orgánicas)* | Parcial (frecuentemente omitido o manual) | ❌ / Limitado a NPK simple | Parcial | ✅ **Automático sobre 24 fuentes (incl. Guano de Isla, DAP, Dolomita)** |
| **Soporte multi-cultivo tropical (Café y Cacao)** | Específico por archivo | Generalmente monocultivo | Enfoque extensivo (maíz, trigo, soya) | ✅ **Café y Cacao + extensible vía panel Admin** |
| **Interpolación continua de metas (qq/ha)** | Rara vez | Tablas discretas fijas | Variable | ✅ **Interpolación lineal continua** |
| **Cálculo por planta (g/planta) y sacos (50 kg)** | Manual | Parcial | Enfoque kg/ha mecanizado | ✅ **kg/ha, sacos de 50 kg y g/planta** |
| **Cronograma fenológico fraccionado (3 etapas)** | Manual | ❌ | Parcial | ✅ **Automático (Floración, Llenado, Maduración)** |
| **Trazabilidad científica inmutable (Auditoría)** | ❌ Sobrescritura frecuente de celdas | Limitada | Propietaria | ✅ **Snapshots JSONB inmutables + índices GIN** |
| **Exportación de reportes PDF sin internet** | Requiere exportación manual de escritorio | Depende de servidor | Frecuentemente de pago | ✅ **Client-side offline (`jsPDF`, A4)** |
| **Acceso sin contraseñas / Modo invitado** | N/A | Variable | ❌ Requiere cuenta + suscripción | ✅ **Modo invitado + Firebase Phone SMS OTP** |
| **Costo mensual de servidor (TCO)** | \$0 (sin nube ni trazabilidad) | \$20–\$150 / mes (VPS/Cloud) | \$500–\$2,000+ / mes (SaaS) | ✅ **\$0.00 / mes (Free Tier Edge BaaS)** |
| **Reproducibilidad y código auditable** | Baja (macros/fórmulas ocultas) | ❌ Caja negra en servidor | ❌ Propietario cerrado | ✅ **Clean Architecture + script reproducible** |

---

## 2. Análisis Económico y de Sostenibilidad (TCO a 3 Años)

Para proyectos de investigación aplicada y cooperativas de pequeños caficultores/cacaoteros en regiones en desarrollo, el costo de infraestructura determina si el sistema sobrevive tras finalizar el financiamiento inicial:

| Escenario Arquitectónico | Infraestructura Mensual | Costo Anual | Costo a 3 Años | Riesgo de Abandono Post-Proyecto |
| :--- | :--- | :---: | :---: | :---: |
| **Arquitectura Tradicional** (VPS Backend + PostgreSQL gestionado + Hosting) | ~\$35–\$80 USD/mes | \$420–\$960 | \$1,260–\$2,880 | **Alto** (al terminar el fondo de tesis/proyecto) |
| **Edafix Perú** (Client-Side Pure Engine + Supabase Free Tier + Firebase Phone Auth + Capacitor Android) | **\$0.00 USD/mes** | **\$0.00** | **\$0.00** | **Muy bajo** (operación offline indefinida incluso sin nube) |

*Nota de escalabilidad:* Al ocupar cada snapshot JSONB únicamente **5.06 KB**, el nivel gratuito de 500 MB de Supabase permite almacenar teóricamente más de **80,000 análisis completos** (considerando índices GIN y metadatos), lo que cubre holgadamente cooperativas regionales enteras antes de requerir actualización de plan.

---

## 3. Declaración Formal de Contribuciones Científicas (Novelty Claims)

Para la sección *Introduction* y *Impact* del artículo, las contribuciones diferenciadoras de **Edafix Perú** se sintetizan en cuatro aportes verificables:

* **C1 (Ingeniería de Software):** Demostración de una arquitectura **Clean Architecture + Edge BaaS de costo operativo cero** que desplaza el 100 % del cómputo agronómico al borde (dispositivo móvil), logrando latencias sub-milisegundo (`0.237 ms`) y determinismo perfecto (`100 %`).
* **C2 (Modelado Agronómico):** Formalización computacional de un **algoritmo de fertilización en cascada con acumulador estequiométrico de 11 elementos** que cuantifica y deduce aportes secundarios de abonos orgánicos y fertilizantes compuestos, evitando sobrefertilizaciones de **14.8 %–50.6 % en Urea** y **16.0 % en Cal Agrícola**.
* **C3 (Resiliencia de Datos en Zonas Rurales):** Protocolo de **sincronización diferida con cascada de identificadores temporales negativos** combinado con **Snapshots JSONB inmutables**, resolviendo simultáneamente la desconexión rural y la reproducibilidad retrospectiva en investigaciones agrícolas.
* **C4 (Transferencia Tecnológica Inclusiva):** Diseño centrado en la inclusión digital rural (acceso libre sin registro, autenticación sin contraseña por SMS OTP, exportación PDF offline y dosificación práctica en gramos por planta y sacos de 50 kg).

---

## 4. Amenazas a la Validez, Limitaciones y Trabajo Futuro

Incluir esta sección de forma transparente fortalece significativamente la evaluación por pares en revistas internacionales:

### 4.1. Limitaciones Actuales del Sistema
1. **Dependencia de análisis de laboratorio previo:** Edafix Perú interpreta resultados físico-químicos estandarizados de laboratorio; no sustituye el muestreo de suelo ni estima parámetros mediante sensores ópticos/espectroscopía.
2. **Parámetros edafoclimáticos regionales:** Las tasas de mineralización de materia orgánica y eficiencias de absorción (Anexos 3, 4 y 7 de UNALM) corresponden a coeficientes agronómicos referenciales; suelos con alta fijación de fósforo (e.g., Andosoles volcánicos) o condiciones microclimáticas extremas pueden requerir calibración local.
3. **Validación agronómica de rendimiento en cosecha:** La validación actual demuestra exactitud matemática frente a la metodología de referencia (*verification*), pero la medición del incremento real de productividad en quintales/hectárea y retorno económico requiere ensayos experimentales en parcelas demostrativas durante 2–3 campañas agrícolas consecutivas.
4. **Límite de almacenamiento de `localStorage`:** En WebView/navegador, `localStorage` ofrece típicamente 5 MB (~1,010 snapshots completos); aunque sobrado para un productor individual o técnico, brigadas que gestionen miles de análisis offline por dispositivo se beneficiarán de migrar la capa `OfflineStorageService` a **IndexedDB / SQLite nativo** (facilitado por Clean Architecture sin tocar el dominio).

### 4.2. Hoja de Ruta de Trabajo Futuro (v1.1.0 – v2.0.0)
* **Optimización económica de mezclas (Programación Lineal):** Incorporar precios locales actualizados de fertilizantes para minimizar el costo total por hectárea sujeto a restricciones nutricionales y de pH.
* **Georreferenciación GPS y mapas de fertilidad:** Captura automática de coordenadas GNSS offline por parcela para generar mapas temáticos de acidez y deficiencias nutricionales a nivel de cuenca/cooperativa.
* **Migración de caché local a SQLite/IndexedDB** y **fraccionamiento paramétrico según la riqueza real de cada fuente nitrogenada** (Urea 45 %, Nitrato de Amonio 33 %, Sulfato de Amonio 21 %).
* **Validación de campo longitudinal** en parcelas piloto de Café y Cacao en Selva Central y Amazonía peruana.
