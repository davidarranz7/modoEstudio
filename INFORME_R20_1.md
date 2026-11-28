# ESTUDIO 20.1 — Preparación de DWCS según las instrucciones de evaluación

## Alcance
Base: ESTUDIO 20.0. Se conservan los 241 identificadores de DWCS y se añaden 12 preguntas (4 por unidad), centradas en conocimientos destacados por la profesora, sin añadir proyectos ni ejercicios de escritura/ejecución para el alumno. Se precisan diez enunciados/soluciones/referencias o metadatos originales y se separa un grupo de conceptos que confundía navegación privada y protección de páginas. Total: 253 DWCS (52 UD1, 126 UD2, 75 UD3). Las 207 preguntas de Despregamento se conservan exactamente. Total del banco: 460.

## Correcciones concretas
- U1-016: especificar tecnologías de presentación/ejecución y distinguir HTTP como protocolo.
- U2-008: explicitar que // y # son alternativas equivalentes en su efecto; se pregunta por la convención de los apuntes.
- U2-042: explicar cada función de la relación por separado.
- U2-101: indicar expresamente la condición que hace que isset devuelva false.
- U3-013, U3-031, U3-034, U3-047 y U3-060: concretar las condiciones de peticiones, credenciales o datos de sesión para evitar ambigüedades.
- U3-051: identificar el apartado de acceso a datos de la página 36 y concretar la estructura del JSON.
- U3-026: corregir el grupo semántico de navegación privada, que coincidía erróneamente con la protección de privada.php.
- Nuevo U3-075: se especifica que la sesión existe en el servidor pero aún no se ha recuperado en el script.
- Las doce preguntas añadidas conservan la referencia al apartado y página de los PDF originales. Son variantes para estudiar, no preguntas confirmadas del examen.

## Ponderación y presentación
La clasificación anterior utilizaba reglas demasiado amplias por apartado, especialmente en UD3, y no diferenciaba la prueba escrita de los conocimientos prácticos. La nueva clasificación usa grupos de conceptos concretos para UD1/UD3 y apartados de los objetivos de UD2. `examFocus` es una etiqueta académica, no una modalidad de interacción: todas las preguntas siguen siendo teóricas. El lanzamiento simplificado de DWCS aplica una cuota didáctica del 75 % frente al 25 % del resto. Para UD3 sola, dos tercios de la cuota prioritaria corresponden a los contenidos escritos (10/5/5 en una sesión de 20, si hay grupos suficientes). No se confunde esta decisión con los pesos oficiales de la unidad. Los filtros por modalidad y unidad se respetan, los grupos se diversifican y nunca se repite un ID en una sesión. El algoritmo general de Despregamento y las sesiones mixtas entre asignaturas conservan la ruta de selección anterior. No hay opciones adicionales en la interfaz.

En la pantalla teórica de DWCS se recupera la presentación separada de la salida exacta de PHP tras revelar la solución. No se muestra antes, no se añade intérprete y se reutilizan los estilos existentes. El texto de Despregamento no cambia. Se conservan las claves de almacenamiento, las estadísticas y todos los identificadores anteriores. Las modificaciones personalizadas que el usuario hubiera importado expresamente se mantienen como tales.

## Clasificación del banco
| Unidad | Escrita prioritaria | Fundamentos prácticos prioritarios | Complementarias | Total |
|---|---:|---:|---:|---:|
| UD1 | 37 | 0 | 15 | 52 |
| UD2 | 0 | 100 | 26 | 126 |
| UD3 | 25 | 39 | 11 | 75 |

## Pruebas ejecutadas
- `npm run check`: banco, activos (78), TypeScript, compilación de plantillas Angular, 1.200 simulaciones de Despregamento, 1.500 simulaciones DWCS y mixtas, 2.325 simulaciones adicionales de prioridades, filtros, diversidad y cobertura. 390 verificaciones de cuota exacta por modalidad cuando hay suficientes grupos. Persistencia, puntuación, reportes, favoritas y reanudación superadas.
- `python tools/check-r20-1-php.py`: 48 ejemplos de salida almacenada coinciden exactamente mediante PHP 8.4.24 CLI, sin errores ni advertencias. Se utilizan construcciones de PHP 8.2.
- `python tools/check-r20-1-http.py`: 7 escenarios con servidor PHP local real: GET/POST, cookie de idioma, contador, eliminación de variables en sesiones nuevas y existentes, roles/redirecciones y JSON.
- Los tres PDF de DWCS son idénticos a los recibidos. El archivo de las 207 preguntas de Despregamento, sus PDF, los estilos y el laboratorio no han cambiado. Los datos históricos siguen disponibles.

## Límites
No se dispone de las prácticas entregadas como material de esta fase. El banco teórico complementa, pero no sustituye, las pruebas prácticas de UD2 y UD3. No se ha implementado la corrección automática de respuestas abiertas. No se ha ejecutado un iPhone real ni una prueba visual completa. El build de producción no se ha podido completar: las dependencias reutilizadas provienen de Windows y el entorno Linux carece del binario esbuild adecuado (el comando ng presenta además permisos incompatibles). Los controles de TypeScript y plantillas han pasado. Instalar dependencias nativas mediante npm ci en Windows y ejecutar npm run check y npm run build antes de publicar. Las comprobaciones no garantizan la ausencia de cualquier error académico. Las guías de versiones anteriores son históricas; la guía vigente es GUIA_EXAMEN_DWCS_R20_1.md.
