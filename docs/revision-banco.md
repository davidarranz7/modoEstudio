# Revisión didáctica del banco

Revisión aplicada localmente el 30 de noviembre de 2026. Se mantienen las 460 preguntas, sus identificadores, unidades, modalidades, grupos y referencias de página. No se han publicado cambios.

## Resultado

| Apartado | Mejora aplicada |
|---|---|
| 308 preguntas abiertas | Entre dos y cuatro ideas específicas por pregunta para distinguir una respuesta completa de una parcial. |
| 107 preguntas de test | Explicación individual de todas sus opciones, correctas e incorrectas. |
| 15 preguntas de verdadero/falso | Siete afirmaciones verdaderas y ocho falsas; antes todas eran falsas. |
| 45 preguntas de relacionar u ordenar | Conservan su corrección objetiva y utilizan la presentación compartida de las explicaciones. |
| 30 comparaciones | Tablas para estudiar diferencias entre conceptos relacionados. |
| 82 términos de vocabulario | Nombre desarrollado y explicación en español, seleccionados según la pregunta. |
| Código y resultados | Bloques de lectura, salida literal esperada y vista HTML aislada para los resultados que corresponden. |

El banco continúa distribuido en 207 preguntas de Despregamento y 253 de Desenvolvemento Web Contorno Servidor.

## Contenido

Se revisaron las afirmaciones de verdadero/falso y se reformularon siete junto con sus respuestas y explicaciones. No se cambia simplemente la posición de los botones: el contenido de la afirmación determina el valor correcto.

Los distractores más evidentes se sustituyeron por confusiones relacionadas con el concepto, por ejemplo en CRUD, cliente pesado, responsabilidades de servidores, MVC, echo/print y compresión. Las explicaciones de cada opción permiten entender el descarte incluso cuando el alumno acertó por reconocimiento.

Se conservaron explicaciones que ya eran útiles. Se condensaron otras que repetían la misma distinción, como firma frente a cifrado o las directivas de registro y limitación de peticiones de Apache. El contexto se amplía cuando determina la respuesta; no se exige una historia larga para una definición sencilla.

Correcciones concretas:

- **DWCS-R20-U1-002:** desarrolla IETF, RFC y W3C y distingue sus funciones. El vocabulario neutral forma parte del contexto; la relación correcta se explica después.
- **DES-R19-U2-052 y 053:** recupera las rutas personales `/~usuario` y `/~maria`, que aparecían partidas y habían perdido la tilde.
- **DES-R19-U2-112:** explicita la ausencia de excepciones a AllowOverride None.
- **DWCS-R20-U2-075:** distingue return y echo y precisa el comportamiento sin tipo de retorno frente a una función declarada float. La referencia incluye ahora las págs. 81–82.
- **DWCS-R20-U2-070:** identifica el ejemplo de diagnóstico como configuración PHP 8.2 del tema, evitando presentar constantes históricas como universales para cualquier versión.
- **DWCS-R20-U3-026:** precisa qué datos descarta Firefox al cerrar la última ventana privada y los diferencia de los de navegación normal.

El matiz del retorno se contrastó con el [manual de retorno de PHP](https://www.php.net/manual/en/functions.returning-values.php) y sus [declaraciones de tipos](https://www.php.net/manual/en/language.types.declarations.php), y se verificó también con PHP local. La compatibilidad de array_first se contrastó con el [manual oficial](https://www.php.net/manual/en/function.array-first.php); la navegación privada, con la [documentación de Mozilla](https://support.mozilla.org/en-US/kb/private-browsing-use-firefox-without-history).

## Cómo se estudia con las soluciones

Las preguntas abiertas muestran primero las ideas que debe contener la respuesta. El alumno las compara con su razonamiento para decidir si está completa, es parcial o no domina aún el concepto. No es necesario repetir literalmente el modelo. Los ejemplos adicionales amplían la explicación; se exigen cuando el enunciado los solicita.

La explicación conserva párrafos y listas y permite destacar conceptos y código en línea. Las tablas facilitan comparaciones como máquina virtual/contenedor, GET/POST, modelos de Apache, ámbitos LDAP, return/echo y operaciones de sesión. Los ejemplos de código de una solución utilizan el mismo bloque de lectura que el enunciado.

En test se identifica la respuesta correcta y se explica cada alternativa. El glosario aparece con la corrección y desarrolla las siglas relevantes con su función. Los términos adicionales pueden desplegarse para mantener una lectura cómoda en móvil.

En preguntas de interpretar código, los resultados permanecen ocultos antes de corregir. La salida literal y la representación HTML son elementos distintos: en htmlspecialchars se ve tanto el texto escapado como su apariencia en el navegador. La vista previa usa contenido saneado, un iframe con sandbox y una política restrictiva de recursos y formularios.

La presentación se comparte entre estudiar, consultar el banco y revisar un intento terminado. Los modos claro y oscuro utilizan los colores actuales. Las tablas desplazan su contenido dentro de su contenedor, sin exigir que toda la página sea más ancha.

## Conservación del progreso

Se mantienen las claves del almacenamiento y los identificadores de las preguntas. No se han borrado estadísticas, favoritas, notas, reportes ni resultados.

Cuando cambia el significado de una afirmación o de sus opciones, la pregunta conserva la versión anterior necesaria para representar los intentos ya guardados. Los nuevos intentos registran la revisión utilizada. Las sesiones anteriores pueden reanudarse con el enunciado y la corrección originales; no se recalculan sus resultados con las opciones nuevas.

La importación del banco valida también las explicaciones de opciones, las tablas y los datos de revisión. Las ampliaciones del modelo no se presentan como criterios obligatorios cuando no las pide el enunciado.

## Verificación realizada

- Banco: identidad y cobertura de los 460 registros; criterios de las 308 abiertas; explicaciones de los 107 test; verdadero/falso, tablas y vocabulario.
- Formato: conservación del contenido al separar párrafos, listas y bloques de código; representación de texto HTML sin ejecutarlo dentro de la explicación.
- Aplicación: comprobación de tipos y plantillas Angular, selección y repaso de ambas asignaturas, puntuación, persistencia, retroceso y compatibilidad de intentos anteriores.
- PHP local: 49 salidas deterministas contrastadas; error de argumento estricto confirmado; comprobación adicional del TypeError de una función float que imprime pero no devuelve. Se añadió la salida HTML de DWCS-R20-U2-035.
- Recursos: los seis PDF, el ZIP original de clase, las imágenes vigentes y las fuentes permanecen intactos.
- Compilación de producción: realizada. Conserva un aviso de tamaño inicial de aproximadamente 950 kB frente al umbral informativo de 750 kB, por debajo del límite de error de 1,5 MB. La transferencia inicial estimada es de unos 207 kB. El resaltado de PHP/HTML/CSS se carga cuando se necesita.

**Pendiente de verificación visual final:** la revisión automática de permisos no pudo completarse por un límite de uso y no ejecutó los últimos comandos de Chrome y WebKit. No se ha dado esa comprobación por superada. Las pruebas están preparadas en `tools/test-study.mjs` para revisar criterios, glosario, tablas, resultados HTML, aislamiento y ausencia de soluciones durante el simulacro.

Para completarlas desde PowerShell:

```powershell
npm run build
npm run test:study
npm run test:study -- --webkit
```

Para revisar la aplicación manualmente basta con `npm start` y abrir http://localhost:4200. No se han añadido dependencias, servicios de backend ni cambios de configuración en Render. No se han ejecutado operaciones de Git.
