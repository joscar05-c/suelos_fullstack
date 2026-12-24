#!/usr/bin/env node
/**
 * Script Reproducible de Validación Agronómica y Benchmark — Edafix Perú (v1.0.0)
 *
 * Propósito científico:
 *  1. Compila en aislamiento el núcleo puro TypeScript (SoilCalculationEngine),
 *     demostrando 0 dependencias con Angular, Ionic, Supabase o Firebase.
 *  2. Ejecuta 4 casos de prueba agronómicos (Café y Cacao) y verifica la exactitud
 *     numérica contra valores analíticos de referencia (UNALM / ICAFE / JNC / INIA / ICT).
 *  3. Cuantifica el ahorro de fertilizantes generado por el Algoritmo en Cascada.
 *  4. Mide determinismo (1,000 corridas) y latencia de ejecución (10,000 corridas).
 *
 * Uso desde la raíz del repositorio:
 *   node docs-cientificos/scripts/validar_motor.cjs
 */

const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { performance } = require('node:perf_hooks');

const rootDir = path.resolve(__dirname, '..', '..');
const frontendDir = path.join(rootDir, 'frontend-suelos');
const engineTsPath = path.join(
  frontendDir,
  'src',
  'app',
  'core',
  'domain',
  'engine',
  'soil-calculation.engine.ts'
);

const tscJsPath = path.join(frontendDir, 'node_modules', 'typescript', 'bin', 'tsc');

if (!fs.existsSync(tscJsPath)) {
  console.error('Error: No se encontró el compilador TypeScript en frontend-suelos/node_modules.');
  console.error('Ejecuta primero: cd frontend-suelos && npm install');
  process.exit(1);
}

const tmpOutDir = fs.mkdtempSync(path.join(os.tmpdir(), 'edafix-domain-validation-'));

try {
  // 1. Compilación aislada del dominio agronómico puro
  execFileSync(
    process.execPath,
    [
      tscJsPath,
      engineTsPath,
      '--outDir',
      tmpOutDir,
      '--module',
      'commonjs',
      '--target',
      'es2022',
      '--moduleResolution',
      'node',
      '--esModuleInterop',
      '--skipLibCheck',
    ],
    { cwd: frontendDir, stdio: 'pipe' }
  );

  const compiledEnginePath = path.join(tmpOutDir, 'engine', 'soil-calculation.engine.js');
  const { SoilCalculationEngine } = require(compiledEnginePath);

  // 2. Casos de validación (Café y Cacao)
  const caso1 = {
    cultivo: 'Cafe',
    areaHa: 1,
    profundidadMetros: 0.15,
    idTextura: 4, // Franco Arcilloso (DA = 1.35)
    materiaOrganica: 3.0,
    fosforoPpm: 10.5,
    potasioPpm: 210,
    idZona: 4, // Selva > 600 (3.0%)
    ph: 4.6,
    ce: 0.11,
    caIntercambiable: 7.17,
    mgIntercambiable: 1.9,
    kIntercambiable: 0.48,
    naIntercambiable: 0.36,
    acidezIntercambiable: 1.1,
    b_ppm: 0.7,
    cu_ppm: 8.0,
    zn_ppm: 3.2,
    mn_ppm: 47.8,
    fe_ppm: 136.9,
    metaRendimiento: 20,
    idFuenteN: 3, // Urea
    idFuenteP: 5, // SFT
    idFuenteK: 6, // KCl
    idFuenteCa: 17, // Cal Agrícola
    densidadPlantasHa: 5000,
  };

  const caso2 = { ...caso1, idFuenteP: 13 }; // Guano de Isla

  const caso3 = {
    cultivo: 'Cafe',
    areaHa: 1,
    profundidadMetros: 0.2,
    idTextura: 3, // Franco (DA = 1.50)
    materiaOrganica: 4.2,
    fosforoPpm: 8.0,
    potasioPpm: 160,
    idZona: 5, // Selva < 600 (3.5%)
    ph: 5.2,
    ce: 0.25,
    caIntercambiable: 5.5,
    mgIntercambiable: 1.4,
    kIntercambiable: 0.35,
    naIntercambiable: 0.2,
    acidezIntercambiable: 0.8,
    b_ppm: 0.25,
    cu_ppm: 1.2,
    zn_ppm: 2.5,
    mn_ppm: 12.0,
    fe_ppm: 60.0,
    metaRendimiento: 35, // Interpolación 30 <-> 40
    idFuenteN: 3, // Urea
    idFuenteP: 8, // DAP
    idFuenteK: 6, // KCl
    idFuenteCa: 17, // Cal Agrícola
    densidadPlantasHa: 5000,
  };

  const caso4 = {
    cultivo: 'Cacao',
    areaHa: 1,
    profundidadMetros: 0.2,
    idTextura: 4, // Franco Arcilloso (DA = 1.35)
    materiaOrganica: 3.5,
    fosforoPpm: 9.0,
    potasioPpm: 140,
    idZona: 5, // Selva < 600 (3.5%)
    ph: 4.8,
    ce: 0.18,
    caIntercambiable: 4.5,
    mgIntercambiable: 0.08,
    kIntercambiable: 0.3,
    naIntercambiable: 0.15,
    acidezIntercambiable: 1.8,
    b_ppm: 0.2,
    cu_ppm: 0.35,
    zn_ppm: 3.0,
    mn_ppm: 20.0,
    fe_ppm: 80.0,
    s_ppm: 5.0,
    metaRendimiento: 25, // Interpolación 20 <-> 30 Cacao
    idFuenteN: 3, // Urea
    idFuenteP: 8, // DAP
    idFuenteK: 6, // KCl
    idFuenteCa: 19, // Dolomita
    densidadPlantasHa: 1111,
  };

  const r1 = SoilCalculationEngine.calcular(caso1);
  const r2 = SoilCalculationEngine.calcular(caso2);
  const r3 = SoilCalculationEngine.calcular(caso3);
  const r4 = SoilCalculationEngine.calcular(caso4);

  const checks = [
    ['Caso 1 - PCA (t)', r1.pcaToneladas, 2025.0, 0.01],
    ['Caso 1 - N disponible (kg/ha)', r1.nitrogenoDisponibleKg, 27.3375, 0.01],
    ['Caso 1 - P2O5 disponible (kg/ha)', r1.fosforoDisponibleKg, 9.7382, 0.01],
    ['Caso 1 - K2O disponible (kg/ha)', r1.potasioDisponibleKg, 204.9705, 0.01],
    ['Caso 1 - Urea sin cascada (kg/ha)', r1.recomendacion_fertilizacion.Nitrogeno.cantidad_kg_ha, 313.56, 0.05],
    ['Caso 1 - SFT (kg/ha)', r1.recomendacion_fertilizacion.Fosforo.cantidad_kg_ha, 71.84, 0.05],
    ['Caso 1 - Cal Agrícola sin cascada (kg/ha)', r1.enmienda_calcica.kg_comercial_ha, 337.69, 0.05],
    ['Caso 2 - Guano de Isla (kg/ha)', r2.recomendacion_fertilizacion.Fosforo.cantidad_kg_ha, 275.4, 0.05],
    ['Caso 2 - Urea con cascada (kg/ha)', r2.recomendacion_fertilizacion.Nitrogeno.cantidad_kg_ha, 234.0, 0.05],
    ['Caso 2 - Cal Agrícola con cascada (kg/ha)', r2.enmienda_calcica.kg_comercial_ha, 283.6, 0.05],
    ['Caso 3 - Café 35 qq N requerido (interpolado)', r3.balanceNutricional.N.requerido, 196.0, 0.01],
    ['Caso 3 - DAP (kg/ha)', r3.recomendacion_fertilizacion.Fosforo.cantidad_kg_ha, 178.33, 0.05],
    ['Caso 3 - Urea con cascada DAP (kg/ha)', r3.recomendacion_fertilizacion.Nitrogeno.cantidad_kg_ha, 409.59, 0.05],
    ['Caso 4 - Cacao 25 qq N requerido (interpolado)', r4.balanceNutricional.N.requerido, 112.5, 0.01],
    ['Caso 4 - DAP Cacao (kg/ha)', r4.recomendacion_fertilizacion.Fosforo.cantidad_kg_ha, 294.53, 0.05],
    ['Caso 4 - Urea Cacao con cascada (kg/ha)', r4.recomendacion_fertilizacion.Nitrogeno.cantidad_kg_ha, 115.1, 0.05],
    ['Caso 4 - Dolomita automática pH < 5.5 (kg/ha)', r4.recomendacion_fertilizacion.Magnesio.cantidad_kg_ha, 35.2, 0.05],
    ['Caso 4 - Sulfato de Amonio para Azufre (kg/ha)', r4.recomendacion_fertilizacion.Azufre.cantidad_kg_ha, 6.25, 0.05],
  ];

  let passed = 0;
  console.log('=== VALIDACIÓN AGRONÓMICA EDAFIX PERÚ (v1.0.0) ===\n');
  for (const [label, actual, expected, tol] of checks) {
    const diff = Math.abs(actual - expected);
    const ok = diff <= tol;
    if (ok) passed++;
    console.log(
      `${ok ? '[OK]' : '[FAIL]'} ${label}: motor=${actual} | analítico=${expected} | Δ=${diff.toFixed(4)}`
    );
  }

  // 3. Determinismo (1,000 ejecuciones)
  const baseline = JSON.stringify(r2);
  let detOk = 0;
  for (let i = 0; i < 1000; i++) {
    if (JSON.stringify(SoilCalculationEngine.calcular(caso2)) === baseline) detOk++;
  }

  // 4. Benchmark de latencia (10,000 ejecuciones tras warmup)
  for (let i = 0; i < 1000; i++) SoilCalculationEngine.calcular(caso2);
  const N = 10000;
  const times = [];
  const tStart = performance.now();
  for (let i = 0; i < N; i++) {
    const t0 = performance.now();
    SoilCalculationEngine.calcular(caso2);
    times.push(performance.now() - t0);
  }
  const totalMs = performance.now() - tStart;
  times.sort((a, b) => a - b);
  const meanMs = times.reduce((a, b) => a + b, 0) / N;
  const p50Ms = times[Math.floor(N * 0.5)];
  const p95Ms = times[Math.floor(N * 0.95)];
  const p99Ms = times[Math.floor(N * 0.99)];
  const snapshotBytes = Buffer.byteLength(
    JSON.stringify({ datos_entrada: caso2, resultados: r2 }),
    'utf8'
  );

  console.log('\n=== RESUMEN DE VERIFICACIÓN Y BENCHMARK ===');
  console.log(`Verificaciones matemáticas: ${passed}/${checks.length} aprobadas`);
  console.log(`Determinismo bit a bit:     ${detOk}/1000 (${((detOk / 1000) * 100).toFixed(1)}%)`);
  console.log(`Latencia media (${N}x):   ${meanMs.toFixed(4)} ms (p50=${p50Ms.toFixed(4)} ms, p95=${p95Ms.toFixed(4)} ms, p99=${p99Ms.toFixed(4)} ms)`);
  console.log(`Throughput sostenido:       ${Math.round((N / totalMs) * 1000)} cálculos/segundo`);
  console.log(`Tamaño snapshot JSONB:      ${snapshotBytes} bytes (~${(snapshotBytes / 1024).toFixed(2)} KB)`);
  console.log(`Ahorro cascada Caso 2:      Urea -${(((313.56 - 234.0) / 313.56) * 100).toFixed(2)}% | Cal -${(((337.69 - 283.6) / 337.69) * 100).toFixed(2)}%`);

  if (passed !== checks.length || detOk !== 1000) {
    process.exitCode = 1;
  }
} finally {
  fs.rmSync(tmpOutDir, { recursive: true, force: true });
}
