# ESTUDIO

Preparación local del examen teórico de Despregamento (207 preguntas, UD1 y UD2) y Desenvolvemento Web Contorno Servidor (253 preguntas, UD1, UD2 y UD3).

## Arrancar

Usa Node 22 o una versión compatible. Ejecuta desde esta carpeta:

```powershell
npm ci
npm start
```

Abre http://localhost:4200. Detén el servidor con Ctrl+C antes de volver a instalar dependencias; Windows no puede sustituir esbuild.exe mientras está abierto.

## Estudiar

- **Estudiar:** responde antes de consultar la explicación y valora las ideas que te faltaban.
- **Simular examen:** revisa y cambia respuestas con Anterior; las soluciones aparecen después de entregar.
- **Repasar preguntas no superadas:** vuelve a practicar con explicación. Las respuestas escritas pendientes dejan la nota provisional hasta autoevaluarlas.

Las elecciones, relaciones y borradores se conservan al retroceder y al reabrir la aplicación. Cada pregunta cuenta una sola vez. El repaso prioriza fallos, respuestas incompletas y conceptos nuevos manteniendo variedad. El modo oscuro se cambia desde Inicio o Ajustes.

Al corregir, las 308 preguntas abiertas muestran entre dos y cuatro ideas esenciales para autoevaluarse. Los 107 test explican cada opción; las comparaciones y el glosario ayudan a estudiar el razonamiento. Las salidas de código se consultan después de responder, con vista aislada cuando contienen HTML.

Los intentos anteriores conservan el enunciado y las opciones que se respondieron cuando una revisión cambia su significado. Los nuevos intentos utilizan el banco revisado.

## Estructura

| Carpeta | Contenido |
|---|---|
| src/app/core | Selección, corrección, progreso y datos de la aplicación |
| src/app/data | Los dos bancos vigentes; sus identificadores se conservan |
| src/app/features | Pantallas que se utilizan actualmente |
| src/app/shared | Componentes compartidos, incluidos los bloques de código de lectura |
| src/styles | Estilos actuales: base, páginas, componentes y flujo de estudio |
| public/apuntes | PDF actuales y el archivo original de clase |
| public/temario | Las imágenes utilizadas por las preguntas vigentes |
| public/fonts e icons | Fuentes con sus licencias e iconos de la aplicación |
| tools/checks | Validaciones del banco, las soluciones, la selección y la persistencia |
| tools/lib y baselines | Utilidades de pruebas y referencias de los recursos conservados |
| docs | Revisión didáctica del banco, pendiente de decidir cambios |

node_modules contiene las dependencias instaladas. Las cachés y archivos temporales se guardan en node_modules/.cache. dist/modo-estudio/browser se genera al compilar; no contiene fuentes editables.

## Comprobar

```powershell
npm run check
npm run build
npm run test:study
# Comprobar también el motor de Safari:
npm run test:study -- --webkit
```

La aplicación conserva el progreso local, favoritas, reportes e intentos actuales. Las respuestas abiertas se valoran por su razonamiento; no se comparan automáticamente con el texto de una solución. Los PDF se mantienen sin modificar.

El informe de [revisión del banco](docs/revision-banco.md) describe las mejoras aplicadas y la verificación realizada. La versión vigente se centra en teoría; las vistas HTML representan los resultados de referencia de los ejemplos.
