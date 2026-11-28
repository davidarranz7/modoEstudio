# Informe R19

## Contenido

Se reemplazan los 250 registros de Despregamento y se retiran los 545 registros de DWCS. El único banco activo contiene 207 preguntas nuevas: 47 de UD1 y 160 de UD2. Se han redactado enunciados y soluciones de manera independiente, evitando trasladar fragmentos de respuestas de test a preguntas abiertas. Los identificadores, enunciados y soluciones son únicos. Hay 116 grupos de conceptos para diversificar simulacros. Las variantes de casos son didácticas, no enunciados oficiales. La referencia de cada pregunta corresponde al PDF de la unidad; se incluyen cuatro recortes de los documentos originales. Los dos PDF coinciden byte a byte con los proporcionados. Las aclaraciones sobre el alcance de configuraciones indican sus condiciones; el aparente error de redacción del ejemplo de Indexes de la UD2 se trata explícitamente en la solución pertinente.

## Aplicación

Una sola asignatura visible. Los bancos anteriores y los exámenes guardados de versiones anteriores no se cargan. El catálogo impide importar IDs antiguos. Se conservan los estilos y flujos de R18.1. Las preguntas de interpretación muestran código de solo lectura, sin ejecutor ni solución anticipada. El laboratorio PHP y sus recursos quedan inactivos, no se reconstruyen ni se eliminan sus fuentes técnicas.

## Verificaciones realizadas

- `check:bank`: 207 preguntas, integridad estructural, unicidad, modalidades, cobertura de apartados, referencias dentro de los límites de los PDF, imágenes y SHA-256 de los PDF.
- `check:assets`: 78 recursos previos conservados.
- `check:types` y `check:templates`: comprobación TypeScript y compilación de plantillas Angular del proyecto activo superadas.
- `check:selection`: 1.200 simulaciones con tamaños 10, 20, 30 y 50, ambas unidades y unidades separadas, cobertura total, sin repetición de identificadores y máxima diversidad disponible.
- `check:persistence`: 200 selecciones adicionales; nota sobre 10 y puntuación parcial; agrupación de modalidades; reportes independientes, copia y retirada; favoritas; revisión manual; inicio limpio con datos anteriores y reanudación de examen nuevo.

## Limitaciones

La compilación de producción se intentó pero no pudo completarse: las dependencias disponibles contienen binarios esbuild de otra plataforma y no se pudo descargar el paquete Linux. Por ello no se ha realizado prueba visual de la aplicación publicada ni prueba física en iPhone. Los scripts se incluyen para repetir las comprobaciones en el equipo de desarrollo con npm ci. La revisión estructural no garantiza por sí sola la corrección semántica de todas las preguntas. No se han incorporado tareas, prácticas de ejecución, simulador Linux, ponderaciones oficiales no facilitadas ni evaluación automática de respuestas abiertas.
