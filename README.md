# ESTUDIO 20.2 — Contorno Servidor (teoría)

Esta versión contiene 253 preguntas teóricas de Desenvolvemento Web Contorno Servidor (UD1, UD2 y UD3), además de las 207 preguntas de Despregamento de la versión 19.0, conservadas byte a byte. No se recupera el banco antiguo de DWCS ni se añaden prácticas de escritura. El laboratorio PHP se conserva internamente para una futura ampliación.

## Desarrollo en Windows

```bash
npm ci
npm run check
npm start
```

Abre http://localhost:4200. Utiliza Node 22. El ZIP no contiene node_modules, para instalar dependencias compatibles con el equipo.

## Publicación estática

```bash
npm run build
```

Publica `dist/modo-estudio/browser` mediante HTTPS, con la reescritura habitual de rutas Angular a index.html. En iPhone, abre el sitio publicado y utiliza Compartir → Añadir a pantalla de inicio. No requiere Docker ni un servidor PHP.

## Contenido y datos

- `BANCO_DESPREGAMENTO_R19.md`: preguntas y soluciones completas, con referencias y rutas a las imágenes incluidas.
- `MATRIZ_COBERTURA.md`: cobertura de los apartados.
- `INFORME_R19.md`: pruebas, cambios y limitaciones.
- `BANCO_DWCS_R20_2.md`: banco vigente completo; `INFORME_R20_2.md`: cambios y pruebas; `GUIA_EXAMEN_DWCS_R20_1.md`: prioridades de evaluación. Los documentos R20 y guías anteriores son históricos.
- Los cinco PDF originales están en `public/apuntes`.
- Inicio, asignaturas, favoritas, reportes y examen sobre 10 mantienen la interfaz anterior. La corrección de respuestas abiertas sigue siendo manual.
- Se conservan las claves de almacenamiento de la R19: el progreso de Despregamento, sus favoritas, sus reportes y un examen en curso de esa versión no se reinician. El nuevo banco DWCS utiliza identificadores R20 y no importa preguntas antiguas de R17/R18.

Los informes y scripts de versiones anteriores se mantienen únicamente como documentación histórica. Las comprobaciones activas son las de `npm run check`. Esta versión no incluye nuevos ejercicios de escritura de comandos ni un simulador Linux.
