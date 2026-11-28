# Informe ESTUDIO 18.0 — Despregamento teórico

## Alcance
- Sustituidas las 181 preguntas anteriores de Despregamento por 250 preguntas teóricas nuevas: UD1 55, UD2 195.
- Las 545 preguntas DWCS, los 18 proyectos PHP y el editor/laboratorio se conservan; se verificaron archivos clave byte a byte contra el ZIP de entrada.
- Se integran los dos PDF originales, 12 y 42 páginas, sin alteración; todas las preguntas nuevas incluyen sección, fuente y página.
- No se incorporan prácticas o tareas entregadas ni un simulador de terminal. No se asigna peso oficial a Despregamento sin las indicaciones de evaluación.
- Preguntas redactadas en castellano, conservando títulos originales gallegos y términos técnicos.
- Las respuestas de interpretación son de lectura y razonamiento, no código PHP ejecutable.
- Las parejas test/abierta y algunas variantes se etiquetan con conceptGroup para reducir repeticiones en simulacros; se admiten al agotar otros grupos.

## Interfaz
- Inicio: iniciar y continuar examen, acceso a asignaturas y favoritas; ajustes y banco accesibles como utilidades.
- Navegación principal: Inicio, Asignaturas, Favoritas. Se ocultan perfil, estadísticas y exámenes como pantallas principales; se conservan datos históricos y rutas internas necesarias para revisar resultados.
- Configuración de examen: unidades de una o varias asignaturas, modalidades combinables y cantidad. Corrección inmediata según el flujo de estudio anterior.
- Nota /10 con puntos por pregunta. Test múltiple: max(0, aciertos seleccionados / aciertos posibles − errores seleccionados / opciones incorrectas posibles). Relacionar: proporción de parejas correctas. Las demás objetivas: todo o nada. No es la rúbrica oficial.
- Respuestas abiertas: corrección manual correcta/incorrecta o continuar sin puntuar; las pendientes no cuentan hasta revisión, con nota provisional. La detección de conceptos clave queda para una fase posterior.
- Favoritas por ID. Reportes: input reactivo y reinicio del editor cuando cambia el ID; se conserva el reporte de cada pregunta.
- No se cambia la paleta. Se reutilizan estilos, con reglas puntuales para el selector y legibilidad.

## Cobertura de Despregamento

| UD | Apartado | Preguntas |
|---|---|---:|
| 1 | 1. Arquitecturas web | 28 |
| 1 | 2. Virtualización, nube y contenedores | 15 |
| 1 | 3. Servidores web | 7 |
| 1 | 4. Servidores de aplicacións | 5 |
| 2 | 1. Introdución aos servidores web | 6 |
| 2 | 2. Servidor web Apache — Instalación de Apache | 2 |
| 2 | 2.1. Iniciar, parar e reiniciar Apache | 8 |
| 2 | 2.10. Creación dun certificado dixital | 10 |
| 2 | 2.11. Autenticación e control de acceso | 19 |
| 2 | 2.12. Xestión de rexistros (logs) | 12 |
| 2 | 2.13. Módulo de monitorización: mod_status | 13 |
| 2 | 2.14. Directivas de seguridade e optimización de Apache | 26 |
| 2 | 2.15. Configuración do LDAP na Tarefa02.3 | 16 |
| 2 | 2.2. Ficheiros de configuración de Apache | 13 |
| 2 | 2.3. Sitios virtuais | 3 |
| 2 | 2.4. Directivas de configuración básicas | 23 |
| 2 | 2.5. Directivas de bloque | 12 |
| 2 | 2.6. Contexto das directivas | 3 |
| 2 | 2.7. Exemplo de contexto da directiva | 7 |
| 2 | 2.8. Módulos de Apache | 7 |
| 2 | 2.9. Fundamentos de criptografía | 15 |

## Pruebas ejecutadas
- `node tools/check-questions.mjs`: 795 preguntas, IDs, modalidades y archivos de imágenes válidos.
- `node tools/check-preserved-assets.mjs`: 78 recursos anteriores intactos.
- `node tools/check-selection.mjs`: 1.500 sesiones DWCS 70/30, sin duplicados y con cobertura.
- `node tools/check-des18.mjs`: 200 selecciones Despregamento sin conceptos agrupados repetidos, nota proporcional, mezcla de unidades/asignaturas, reportes independientes en servicio, favoritas y revisión de respuestas abiertas.
- Angular parseTemplate: 12 plantillas HTML analizadas sin errores de sintaxis.
- Comparación byte a byte del archivo DWCS, php-projects.ts, WASM, editor-engine.ts, laboratorio y PDF originales: correcta.
- No se ha completado el build de producción ni una prueba de navegador/iPhone: npm ci offline falló por paquetes no almacenados en caché; las dependencias de la versión previa son Windows y faltan módulos CodeMirror. Los chequeos TypeScript/Angular completos no pueden declararse superados.
- La prueba de persistencia anterior que usa esbuild no pudo arrancar por su binario Windows; las nuevas pruebas de servicio no dependen de esbuild.
- No se ha probado el componente de reportes en un navegador real; se comprobó la lógica por ID y el cambio a input reactivo.
- Los apartados del temario contienen alguna errata: en UD2 pág. 15 la condición de listado de web2 parece invertida; la respuesta nueva explicita que requiere Indexes habilitado y acceso permitido. No se ha modificado el PDF.

## Uso
Descomprimir en una carpeta nueva. Ejecutar npm ci y npm start. Para desplegar en Render, npm run build y usar la configuración existente. No copiar node_modules desde Windows/Linux. Conservar copia del progreso previo antes de actualizar. Los IDs antiguos de Despregamento no se reutilizan y sus registros históricos no se asignan a las preguntas nuevas.
