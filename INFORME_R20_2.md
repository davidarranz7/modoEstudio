# ESTUDIO 20.2 — Claridad académica y presentación de respuestas DWCS

## Alcance
Base: ESTUDIO 20.1. Se conservan los 253 identificadores, unidades, modalidades, referencias, imágenes, fragmentos de código y salidas de DWCS, y el banco de 207 preguntas de Despregamento sin ningún cambio. Los tres PDF de DWCS reenviados son idénticos byte por byte a los incluidos; no se reemplazan. Se mantienen el algoritmo de prioridades del examen, la interfaz general, colores, tipografías, editor PHP, navegación, claves de persistencia y PDF. No se incorporan prácticas.

## Revisión editorial
- 45 enunciados reformulados: se eliminan preguntas que exigen recordar números de apartados y dependencias de tablas no visibles; las referencias quedan en la solución. Se reformulan situaciones que necesitaban contexto.
- 229 soluciones modificadas (incluye separación de párrafos, listas y correcciones editoriales/técnicas). Las comparaciones importantes, mecanismos de autenticación, ciclo de vida de cookies, sesiones, funciones y formularios tienen bloques específicos.
- U1-027: Jakarta EE, AMP y ASP.NET se distinguen mediante lenguaje, componentes y finalidad, con una conclusión.
- U1-043: pregunta por la clasificación de los servidores web, no por un número de apartado.
- U1-012: se nombran los casos correctos por su contenido, no por su posición en la lista.
- U2-008: se agrupan los delimitadores de comentario de una línea // y #, ya que tienen el mismo alcance; se mantiene la modalidad de relación y el identificador.
- U3-059: se explicitan los permisos del rol en el enunciado para que no se requiera recordar una tabla concreta.
- Los cambios en las opciones y relaciones son puntuales. Si un examen DWCS anterior contiene la pregunta de comentarios U2-008 y ya se habían elegido relaciones, conviene volver a responderla en un nuevo simulacro. No se reinician exámenes ni datos de Despregamento.

## Presentación
Nuevo componente `DwcsSolutionComponent`, únicamente para soluciones teóricas DWCS, con bloques separados, encabezados y listas. Se integra en las pantallas de estudio, revisión de examen y banco de preguntas. El texto se interpola de forma segura; no se interpreta como HTML. El contenido de Despregamento sigue pasando por su renderizador original. Las salidas PHP conservan su bloque de código independiente.

## Verificación ejecutada
- `npm run check`: superado. Incluye validación de los bancos, activos, TypeScript, plantillas Angular, 5025 simulaciones de selección, 390 comprobaciones específicas de cuotas, y pruebas de persistencia.
- `tools/check-r20-2-solutions.mjs`: superado. Las 253 soluciones mantienen su texto íntegro al dividirse en bloques; se verifica el caso Jakarta EE/AMP/ASP.NET, el test de servidores web y la ausencia de referencias numéricas en los enunciados.
- `python tools/check-r20-1-php.py`: 48 fragmentos PHP con salida exacta.
- `python tools/check-r20-1-http.py`: 7 escenarios HTTP reales.
- Comparación del ZIP final contra la base: archivos no incluidos en el listado de cambios conservados byte por byte. Sin node_modules ni resultados de compilación.

## Limitaciones
No se ha podido completar `ng build` en Linux: el entorno contiene esbuild de Windows y no el binario para Linux. La compilación de TypeScript y plantillas sí ha pasado. Se intentó una prueba del componente en Chromium, pero la política del entorno bloqueó la navegación al servidor local (`ERR_BLOCKED_BY_ADMINISTRATOR`). No se ha validado el resultado visual en navegador ni en iPhone físico. Las pruebas estructurales y de ejecución no garantizan la ausencia absoluta de errores académicos. La distribución de preguntas prioritarias se mantiene como criterio de estudio propio, no como predicción del examen.
