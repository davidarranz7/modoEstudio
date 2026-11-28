# ESTUDIO 18.1 — Simplificación de exámenes y reportes

## Cambios
- Selector de una asignatura, con opción de todas las asignaturas. Se muestran solamente sus unidades; al elegir todas se muestran las de cada asignatura. Se mantienen las combinaciones de unidades.
- Tres grupos de modalidades: Tipo test (selección única/múltiple, verdadero/falso, relacionar, ordenar), Respuesta corta (incluye completar e interpretar código) y Desarrollo (incluye escribir código para no perder los ejercicios de DWCS). Las imágenes siguen asociadas a su modalidad original. Todos incluye las tres categorías. Se conservan las modalidades internas y el banco.
- Reporte mediante un diálogo con un único campo de texto. Se guarda por identificador de pregunta, también desde el banco. Los reportes antiguos mantienen sus datos; los motivos antiguos aparecen en texto cuando se editan o copian.
- Acceso directo a Preguntas reportadas desde Inicio. Selección individual o de todas, copia de las seleccionadas con el contenido completo de la pregunta, alternativa de copia manual si falla el portapapeles y retirada individual o conjunta. Copiar no borra los reportes. Retirar un reporte no elimina la pregunta ni su estado de favorita.
- Se usan los tokens de color y tipografías existentes. Sin cambios en los bancos, PDFs, imágenes o laboratorio PHP.

## Verificaciones
- `npm run check:des18`: superado, incluidas las nuevas regresiones de grupos, exportación, persistencia y retirada de reportes.
- Compilación Angular (ngc) aislada de los componentes modificados y sus dependencias: superada.
- Compilación completa y build de producción: no verificados; faltan paquetes CodeMirror/Lezer en el entorno de trabajo. No se ha probado la interfaz en un navegador o un iPhone físico. Se recomienda `npm ci` y `npm run build` en el entorno habitual.
- Las categorías de código se agrupan por tipo de tarea, no por longitud estimada. No se ha alterado el contenido académico ni la evaluación.
