# ESTUDIO 20.3 — Revisión de Despregamento

## Alcance
Base: ESTUDIO 20.2. Revisión de las 207 preguntas de Despregamento (47 UD1, 160 UD2) frente a los dos PDF originales de 12 y 42 páginas. No se han incorporado prácticas nuevas ni aumentado artificialmente el banco. Se mantienen todos los identificadores, modalidades, alternativas, índices correctos, grupos de conceptos, códigos, imágenes y anclas de página. Se modifican 42 enunciados, 179 soluciones y 10 referencias (182 preguntas afectadas; las restantes mantienen su texto). El banco DWCS de 253 preguntas permanece idéntico byte por byte. Los 78 recursos protegidos siguen intactos.

## Cambios académicos
- Enunciados autocontenidos, sin pedir que el estudiante recuerde la ubicación de un apartado ni consultar los apuntes para saber qué se pregunta.
- Soluciones con párrafos breves, listas y etiquetas de conceptos para facilitar la lectura móvil. Comparaciones específicas de SPA/SSR/PWA, máquinas virtuales/contenedores, ámbitos de Apache, criptografía, MPM, autenticación y LDAP.
- Precisiones en casos de listado de directorios, ámbito de VirtualHost, condición de activación de módulos, diferencia entre 403 y una denegación de todos los archivos, registro combined con %O, y ámbito LDAP.
- La frase de la página 15 de UD2 relativa a Indexes contradice la tabla de la página 17. Se conserva la nota aclaratoria del caso, con condiciones explícitas, sin modificar el PDF original.
- Los cuatro recortes originales (Service Worker, microservicios, respuesta 403 y mod_status) corresponden a sus enunciados y se conservan sin modificación.

## Cambios técnicos
Se amplía el uso del renderizador de soluciones existente a Despregamento en el modo de teoría, pantalla de estudio, revisión de examen y banco de preguntas. No se cambian estilos globales, funciones de puntuación, rutas, persistencia ni selección de preguntas. El componente interpreta exclusivamente texto plano, sin ejecutar HTML o código de las soluciones. El banco revisado legible está en BANCO_DESPREGAMENTO_R20_3.md; CAMBIOS_DES_R20_3.json identifica los campos modificados por pregunta. La versión pasa a 20.3.0.

## Comprobaciones ejecutadas
- `npm run check`: superado íntegramente; validación estructural de 460 preguntas, integridad de recursos, TypeScript y plantillas Angular, 5025 simulaciones de selección más 200 comprobaciones de selección en persistencia, 390 comprobaciones de cuota incluidas en las simulaciones de prioridad, puntuación, favoritas, reportes, reanudación y filtrado de datos históricos.
- `node tools/check-r20-3-des.mjs`: superado; comprobación del renderizador (conservación del contenido textual de las 207 soluciones normalizando espacios y marcas de listas), formato de comparación, enunciados sin remisiones a apuntes, longitudes y rutas de las cuatro pantallas; hash de DWCS idéntico al original.
- `python tools/check-r20-3-apache.py`: superado en Apache 2.4.68 (Debian), con configuración temporal local y puerto efímero, sin alterar /etc/apache2. Comprueba comportamiento de DirectoryIndex, Indexes, Directory, Files, FilesMatch, Location, dos VirtualHosts, Alias, Redirect, Limit/LimitExcept, autenticación Basic con fichero, compresión y expiración por MIME. Son pruebas de escenarios representativos, no una ejecución de cada pregunta. LDAP, certificados y MPM se han revisado contra los apuntes; no se ha desplegado un servicio LDAP ni ensayado todos los MPM o TLS.
- `ng build --configuration production`: intentado, bloqueado por esbuild para Windows en el entorno Linux de revisión. No se afirma que la compilación completa o una prueba visual del proyecto en iPhone hayan pasado. Se requiere instalar las dependencias apropiadas con npm ci en el equipo de destino.

No se han añadido diagramas nuevos ni modificado los PDF. La revisión reduce problemas académicos y de legibilidad, pero no garantiza ausencia absoluta de errores. Se mantienen las referencias como apoyo tras responder y no como contenido que se deba memorizar.
