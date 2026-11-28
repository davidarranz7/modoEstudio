# ESTUDIO 20.0 · Banco teórico de DWCS

## Alcance

Se incorporan 241 preguntas nuevas de Desenvolvemento Web Contorno Servidor (48 UD1, 122 UD2, 71 UD3) sobre los tres PDF proporcionados por el alumno. Las 207 preguntas de Despregamento de R19 se mantienen sin modificaciones. No se añaden prácticas de escritura, tareas de clase ni proyectos nuevos. Las preguntas de interpretación de PHP, formularios, cabeceras HTTP y configuración se muestran como fragmentos de solo lectura; la solución y salida se revelan al corregir. La infraestructura de ejecución queda conservada internamente.

## Criterios académicos

- Enunciado y solución redactados específicamente para cada pregunta; no se copia la respuesta de un test a una pregunta abierta diferente.
- Las opciones incorrectas utilizan conceptos del temario y las respuestas correctas se distribuyen entre las posiciones disponibles.
- Los grupos de conceptos permiten variantes en diferentes modalidades y evitan que se repitan en un mismo examen si existe suficiente variedad.
- Se han utilizado las páginas físicas de los PDF entregados (UD1: 16 páginas, la última en blanco; UD2: 103; UD3: 49). La referencia indica el apartado y la página o intervalo correspondiente. Se incluyen seis figuras de esos PDF.
- La ponderación existente de DWCS es una ayuda de estudio basada en las indicaciones de la profesora, no una distribución oficial de preguntas. UD2 se evalúa mediante práctica según la guía facilitada, por lo que este banco teórico no sustituye al entrenamiento de programación.
- Algunas afirmaciones simplificadas de los apuntes se han tratado con cautela: POST no garantiza cifrado ni tamaño ilimitado; CGI no exige que todos los programas sean precompilados; una JSP se traduce a servlet, pero no se afirma que todos los servlets sean siempre más rápidos; una cookie de sesión no demuestra autenticación. Las explicaciones distinguen estas precisiones técnicas del alcance del temario. No se han consultado enlaces externos para ampliar el contenido.

## Integración

Se añade DWCS al catálogo y a la selección de asignaturas, se admiten los nuevos identificadores DWCS-R20 en reportes/importaciones, se incluyen sus preguntas en favoritas y se sustituyen los tres PDF antiguos de DWCS por los originales recibidos. No se cambian colores, estilos, fuentes ni el banco de Despregamento. Se conservan las claves de persistencia de R19 y se evita que se importen IDs históricos de DWCS. El selector existente de Inicio/Asignaturas/Favoritas permanece igual; solo se activa la asignatura añadida y se oculta su acceso a proyectos durante la fase teórica.

## Pruebas realizadas

- 241 preguntas con identificadores, enunciados y soluciones únicos; estructura de opciones, relaciones, secuencias, referencias y existencia de imágenes validada.
- 47 fragmentos PHP autónomos de salida determinista ejecutados con PHP 8.4.24 CLI: coincidencia exacta, sin errores ni advertencias. Se emplean construcciones presentes en el PHP 8.2 del curso. Los fragmentos dependientes de HTTP/sesión, los casos de interpretación de HTML y configuración y el ejemplo de error de tipos se revisan por razonamiento, no se contabilizan como ejecuciones.
- npm run check completado con éxito: comprobaciones de banco, 78 recursos protegidos (baseline actualizado solo para los PDF de DWCS cuando corresponda), TypeScript, compilación de plantillas Angular, 1200 simulaciones de selección R19 y 1500 de R20, y pruebas de persistencia, reportes, favoritos, importaciones y exámenes.
- Comparación byte a byte de las 207 preguntas de Despregamento y sus PDF, imágenes y estilos con el ZIP base R19. Se mantienen los archivos de laboratorio.

## Límites

La compilación completa de producción no ha podido completarse en el entorno Linux: las dependencias recuperadas de un ZIP anterior corresponden a Windows y esbuild necesita su binario Linux. No se incluye node_modules en el ZIP de entrega. Instalar en el equipo de destino con npm ci y ejecutar npm run check y npm run build. No se ha realizado prueba visual en un iPhone físico. La corrección de preguntas abiertas permanece manual y la calificación sigue siendo sobre diez. Las comprobaciones estructurales no constituyen una garantía de ausencia total de errores académicos. No se ha modificado el temario de Despregamento ni se ha reiniciado deliberadamente su progreso.
