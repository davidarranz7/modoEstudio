import type { Question } from '../core/questions';

export const DESPREGAMENTO_QUESTIONS: Question[] = [
  {
    "id": "DES-R19-U1-001",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué responsabilidades tienen el cliente y el servidor en una arquitectura web cliente-servidor?",
    "solution": "Definición: la arquitectura cliente-servidor organiza una aplicación en dos partes que se comunican mediante peticiones y respuestas.\n\nCliente: es el componente que solicita un recurso o servicio; en la web, normalmente es el navegador, que presenta la respuesta al usuario.\n\nServidor: recibe la petición HTTP o HTTPS, realiza el procesamiento necesario y devuelve una respuesta.\n\nEjemplo: el navegador solicita una página de productos y el servidor devuelve el HTML o los datos que necesita la aplicación.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "El **cliente** inicia la petición de un recurso o servicio.\nEl **servidor** procesa la petición y devuelve una respuesta que el navegador interpreta o muestra.",
    "section": "1. Arquitecturas web — Cliente-servidor",
    "reference": "PDF original UD1, pág. 1",
    "sourcePage": 1,
    "conceptGroup": "U1-cliente"
  },
  {
    "id": "DES-R19-U1-002",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Al abrir una página web, ¿qué secuencia representa correctamente el modelo cliente-servidor?",
    "solution": "La secuencia correcta es cliente → petición HTTP/HTTPS → servidor → respuesta → cliente.\n\nEl cliente inicia la comunicación solicitando un recurso. El servidor recibe la petición, la procesa y devuelve la respuesta, que el navegador interpreta o muestra.\n\nEl cliente no necesita acceder directamente a la base de datos: esa responsabilidad puede pertenecer al servidor.",
    "options": [
      "El cliente solicita un recurso; el servidor procesa la petición y responde al cliente.",
      "El servidor envía una respuesta HTTP antes de recibir la petición correspondiente.",
      "El servidor solicita un recurso al navegador, que genera la respuesta HTTP.",
      "El cliente escribe directamente en la base de datos y el servidor se limita a mostrar la interfaz."
    ],
    "correct": [
      0
    ],
    "code": "",
    "check": "",
    "section": "1. Arquitecturas web — Cliente-servidor",
    "reference": "PDF original UD1, pág. 1",
    "sourcePage": 1,
    "conceptGroup": "U1-cliente",
    "optionFeedback": [
      "El cliente inicia la solicitud y el servidor procesa y responde: es el recorrido descrito.",
      "Una respuesta a esa petición necesita que el servidor haya recibido primero la solicitud.",
      "Intercambia los papeles: el navegador es el cliente que solicita el recurso.",
      "El navegador no tiene que escribir directamente en la base de datos para utilizar una web."
    ]
  },
  {
    "id": "DES-R19-U1-003",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "Relaciona cada capa de una aplicación web con su responsabilidad principal.",
    "solution": "La arquitectura en tres capas separa las responsabilidades de una aplicación.\n\nPresentación: interfaz con la que interactúa el usuario. Ejemplos: HTML, CSS, JavaScript y Angular.\n\nLógica de negocio: procesa los datos, valida y aplica las reglas de la aplicación. Ejemplos: PHP, Java y Python.\n\nDatos: almacena y recupera la información, por ejemplo mediante una base de datos relacional o NoSQL.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "1. Arquitecturas web — Arquitectura en tres capas",
    "reference": "PDF original UD1, pág. 1",
    "sourcePage": 1,
    "conceptGroup": "U1-capas",
    "pairs": [
      {
        "left": "Presentación",
        "right": "Interfaz con la que interactúa el usuario"
      },
      {
        "left": "Lógica de negocio",
        "right": "Validaciones, reglas y procesamiento"
      },
      {
        "left": "Datos",
        "right": "Almacenamiento y recuperación de información"
      }
    ]
  },
  {
    "id": "DES-R19-U1-004",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Una tienda web tiene una interfaz Angular, un servicio Java que valida los pedidos y una base de datos relacional. Identifica las tres capas y explica qué responsabilidad cumple cada una.",
    "solution": "Presentación: Angular recibe las acciones del usuario y muestra los resultados.\n\nLógica de negocio: Java valida los pedidos y aplica las reglas de la tienda.\n\nDatos: la base de datos almacena y recupera la información.\n\nIdea clave: las capas separan responsabilidades; no obligan a desplegar cada una en una máquina diferente.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**Presentación:** Angular muestra la interfaz y recoge las acciones del usuario.\n**Negocio:** Java valida pedidos y aplica las reglas de la tienda.\n**Datos:** la base de datos almacena y recupera información; las capas no exigen tres máquinas físicas.",
    "section": "1. Arquitecturas web — Arquitectura en tres capas",
    "reference": "PDF original UD1, pág. 1",
    "sourcePage": 1,
    "conceptGroup": "U1-capas"
  },
  {
    "id": "DES-R19-U1-005",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿En qué capa debe situarse principalmente la regla que impide aceptar un pedido si no hay existencias?",
    "solution": "Respuesta: capa de lógica de negocio.\n\nEsta capa aplica las reglas de la aplicación, como comprobar que existen unidades disponibles antes de aceptar un pedido.\n\nLa capa de datos almacena y proporciona las existencias. La capa de presentación muestra los productos y comunica el resultado al usuario, pero no debe ser la única que decida si el pedido es válido.",
    "options": [
      "Presentación, por ser la capa que contiene el formulario.",
      "Datos, por ser la capa que muestra el resultado al cliente.",
      "Lógica de negocio.",
      "Presentación, porque toda validación debe ejecutarse en JavaScript."
    ],
    "correct": [
      2
    ],
    "code": "",
    "check": "",
    "section": "1. Arquitecturas web — Arquitectura en tres capas",
    "reference": "PDF original UD1, pág. 1",
    "sourcePage": 1,
    "conceptGroup": "U1-capas",
    "optionFeedback": [
      "La presentación recoge acciones y muestra información, pero la regla de stock pertenece al negocio.",
      "La base de datos guarda existencias; mostrar el resultado corresponde a presentación.",
      "Aceptar o rechazar un pedido según existencias es una regla de negocio.",
      "La validación en JavaScript no puede ser la única que proteja una regla del servidor."
    ]
  },
  {
    "id": "DES-R19-U1-006",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Describe cómo se genera y entrega una página en una aplicación web dinámica convencional.",
    "solution": "Una aplicación web dinámica convencional genera en el servidor el HTML que recibe el navegador.\n\nFuncionamiento\n• El navegador envía una petición HTTP o HTTPS.\n• El servidor ejecuta la lógica y consulta los datos necesarios.\n• El servidor construye el documento HTML de respuesta y lo envía al navegador.\n• El navegador interpreta y muestra ese documento.\n\nEjemplo: una aplicación PHP que genera una ficha de producto con datos de una base de datos. WordPress es otro ejemplo de este modelo.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "El navegador envía una **petición HTTP/HTTPS**.\nEl servidor ejecuta la lógica y genera el **HTML** con los datos necesarios.\nEl navegador recibe, interpreta y muestra la respuesta.",
    "section": "1. Arquitecturas web — Aplicacións web dinámicas convencionais",
    "reference": "PDF original UD1, pág. 2",
    "sourcePage": 2,
    "conceptGroup": "U1-dinamica"
  },
  {
    "id": "DES-R19-U1-007",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Una aplicación PHP genera un documento HTML diferente cada vez que el usuario solicita un producto. ¿Qué caracteriza este modelo?",
    "solution": "Respuesta: una aplicación web dinámica convencional.\n\nEn este modelo el servidor recibe una petición, ejecuta la lógica, consulta los datos necesarios y genera el HTML que envía al navegador. Por ello puede entregar una ficha distinta para cada producto.\n\nNo necesita una SPA ni un Service Worker: estos no son requisitos para que una aplicación web sea dinámica.",
    "options": [
      "El servidor entrega siempre el mismo documento estático sin ejecutar lógica.",
      "Un Service Worker sustituye necesariamente a la lógica del servidor.",
      "El navegador recibe únicamente datos y siempre genera todo el HTML con JavaScript.",
      "El servidor procesa la petición y genera el HTML que recibe el navegador."
    ],
    "correct": [
      3
    ],
    "code": "",
    "check": "",
    "section": "1. Arquitecturas web — Aplicacións web dinámicas convencionais",
    "reference": "PDF original UD1, pág. 2",
    "sourcePage": 2,
    "conceptGroup": "U1-dinamica",
    "optionFeedback": [
      "Un documento estático no se construye ejecutando PHP para cada producto.",
      "Un Service Worker gestiona tareas del navegador; no es requisito para generar HTML en PHP.",
      "Describe un modelo de actualización en el cliente, no el HTML generado por PHP del enunciado.",
      "El servidor ejecuta el programa y devuelve el HTML resultante al navegador."
    ]
  },
  {
    "id": "DES-R19-U1-008",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué es una SPA y cómo puede cambiar de vista sin recargar completamente el documento?",
    "solution": "Definición: una SPA (Single Page Application o aplicación de página única) es una aplicación web que carga inicialmente un documento HTML y actualiza gran parte de su interfaz mediante JavaScript, sin recargar el documento completo.\n\n¿Cómo cambia de vista?\n• Al pulsar un enlace o botón, el código JavaScript puede gestionar la navegación dentro de la aplicación.\n• JavaScript modifica el DOM (la estructura del documento HTML) y sustituye o actualiza la parte de la interfaz que debe mostrarse.\n• Si necesita datos nuevos, puede solicitarlos al backend mediante peticiones asíncronas a una API.\n\nEjemplo: al pasar de la lista de productos al detalle de uno, la aplicación puede cambiar el contenido visible sin volver a descargar toda la página. Angular, React y Vue.js permiten desarrollar SPA.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**SPA** significa Single Page Application: aplicación de página única.\nJavaScript actualiza el **DOM** y gestiona cambios de vista sin recargar todo el documento.\nSi necesita datos nuevos, puede obtenerlos del servidor mediante una API.",
    "section": "1. Arquitecturas web — SPA — Single Page Application",
    "reference": "PDF original UD1, pág. 2",
    "sourcePage": 2,
    "conceptGroup": "U1-spa"
  },
  {
    "id": "DES-R19-U1-009",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "multi",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué características describen una aplicación web SPA (Single Page Application)? Selecciona todas las correctas.",
    "solution": "Una SPA (Single Page Application) carga inicialmente un documento HTML y actualiza gran parte de la interfaz mediante JavaScript, sin recargarlo por completo.\n\nCaracterísticas correctas\n• JavaScript puede modificar el DOM tras la carga inicial.\n• Puede separar el frontend del backend.\n• Puede solicitar datos mediante peticiones asíncronas a una API.\n\nNo es necesario generar un HTML completo en el servidor para cada navegación. Tampoco desaparecen los problemas de seguridad: siguen siendo necesarios controles adecuados en la aplicación.",
    "options": [
      "JavaScript puede modificar el DOM tras la carga inicial.",
      "Puede separar frontend y backend.",
      "Puede obtener datos de una API mediante peticiones asíncronas.",
      "Elimina la necesidad de considerar la seguridad del frontend.",
      "Necesita generar un documento HTML completo en el servidor en cada cambio de vista."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "code": "",
    "check": "",
    "section": "1. Arquitecturas web — SPA — Single Page Application",
    "reference": "PDF original UD1, pág. 2",
    "sourcePage": 2,
    "conceptGroup": "U1-spa",
    "optionFeedback": [
      "Modificar el DOM permite actualizar partes de la interfaz.",
      "Una API permite separar responsabilidades de frontend y backend.",
      "Las peticiones asíncronas pueden traer los nuevos datos sin recargar el documento.",
      "La aplicación sigue necesitando controles de seguridad en cliente y servidor.",
      "Una SPA puede cambiar de vista sin pedir un documento HTML completo cada vez."
    ]
  },
  {
    "id": "DES-R19-U1-010",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Compara una aplicación web dinámica convencional y una SPA indicando dónde se genera o actualiza la interfaz, cómo se obtienen los datos y una ventaja y un inconveniente de cada modelo.",
    "solution": "Web dinámica convencional\n• Interfaz: el servidor genera el HTML de respuesta a partir de la lógica y los datos.\n• Datos: el servidor consulta los datos necesarios antes de enviar el HTML.\n• Ventaja: arquitectura relativamente sencilla y despliegue rápido.\n• Inconveniente: depende del servidor para generar nuevas respuestas a las peticiones.\n\nSPA (Single Page Application)\n• Interfaz: tras la carga inicial, JavaScript modifica el DOM y cambia de vista sin recargar todo el documento.\n• Datos: puede solicitarlos mediante peticiones asíncronas a una API del backend.\n• Ventaja: interacción fluida y separación entre frontend y backend.\n• Inconveniente: mayor complejidad del frontend y posibles dificultades de SEO.\n\nDiferencia clave: en el modelo convencional el servidor genera el documento de respuesta; en una SPA gran parte de la actualización de la interfaz se realiza en el navegador.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "En la **web dinámica convencional**, el servidor genera el HTML y obtiene los datos antes de enviarlo.\nEn una **SPA**, JavaScript actualiza la interfaz y puede pedir datos a una API.\nEl modelo convencional facilita una organización sencilla, pero depende del servidor para generar nuevas páginas.\nLa SPA ofrece navegación fluida, con mayor complejidad del cliente y posibles dificultades de indexación.",
    "section": "1. Arquitecturas web — SPA — Single Page Application",
    "reference": "PDF original UD1, pág. 2",
    "sourcePage": 2,
    "conceptGroup": "U1-spa",
    "comparison": {
      "headers": [
        "Aspecto",
        "Dinámica convencional",
        "SPA"
      ],
      "rows": [
        [
          "HTML e interfaz",
          "El servidor genera el documento.",
          "JavaScript actualiza la interfaz tras la carga inicial."
        ],
        [
          "Datos nuevos",
          "El servidor los utiliza al construir la respuesta.",
          "El cliente puede solicitarlos a una API."
        ],
        [
          "Ventaja habitual",
          "Organización inicial relativamente sencilla.",
          "Navegación fluida y separación de responsabilidades."
        ],
        [
          "Coste habitual",
          "Nuevas páginas dependen del servidor.",
          "Más complejidad en el cliente e indexación."
        ]
      ]
    }
  },
  {
    "id": "DES-R19-U1-011",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Una aplicación entrega el HTML inicial ya generado en el servidor y después continúa la interacción con JavaScript. ¿Qué técnica utiliza?",
    "solution": "Respuesta correcta: SSR (Server-Side Rendering o renderizado del lado del servidor).\n\nQué es: técnica que consiste en generar en el servidor el HTML inicial que recibe el navegador.\n\nCómo funciona: el navegador recibe ese HTML ya generado, lo representa y puede continuar la interacción mediante JavaScript después de la carga inicial.\n\nVentajas: puede favorecer la carga inicial y la indexación por los buscadores (SEO). Parte del procesamiento recae en el servidor.\n\nNo debe confundirse con el renderizado exclusivamente en el cliente, donde JavaScript genera la interfaz inicial en el navegador.",
    "options": [
      "Un proxy inverso que sustituye toda la lógica de presentación.",
      "Una SPA exclusivamente renderizada en el cliente desde el inicio.",
      "SSR (Server-Side Rendering).",
      "Una caché del navegador, necesariamente."
    ],
    "correct": [
      2
    ],
    "code": "",
    "check": "",
    "section": "1. Arquitecturas web — SSR — Server-Side Rendering",
    "reference": "PDF original UD1, pág. 3",
    "sourcePage": 3,
    "conceptGroup": "U1-ssr",
    "optionFeedback": [
      "Un proxy inverso distribuye o reenvía peticiones; no define dónde se genera el HTML inicial.",
      "El enunciado sitúa la generación inicial en el servidor, no exclusivamente en el cliente.",
      "SSR genera en el servidor el HTML inicial y es compatible con interacción posterior en JavaScript.",
      "La caché puede reutilizar respuestas, pero no explica por sí sola su generación inicial."
    ]
  },
  {
    "id": "DES-R19-U1-012",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué ventajas y qué coste puede introducir el SSR en comparación con generar inicialmente la interfaz en el cliente?",
    "solution": "Definición: SSR (Server-Side Rendering o renderizado del lado del servidor) consiste en generar en el servidor el HTML inicial de una aplicación y enviarlo al navegador. Después puede continuar la interacción mediante JavaScript.\n\nVentajas\n• Carga inicial: el navegador recibe HTML ya generado, lo que puede favorecer la presentación inicial del contenido.\n• SEO: puede facilitar la indexación del contenido por los buscadores.\n\nCostes\n• Aumenta la complejidad de la aplicación.\n• Parte del trabajo de renderizado se realiza en el servidor, que necesita recursos para ello.\n\nImportante: SSR no garantiza por sí solo que todas las cargas sean más rápidas.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**SSR** genera el HTML inicial en el servidor.\nPuede favorecer la presentación inicial y la indexación del contenido.\nAñade complejidad y trabajo al servidor; no garantiza que todas las cargas sean más rápidas.",
    "section": "1. Arquitecturas web — SSR — Server-Side Rendering",
    "reference": "PDF original UD1, pág. 3",
    "sourcePage": 3,
    "conceptGroup": "U1-ssr"
  },
  {
    "id": "DES-R19-U1-013",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Define qué es una PWA y explica por qué sigue siendo una aplicación web aunque pueda instalarse.",
    "solution": "Definición: una PWA (Progressive Web App o aplicación web progresiva) es una aplicación web que incorpora capacidades similares a las de una aplicación instalable, sin perder su naturaleza web.\n\n¿Por qué sigue siendo web? Porque sigue siendo accesible mediante una URL y utiliza tecnologías web que se ejecutan en el entorno del navegador. \n\nInstalarla no la convierte en una aplicación nativa: permite acceder a esa aplicación web de una forma similar a una aplicación instalada.\n\nComponentes principales\n• Service Worker: script JavaScript que puede gestionar peticiones, caché, disponibilidad sin conexión y otras funciones.\n• Web App Manifest: describe el nombre, los iconos, los colores y el modo de apertura al instalarla.\n\nEjemplo: una PWA puede abrirse desde un icono en el dispositivo y mostrar determinados recursos guardados en caché cuando no hay conexión.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**PWA** significa Progressive Web App: aplicación web progresiva.\nSigue siendo accesible mediante una URL y utiliza tecnologías web.\nLa instalación ofrece otra forma de acceder a ella; no la convierte en una aplicación nativa.",
    "section": "1. Arquitecturas web — PWA — Progressive Web App",
    "reference": "PDF original UD1, págs. 3-4",
    "sourcePage": 3,
    "conceptGroup": "U1-pwa"
  },
  {
    "id": "DES-R19-U1-014",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué es un Service Worker y qué papel desempeña entre la aplicación web y la red?",
    "solution": "Definición: un Service Worker es un script JavaScript que se ejecuta en el entorno del navegador de forma independiente del código principal de la página.\n\nFunción: actúa como intermediario entre la aplicación web, el navegador y la red. Puede interceptar peticiones y decidir, según la estrategia programada, si utiliza recursos de la caché local o solicita una respuesta a la red.\n\nEjemplo: si una página solicita una imagen previamente guardada, el Service Worker puede devolver la copia local aunque no haya conexión.\n\nNo es el servidor de aplicaciones ni sustituye a su lógica de negocio.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "Es un **script JavaScript** que se ejecuta en el navegador de forma independiente de la página.\nPuede interceptar peticiones y elegir entre **caché y red** según su estrategia.",
    "section": "1. Arquitecturas web — PWA — Service Worker",
    "reference": "PDF original UD1, pág. 3",
    "sourcePage": 3,
    "conceptGroup": "U1-sw"
  },
  {
    "id": "DES-R19-U1-015",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "multi",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Cuáles de las siguientes funciones puede realizar un Service Worker en una aplicación web? Selecciona todas las correctas.",
    "solution": "Un Service Worker es un script JavaScript independiente del código principal de la página, que actúa como intermediario entre la aplicación y la red.\n\nFunciones habituales\n• Caché: almacenar recursos para reutilizarlos.\n• Funcionamiento sin conexión: ofrecer determinados recursos guardados cuando no hay red.\n• Interceptación: decidir si una petición se atiende desde la caché o la red.\n• Sincronización en segundo plano: realizar ciertas tareas cuando se recupera la conexión.\n• Notificaciones push: recibir notificaciones incluso cuando la aplicación no está abierta en su ventana habitual.\n\nEstas capacidades dependen de la implementación y del soporte del navegador. Los iconos y el nombre de instalación corresponden al Web App Manifest; las consultas de la base de datos corresponden al backend.",
    "options": [
      "Definir el nombre y los iconos de instalación de la aplicación como función propia del script.",
      "Ejecutar en el servidor todas las consultas de la base de datos.",
      "Interceptar peticiones y aplicar una estrategia de caché.",
      "Permitir que ciertos recursos sigan disponibles sin conexión.",
      "Gestionar determinadas tareas de sincronización en segundo plano y notificaciones push."
    ],
    "correct": [
      2,
      3,
      4
    ],
    "code": "",
    "check": "",
    "section": "1. Arquitecturas web — PWA — Service Worker",
    "reference": "PDF original UD1, pág. 3",
    "sourcePage": 3,
    "conceptGroup": "U1-sw",
    "optionFeedback": [
      "Los metadatos de instalación pertenecen al manifiesto de la aplicación.",
      "El Service Worker se ejecuta en el navegador; las consultas del backend no se trasladan a él.",
      "Puede interceptar peticiones y aplicar estrategias de caché.",
      "Puede ofrecer copias ya guardadas cuando no hay conexión.",
      "Estas APIs permiten tareas en segundo plano según el soporte del navegador y su implementación."
    ]
  },
  {
    "id": "DES-R19-U1-016",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Una PWA necesita seguir mostrando recursos cuando se pierde la conexión y realizar determinadas tareas pendientes al recuperarla. Explica qué funciones del Service Worker intervienen y qué límites tiene este funcionamiento.",
    "solution": "El Service Worker es un script que se ejecuta en el navegador independientemente del código principal de la página y puede intervenir en las peticiones de la PWA.\n\nSin conexión: intercepta las peticiones y, si la estrategia lo permite, devuelve desde la caché los recursos almacenados previamente.\n\nAl recuperar la conexión: la sincronización en segundo plano puede ejecutar determinadas tareas pendientes, si el navegador y la aplicación lo permiten.\n\nEjemplo: mostrar una ficha guardada sin red y sincronizar una tarea pendiente al recuperar Internet.\n\nLímites: los recursos que necesitan datos nuevos del servidor no quedan automáticamente disponibles offline; el servidor no puede recibir peticiones sin conexión.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "El Service Worker puede devolver recursos **previamente almacenados** cuando no hay red.\nLa sincronización en segundo plano puede tramitar tareas pendientes al recuperar la conexión, si hay soporte.\nNo puede obtener datos nuevos del servidor mientras no hay conexión ni garantiza disponibilidad total.",
    "section": "1. Arquitecturas web — PWA — Service Worker",
    "reference": "PDF original UD1, pág. 3",
    "sourcePage": 3,
    "conceptGroup": "U1-sw"
  },
  {
    "id": "DES-R19-U1-017",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué componente describe el nombre, los iconos, el color y el modo de apertura de una PWA instalada?",
    "solution": "Respuesta correcta: Web App Manifest.\n\nEs el manifiesto que describe aspectos de la presentación e instalación de una PWA: nombre, iconos, color y modo de apertura.\n\nEl Service Worker, por el contrario, es código JavaScript que puede interceptar peticiones y gestionar la caché y el funcionamiento sin conexión. Ambos componentes cumplen funciones complementarias.",
    "options": [
      "Web App Manifest.",
      "Service Worker.",
      "API REST.",
      "DOM de la página."
    ],
    "correct": [
      0
    ],
    "code": "",
    "check": "",
    "section": "1. Arquitecturas web — PWA — Web App Manifest",
    "reference": "PDF original UD1, pág. 4",
    "sourcePage": 4,
    "conceptGroup": "U1-manifest",
    "optionFeedback": [
      "El manifiesto contiene esos metadatos de instalación y presentación.",
      "El Service Worker ejecuta lógica; no sustituye al archivo de metadatos.",
      "Una API REST ofrece operaciones y datos del backend, no define la instalación.",
      "El DOM representa el documento actual, no los metadatos de instalación."
    ]
  },
  {
    "id": "DES-R19-U1-018",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Distingue las responsabilidades del Web App Manifest y del Service Worker.",
    "solution": "Web App Manifest: describe cómo se instala y se presenta la aplicación (nombre, iconos, color y modo de apertura).\n\nService Worker: ejecuta lógica independiente en el navegador; puede interceptar peticiones, utilizar caché y gestionar tareas offline.\n\nSon complementarios. Un manifiesto por sí solo no proporciona caché ni sustituye al Service Worker.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "El **manifiesto** describe nombre, iconos, colores y modo de apertura.\nEl **Service Worker** ejecuta lógica de peticiones y caché; el manifiesto no proporciona esas funciones por sí solo.",
    "section": "1. Arquitecturas web — PWA — Web App Manifest",
    "reference": "PDF original UD1, págs. 3-4",
    "sourcePage": 4,
    "conceptGroup": "U1-manifest",
    "comparison": {
      "headers": [
        "Componente",
        "Responsabilidad"
      ],
      "rows": [
        [
          "Web App Manifest",
          "Nombre, iconos, colores y modo de apertura."
        ],
        [
          "Service Worker",
          "Peticiones, estrategia de caché y determinadas tareas en segundo plano."
        ]
      ]
    }
  },
  {
    "id": "DES-R19-U1-019",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "En el esquema, ¿qué decide el componente situado entre la aplicación web y las dos posibles fuentes de recursos? Explica qué ocurre si un recurso está en caché y no hay conexión.",
    "solution": "El componente del esquema es el Service Worker: un script JavaScript independiente del código principal de la página que se ejecuta en el navegador.\n\nFuncionamiento\n• La aplicación solicita un recurso.\n• El Service Worker intercepta la petición y decide, según su estrategia, si obtiene el recurso de la caché local o de la red.\n• Si no hay conexión, existe una copia en caché y la estrategia permite utilizarla, puede devolver esa copia a la aplicación.\n\nEjemplo: mostrar una imagen descargada anteriormente sin contactar con el servidor.\n\nSi el recurso no está almacenado, el Service Worker no puede obtenerlo de la red mientras siga sin conexión. No garantiza que toda la aplicación funcione offline.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "El componente intermedio es el **Service Worker**.\nDecide entre caché y red según la estrategia implementada.\nSin conexión puede devolver una copia ya guardada; no descargar un recurso ausente de la caché.",
    "section": "1. Arquitecturas web — PWA — Service Worker",
    "reference": "PDF original UD1, pág. 4",
    "sourcePage": 4,
    "conceptGroup": "U1-sw",
    "image": "r19-u1-sw.png"
  },
  {
    "id": "DES-R19-U1-020",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "Relaciona SPA, SSR y PWA con su característica principal.",
    "solution": "SPA (Single Page Application): aplicación de página única. JavaScript actualiza el DOM y cambia de vista sin recargar todo el documento.\n\nSSR (Server-Side Rendering): el servidor genera el HTML inicial y lo entrega al navegador, que puede continuar la interacción con JavaScript.\n\nPWA (Progressive Web App): aplicación web con capacidades propias de aplicaciones instalables, como acceso desde un icono y disponibilidad parcial sin conexión. Sigue siendo accesible mediante una URL.\n\nDiferencia clave: SPA describe cómo se actualiza la interfaz; SSR, dónde se genera el HTML inicial; PWA, qué capacidades añade la aplicación web. No son necesariamente excluyentes.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "1. Arquitecturas web — Comparativa",
    "reference": "PDF original UD1, pág. 4",
    "sourcePage": 4,
    "conceptGroup": "U1-comparativa",
    "pairs": [
      {
        "left": "SPA",
        "right": "Actualización de la interfaz sin recargar completamente el documento"
      },
      {
        "left": "SSR",
        "right": "Generación del HTML inicial en el servidor"
      },
      {
        "left": "PWA",
        "right": "Capacidades web próximas a las de una aplicación instalable"
      }
    ]
  },
  {
    "id": "DES-R19-U1-021",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Una aplicación que utiliza SSR puede entregar el HTML inicial desde el servidor y continuar la interacción con JavaScript en el navegador. ¿Verdadero o falso?",
    "solution": "Respuesta correcta: verdadero.\n\nSSR (Server-Side Rendering) genera el HTML inicial en el servidor. Una vez recibido, el navegador puede ejecutar JavaScript para continuar la interacción.\n\nSon dos momentos compatibles: generar el contenido inicial y actualizarlo después. SSR no obliga a que toda la interfaz siga dependiendo del servidor.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": [
      0
    ],
    "code": "",
    "check": "",
    "section": "1. Arquitecturas web — Comparativa",
    "reference": "PDF original UD1, pág. 4",
    "sourcePage": 4,
    "conceptGroup": "U1-ssr",
    "format": "true-false",
    "optionFeedback": [
      "SSR permite entregar HTML inicial y continuar después con JavaScript en el navegador.",
      "Renderizar inicialmente en el servidor no impide la interacción posterior del cliente."
    ],
    "revision": 2,
    "previousVersion": {
      "revision": 1,
      "prompt": "Una aplicación que utiliza SSR no puede continuar ejecutando JavaScript en el navegador.",
      "solution": "El SSR genera el HTML inicial en el servidor, pero la aplicación puede continuar interactuando mediante JavaScript tras la carga. El renderizado inicial no impide la ejecución posterior en el cliente.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correct": [
        1
      ]
    }
  },
  {
    "id": "DES-R19-U1-022",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué caracteriza a una arquitectura de microservicios y por qué pueden utilizarse tecnologías distintas en sus servicios?",
    "solution": "Definición: una arquitectura de microservicios divide una aplicación en servicios independientes, cada uno responsable de una funcionalidad o dominio específico.\n\nCaracterísticas principales\n• Responsabilidad concreta: cada servicio se encarga de una parte de la aplicación, como usuarios, almacén o pedidos.\n• Independencia: cada servicio puede implementar su propia lógica y gestionar sus propios datos, incluyendo operaciones CRUD cuando corresponda.\n• Comunicación: los servicios intercambian información mediante interfaces bien definidas, por ejemplo API REST sobre HTTP.\n• Diversidad tecnológica: cada servicio puede utilizar un lenguaje distinto porque se comunica mediante esas interfaces, sin necesidad de compartir su implementación interna.\n\nEjemplo: usuarios puede estar desarrollado en Java, almacén en PHP y pedidos en Python. Pedidos puede consultar las existencias mediante una API del almacén. No es necesario que los tres estén escritos en el mismo lenguaje.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "Los **microservicios** separan una aplicación en servicios independientes por funcionalidad o dominio.\nSe comunican por interfaces acordadas, por lo que pueden utilizar lenguajes y tecnologías diferentes.",
    "section": "1. Arquitecturas web — Microservizos",
    "reference": "PDF original UD1, págs. 5-6",
    "sourcePage": 5,
    "conceptGroup": "U1-micro"
  },
  {
    "id": "DES-R19-U1-023",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué división de una tienda electrónica se ajusta mejor a una arquitectura de microservicios organizados por dominio funcional?",
    "solution": "Una arquitectura de microservicios divide una aplicación en servicios independientes centrados en funcionalidades o dominios específicos.\n\nLa división adecuada para una tienda es usuarios, almacén y pedidos: cada uno tiene una responsabilidad propia, su lógica y los datos que gestiona.\n\nSeparar HTML, CSS y JavaScript no equivale a dividir la aplicación en microservicios; esos archivos representan tecnologías o recursos de presentación, no dominios de negocio.",
    "options": [
      "Un servicio de usuarios, otro de almacén y otro de pedidos, cada uno con sus responsabilidades.",
      "Una máquina virtual por cada usuario del comercio, sin separar funcionalidades.",
      "Un servicio para todas las páginas HTML, otro para todos los archivos CSS y otro para todos los JavaScript, sin dividir la lógica de negocio.",
      "Un único servicio que ejecuta todas las funciones y comparte una sola interfaz interna sin servicios independientes."
    ],
    "correct": [
      0
    ],
    "code": "",
    "check": "",
    "section": "1. Arquitecturas web — Microservizos",
    "reference": "PDF original UD1, pág. 5",
    "sourcePage": 5,
    "conceptGroup": "U1-micro",
    "optionFeedback": [
      "Usuarios, almacén y pedidos son dominios funcionales con responsabilidades propias.",
      "Dividir máquinas por visitante no separa los dominios de negocio de la aplicación.",
      "Separar extensiones HTML/CSS/JS organiza recursos técnicos, no servicios por dominio.",
      "Un único servicio que concentra toda la lógica no constituye esa separación en microservicios."
    ]
  },
  {
    "id": "DES-R19-U1-024",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué conjunto de operaciones corresponde a CRUD en un servicio que gestiona usuarios?",
    "solution": "CRUD agrupa cuatro operaciones básicas sobre los datos.\n\n• Create: crear un usuario.\n• Read: consultar un usuario.\n• Update: modificar sus datos.\n• Delete: eliminar un usuario.\n\nEn una arquitectura de microservicios, el servicio de usuarios puede implementar estas operaciones para las entidades de su propio dominio.",
    "options": [
      "Crear, consultar, actualizar y eliminar usuarios.",
      "Crear, consultar, actualizar y autenticar usuarios.",
      "Crear, consultar, sincronizar y eliminar usuarios.",
      "Crear, buscar, autorizar y eliminar usuarios."
    ],
    "correct": [
      0
    ],
    "code": "",
    "check": "",
    "section": "1. Arquitecturas web — Microservizos",
    "reference": "PDF original UD1, pág. 5",
    "sourcePage": 5,
    "conceptGroup": "U1-micro",
    "optionFeedback": [
      "Create, Read, Update y Delete corresponden a crear, consultar, actualizar y eliminar datos.",
      "Autenticar verifica la identidad; no sustituye a Delete dentro de CRUD.",
      "Sincronizar datos no sustituye a Update, que significa modificarlos.",
      "Autorizar decide permisos; no es la operación Update de CRUD."
    ],
    "revision": 2,
    "previousVersion": {
      "revision": 1,
      "prompt": "¿Qué conjunto de operaciones corresponde a CRUD en un servicio que gestiona usuarios?",
      "solution": "CRUD agrupa cuatro operaciones básicas sobre los datos.\n\n• Create: crear un usuario.\n• Read: consultar un usuario.\n• Update: modificar sus datos.\n• Delete: eliminar un usuario.\n\nEn una arquitectura de microservicios, el servicio de usuarios puede implementar estas operaciones para las entidades de su propio dominio.",
      "options": [
        "Crear, consultar, actualizar y eliminar usuarios.",
        "Crear conexiones, reutilizarlas, cerrarlas y registrar errores.",
        "Cifrar, redirigir, autenticar y descargar usuarios.",
        "Compilar, ejecutar, reiniciar y desplegar el servidor."
      ],
      "correct": [
        0
      ]
    }
  },
  {
    "id": "DES-R19-U1-025",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Observa el esquema de una tienda electrónica. El servicio de pedidos necesita comprobar el stock y recuperar información del cliente. ¿Cómo puede obtener esos datos sin asumir la lógica interna de los otros servicios?",
    "solution": "Los microservicios son servicios independientes que se comunican mediante interfaces bien definidas. Una opción habitual es una API REST sobre HTTP.\n\nConsulta de stock: pedidos solicita al servicio de almacén la disponibilidad de un producto.\n\nDatos del cliente: pedidos consulta al servicio de usuarios para recuperar la información necesaria.\n\nCada servicio conserva su propia lógica y los datos que gestiona. Pedidos utiliza las respuestas de las API sin tener que ejecutar internamente la lógica de almacén o usuarios. Esta separación permite utilizar tecnologías diferentes en los servicios.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "Pedidos consulta **almacén** para conocer existencias y **usuarios** para obtener los datos del cliente.\nLa comunicación utiliza interfaces definidas, por ejemplo una API REST sobre HTTP.\nCada servicio conserva su lógica; pedidos utiliza las respuestas sin asumir la implementación de los demás.",
    "section": "1. Arquitecturas web — Comunicación entre microservizos",
    "reference": "PDF original UD1, pág. 6",
    "sourcePage": 6,
    "conceptGroup": "U1-micro-api",
    "image": "r19-u1-micro.png"
  },
  {
    "id": "DES-R19-U1-026",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Para comunicarse mediante una API REST sobre HTTP, todos los microservicios deben estar programados en el mismo lenguaje.",
    "solution": "Falso. Los microservicios pueden estar desarrollados en lenguajes diferentes porque se comunican mediante interfaces definidas.\n\nPor ejemplo, un servicio Java puede realizar una petición HTTP a la API REST de un servicio PHP o Python, siempre que respete el formato y las operaciones de esa interfaz. No necesita conocer el lenguaje ni la implementación interna del otro servicio.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": [
      1
    ],
    "code": "",
    "check": "",
    "section": "1. Arquitecturas web — Comunicación entre microservizos",
    "reference": "PDF original UD1, pág. 6",
    "sourcePage": 6,
    "conceptGroup": "U1-micro-api",
    "format": "true-false",
    "optionFeedback": [
      "Una interfaz HTTP no exige que los servicios compartan lenguaje de programación.",
      "El acuerdo está en el protocolo, los datos y las operaciones, no en el lenguaje interno."
    ]
  },
  {
    "id": "DES-R19-U1-027",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué es un hipervisor y qué recursos virtuales puede proporcionar a una máquina virtual?",
    "solution": "Un hipervisor es una capa de software que permite ejecutar varios sistemas o entornos independientes en una misma máquina física mediante la creación de máquinas virtuales. Gestiona y distribuye los recursos físicos entre ellas.\n\nRecursos virtuales: CPU, memoria RAM, almacenamiento e interfaces de red. Cada máquina virtual puede ejecutar su propio sistema operativo utilizando esos recursos.\n\nEjemplos: VirtualBox, VMware y Hyper-V.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "El **hipervisor** crea y gestiona máquinas virtuales sobre un equipo físico.\nDistribuye recursos virtuales de CPU, RAM, almacenamiento y red entre sistemas invitados.",
    "section": "2. Virtualización, nube y contenedores — Virtualización",
    "reference": "PDF original UD1, pág. 7",
    "sourcePage": 7,
    "conceptGroup": "U1-vm"
  },
  {
    "id": "DES-R19-U1-028",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Dos máquinas virtuales Ubuntu funcionan en un equipo físico. ¿Cuál es la función del hipervisor?",
    "solution": "El hipervisor es la capa de software que permite crear máquinas virtuales y gestionar los recursos físicos del anfitrión.\n\nEn este caso asigna recursos virtuales a las dos máquinas Ubuntu, como CPU, memoria y almacenamiento, para que puedan ejecutar sus sistemas operativos de manera independiente. Cada máquina virtual conserva su propio kernel.",
    "options": [
      "Atender exclusivamente las peticiones HTTP de las aplicaciones.",
      "Compartir obligatoriamente un único kernel Ubuntu entre las dos máquinas.",
      "Sustituir las bibliotecas de espacio de usuario de cada sistema invitado.",
      "Gestionar los recursos físicos y proporcionar los entornos virtuales para ambos sistemas."
    ],
    "correct": [
      3
    ],
    "code": "",
    "check": "",
    "section": "2. Virtualización, nube y contenedores — Virtualización",
    "reference": "PDF original UD1, pág. 7",
    "sourcePage": 7,
    "conceptGroup": "U1-vm",
    "optionFeedback": [
      "Atender HTTP es una función del servidor web, no la función principal del hipervisor.",
      "Las máquinas virtuales pueden ejecutar kernels independientes.",
      "Las bibliotecas pertenecen al sistema invitado y no sustituyen al gestor de virtualización.",
      "El hipervisor reparte recursos físicos y proporciona los entornos virtuales."
    ]
  },
  {
    "id": "DES-R19-U1-029",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Distingue el kernel del espacio de usuario y explica qué componente gestiona la memoria y las comunicaciones de red.",
    "solution": "Kernel: núcleo del sistema operativo; gestiona CPU, memoria, dispositivos, ficheros y comunicaciones de red.\n\nEspacio de usuario: aplicaciones, herramientas y bibliotecas que se ejecutan sobre el kernel.\n\nLas aplicaciones solicitan al kernel los servicios que necesitan; la memoria y la red las gestiona el kernel.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "El **kernel** gestiona CPU, memoria, archivos, dispositivos y red.\nEl **espacio de usuario** contiene aplicaciones y bibliotecas que solicitan servicios al kernel.",
    "section": "2. Virtualización, nube y contenedores — O kernel e o espazo de usuario",
    "reference": "PDF original UD1, pág. 7",
    "sourcePage": 7,
    "conceptGroup": "U1-kernel"
  },
  {
    "id": "DES-R19-U1-030",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Una aplicación necesita abrir un archivo y reservar memoria. ¿Qué componente del sistema operativo gestiona esos recursos?",
    "solution": "Respuesta correcta: el kernel, núcleo del sistema operativo.\n\nEl kernel gestiona los recursos de hardware y proporciona servicios a los programas, como el acceso a archivos, la reserva de memoria y las comunicaciones de red.\n\nLa aplicación se ejecuta en el espacio de usuario y solicita esos servicios al kernel, en lugar de gestionar directamente los recursos físicos.",
    "options": [
      "El navegador como parte de la capa de presentación.",
      "Las bibliotecas de usuario, sin intervención del kernel.",
      "El gestor de contenidos web.",
      "El kernel."
    ],
    "correct": [
      3
    ],
    "code": "",
    "check": "",
    "section": "2. Virtualización, nube y contenedores — O kernel e o espazo de usuario",
    "reference": "PDF original UD1, pág. 7",
    "sourcePage": 7,
    "conceptGroup": "U1-kernel",
    "optionFeedback": [
      "El navegador es una aplicación que solicita servicios al sistema operativo.",
      "Las bibliotecas pueden ofrecer interfaces, pero el kernel gestiona finalmente esos recursos.",
      "Un gestor de contenidos no administra la memoria y los archivos de todo el sistema.",
      "El kernel proporciona estos servicios a las aplicaciones."
    ]
  },
  {
    "id": "DES-R19-U1-031",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Compara una máquina virtual y un contenedor Linux respecto al sistema operativo, el kernel, el consumo de recursos y el tiempo de inicio.",
    "solution": "Máquina virtual\n• Sistema operativo: completo e independiente.\n• Kernel: propio de cada máquina virtual.\n• Recursos: normalmente necesita más memoria y almacenamiento.\n• Inicio: suele tardar más al arrancar el sistema completo.\n\nContenedor Linux\n• Entorno: procesos y dependencias aislados en espacio de usuario.\n• Kernel: compartido con el sistema anfitrión de los contenedores.\n• Recursos: suele ser más ligero.\n• Inicio: generalmente más rápido, al no arrancar un kernel propio.\n\nAmbos proporcionan aislamiento, pero mediante mecanismos diferentes.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "La **máquina virtual** ejecuta un sistema operativo con kernel propio.\nEl **contenedor Linux** aísla procesos y dependencias compartiendo el kernel que los ejecuta.\nLa máquina virtual suele consumir más recursos y arrancar más despacio; el contenedor suele ser más ligero.",
    "section": "2. Virtualización, nube y contenedores — Máquinas virtuais e contedores",
    "reference": "PDF original UD1, págs. 7-8",
    "sourcePage": 8,
    "conceptGroup": "U1-vm-container",
    "comparison": {
      "headers": [
        "Aspecto",
        "Máquina virtual",
        "Contenedor Linux"
      ],
      "rows": [
        [
          "Kernel",
          "Propio del sistema invitado.",
          "Compartido con el entorno que ejecuta los contenedores."
        ],
        [
          "Contenido",
          "Sistema operativo invitado y aplicaciones.",
          "Procesos y dependencias de espacio de usuario."
        ],
        [
          "Recursos e inicio",
          "Suele necesitar más recursos y arrancar más despacio.",
          "Suele ser más ligero y arrancar más rápido."
        ]
      ]
    }
  },
  {
    "id": "DES-R19-U1-032",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Por qué un contenedor Linux suele iniciarse más rápidamente que una máquina virtual?",
    "solution": "Un contenedor Linux ejecuta uno o varios procesos en un entorno aislado y comparte el kernel del sistema anfitrión de los contenedores. No tiene que arrancar un sistema operativo completo con un kernel propio.\n\nUna máquina virtual, en cambio, inicia su propio sistema operativo y kernel. Por ello suele consumir más recursos y tardar más en arrancar.",
    "options": [
      "Porque incorpora un hipervisor independiente para cada proceso.",
      "Porque sus procesos no necesitan memoria ni CPU.",
      "Porque no necesita arrancar un sistema operativo completo con un kernel propio.",
      "Porque siempre se ejecuta directamente en el navegador."
    ],
    "correct": [
      2
    ],
    "code": "",
    "check": "",
    "section": "2. Virtualización, nube y contenedores — Máquinas virtuais e contedores",
    "reference": "PDF original UD1, pág. 8",
    "sourcePage": 8,
    "conceptGroup": "U1-vm-container",
    "optionFeedback": [
      "Un contenedor no necesita un hipervisor independiente por cada proceso.",
      "Sus procesos sí utilizan memoria y CPU del sistema que los ejecuta.",
      "Comparte el kernel y evita arrancar otro sistema completo.",
      "Un contenedor puede ejecutar procesos de servidor y no depende del navegador."
    ]
  },
  {
    "id": "DES-R19-U1-033",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Los contenedores Linux creados a partir de una imagen Ubuntu comparten el kernel Linux del entorno que los ejecuta. ¿Verdadero o falso?",
    "solution": "Respuesta correcta: verdadero.\n\nLa imagen Ubuntu aporta programas, bibliotecas y configuración de espacio de usuario. Los procesos de los contenedores utilizan el kernel Linux del sistema que los ejecuta.\n\nCon Docker Desktop, ese kernel puede pertenecer a una máquina virtual Linux. Eso no implica un kernel independiente por cada contenedor.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": [
      0
    ],
    "code": "",
    "check": "",
    "section": "2. Virtualización, nube y contenedores — Máquinas virtuais e contedores",
    "reference": "PDF original UD1, pág. 8",
    "sourcePage": 8,
    "conceptGroup": "U1-vm-container",
    "format": "true-false",
    "optionFeedback": [
      "La imagen aporta espacio de usuario; los contenedores comparten el kernel Linux que los ejecuta.",
      "Crear un contenedor desde Ubuntu no implica arrancar un kernel independiente por contenedor."
    ],
    "revision": 2,
    "previousVersion": {
      "revision": 1,
      "prompt": "Aunque un contenedor se cree a partir de una imagen Ubuntu, cada contenedor Linux arranca necesariamente un kernel Ubuntu independiente.",
      "solution": "Falso. La imagen Ubuntu aporta programas, bibliotecas y configuración de espacio de usuario.\n\nLos procesos del contenedor comparten el kernel del sistema que los ejecuta.\n\nMatiz técnico: con Docker Desktop, ese kernel Linux puede estar dentro de una máquina virtual; no es un kernel distinto por cada contenedor.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correct": [
        1
      ]
    }
  },
  {
    "id": "DES-R19-U1-034",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "En Docker, ¿qué diferencia hay entre una imagen y un contenedor creado a partir de ella?",
    "solution": "Imagen Docker: paquete reutilizable que contiene la aplicación, las bibliotecas, los archivos y la configuración necesarios para crear un contenedor.\n\nContenedor: instancia creada a partir de una imagen que proporciona un entorno aislado para ejecutar uno o varios procesos utilizando el kernel compartido.\n\nEjemplo: con una imagen ubuntu:24.04 podemos crear varios contenedores distintos. La imagen es la base de partida; los contenedores son las instancias que se crean a partir de ella.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "La **imagen** es una base reutilizable con programas, dependencias y configuración.\nEl **contenedor** es una instancia creada a partir de esa imagen, con su propio entorno de procesos.\nUna misma imagen permite crear varios contenedores distintos.",
    "section": "2. Virtualización, nube y contenedores — Imaxes e contedores",
    "reference": "PDF original UD1, pág. 8",
    "sourcePage": 8,
    "conceptGroup": "U1-image"
  },
  {
    "id": "DES-R19-U1-035",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Un equipo crea tres contenedores a partir de ubuntu:24.04. ¿Qué conclusión es correcta?",
    "solution": "Una imagen es un paquete reutilizable que contiene los elementos necesarios para crear contenedores. Un contenedor es una instancia de esa imagen.\n\nLos tres contenedores creados desde ubuntu:24.04 parten de la misma imagen, pero son instancias distintas y pueden ejecutar procesos en sus propios entornos aislados.",
    "options": [
      "Cada contenedor debe tener una imagen completamente diferente.",
      "La imagen pasa a ser tres máquinas virtuales con tres kernels propios.",
      "Una misma imagen puede servir como base para varios contenedores independientes.",
      "Los tres contenedores son el mismo entorno de ejecución porque usan la misma etiqueta."
    ],
    "correct": [
      2
    ],
    "code": "",
    "check": "",
    "section": "2. Virtualización, nube y contenedores — Imaxes e contedores",
    "reference": "PDF original UD1, pág. 8",
    "sourcePage": 8,
    "conceptGroup": "U1-image",
    "optionFeedback": [
      "La imagen es reutilizable; no hace falta una imagen distinta por instancia.",
      "Un contenedor no se convierte en una máquina virtual con kernel propio.",
      "La misma base permite crear instancias con procesos y estado independientes.",
      "Compartir etiqueta e imagen no fusiona los entornos de ejecución."
    ]
  },
  {
    "id": "DES-R19-U1-036",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "Relaciona EC2, S3 y RDS con el tipo de recurso que ofrece cada servicio de AWS.",
    "solution": "La computación en la nube permite utilizar recursos informáticos de un proveedor a través de una red. En AWS, los tres servicios tienen finalidades diferentes.\n\nEC2: capacidad de cálculo para ejecutar servidores o aplicaciones.\n\nS3: almacenamiento de archivos como objetos.\n\nRDS: servicio gestionado de bases de datos relacionales.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2. Virtualización, nube y contenedores — Computación na nube",
    "reference": "PDF original UD1, pág. 8",
    "sourcePage": 8,
    "conceptGroup": "U1-cloud",
    "pairs": [
      {
        "left": "EC2",
        "right": "Capacidad de cálculo"
      },
      {
        "left": "S3",
        "right": "Almacenamiento"
      },
      {
        "left": "RDS",
        "right": "Bases de datos"
      }
    ]
  },
  {
    "id": "DES-R19-U1-037",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Una aplicación necesita ejecutar su servidor, almacenar archivos como objetos y utilizar una base de datos relacional gestionada. ¿Qué servicio de AWS elegirías para cada necesidad?",
    "solution": "EC2: proporciona capacidad de cálculo para ejecutar el servidor de la aplicación.\n\nS3: proporciona almacenamiento de objetos, adecuado para archivos como imágenes o documentos.\n\nRDS: permite utilizar una base de datos relacional gestionada.\n\nLos tres son servicios de computación en la nube. Pueden combinarse para que cada uno cubra una responsabilidad distinta de la infraestructura.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**EC2:** capacidad de cálculo para ejecutar el servidor.\n**S3:** almacenamiento de archivos como objetos.\n**RDS:** base de datos relacional gestionada.",
    "section": "2. Virtualización, nube y contenedores — Computación na nube",
    "reference": "PDF original UD1, pág. 8",
    "sourcePage": 8,
    "conceptGroup": "U1-cloud"
  },
  {
    "id": "DES-R19-U1-038",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Define qué es un servidor web e indica qué tipos de recursos puede entregar al cliente.",
    "solution": "Un servidor web es un software que recibe peticiones HTTP o HTTPS de los clientes y devuelve los recursos o las respuestas correspondientes.\n\nRecursos que puede entregar\n• Documentos HTML, hojas de estilo CSS y archivos JavaScript.\n• Imágenes y otros archivos estáticos.\n• Respuestas dinámicas generadas por otros componentes de la aplicación.\n\nTambién puede actuar como intermediario entre el navegador y otros componentes. Ejemplos: Apache HTTP Server, Nginx y Microsoft IIS.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "Un **servidor web** recibe peticiones HTTP/HTTPS y devuelve recursos o respuestas.\nPuede entregar HTML, CSS, JavaScript, imágenes y respuestas dinámicas generadas por la aplicación.",
    "section": "3. Servidores web — Que é un servidor web?",
    "reference": "PDF original UD1, pág. 9",
    "sourcePage": 9,
    "conceptGroup": "U1-web"
  },
  {
    "id": "DES-R19-U1-039",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "Relaciona Apache HTTP Server, Nginx e IIS con la característica que mejor distingue cada producto de los otros dos.",
    "solution": "Los tres productos son servidores web, es decir, reciben peticiones HTTP/HTTPS y proporcionan recursos o respuestas.\n\nApache HTTP Server: servidor web altamente configurable.\n\nNginx: servidor web y proxy inverso, especialmente utilizado con numerosas conexiones simultáneas.\n\nMicrosoft IIS: servidor web integrado en el ecosistema Windows Server.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "3. Servidores web — Que é un servidor web?",
    "reference": "PDF original UD1, pág. 9",
    "sourcePage": 9,
    "conceptGroup": "U1-web",
    "pairs": [
      {
        "left": "Apache HTTP Server",
        "right": "Altamente configurable y ampliamente utilizado"
      },
      {
        "left": "Nginx",
        "right": "Servidor web y proxy inverso para numerosas conexiones simultáneas"
      },
      {
        "left": "Microsoft IIS",
        "right": "Integrado en el ecosistema Windows Server"
      }
    ]
  },
  {
    "id": "DES-R19-U1-040",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "En una arquitectura Navegador → Apache/Nginx → PHP → Base de datos, ¿qué responsabilidad corresponde a cada uno de los tres componentes del servidor?",
    "solution": "Apache/Nginx: recibe las peticiones HTTP y entrega las respuestas.\n\nPHP: ejecuta el código de la aplicación y genera contenido dinámico.\n\nBase de datos: almacena y recupera la información.\n\nPHP es un lenguaje y entorno de ejecución, no el servidor web que cumple el papel de Apache o Nginx en este esquema.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**Apache/Nginx** atiende HTTP y entrega la respuesta.\n**PHP** ejecuta la lógica y genera contenido dinámico.\nLa **base de datos** almacena y consulta la información.",
    "section": "3. Servidores web — Servidor web e aplicación web",
    "reference": "PDF original UD1, pág. 10",
    "sourcePage": 10,
    "conceptGroup": "U1-php-web"
  },
  {
    "id": "DES-R19-U1-041",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "En una arquitectura formada por Apache, PHP y una base de datos, PHP sustituye a Apache en su función de servidor web por el mero hecho de generar HTML.",
    "solution": "Generar HTML mediante PHP no equivale a asumir el papel del servidor web en esa arquitectura.\n\nApache atiende HTTP y PHP ejecuta código de la aplicación.\n\nLos productos pueden integrar funciones, pero sus responsabilidades conceptuales son distintas.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": [
      1
    ],
    "code": "",
    "check": "",
    "section": "3. Servidores web — Servidor web e aplicación web",
    "reference": "PDF original UD1, pág. 10",
    "sourcePage": 10,
    "conceptGroup": "U1-php-web",
    "format": "true-false",
    "optionFeedback": [
      "Generar el HTML no basta para asumir el papel de servidor web en la arquitectura descrita.",
      "Apache atiende HTTP y PHP ejecuta la lógica que genera el contenido."
    ]
  },
  {
    "id": "DES-R19-U1-042",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Cuál es la diferencia principal entre un servidor web y uno de aplicaciones?",
    "solution": "Servidor web: recibe peticiones HTTP/HTTPS y entrega recursos estáticos o respuestas dinámicas generadas por otros componentes. Ejemplos: Apache HTTP Server, Nginx e IIS.\n\nServidor de aplicaciones: proporciona un entorno para ejecutar la lógica y los servicios de una aplicación, como gestión de sesiones, seguridad y acceso a datos. Ejemplos: WildFly o Payara.\n\nDiferencia clave: el primero se centra en la comunicación HTTP y la entrega de recursos; el segundo, en la ejecución de la aplicación. Un mismo producto puede integrar ambas funciones.",
    "options": [
      "El servidor web no puede devolver respuestas dinámicas en ninguna arquitectura.",
      "El servidor de aplicaciones se ocupa únicamente de almacenar datos.",
      "El primero atiende principalmente HTTP y sirve recursos; el segundo ofrece un entorno para ejecutar la lógica y los servicios de la aplicación.",
      "El primero solo funciona en Linux y el segundo solo en Windows."
    ],
    "correct": [
      2
    ],
    "code": "",
    "check": "",
    "section": "3. Servidores web — Servidor web e servidor de aplicacións",
    "reference": "PDF original UD1, págs. 10–12",
    "sourcePage": 10,
    "conceptGroup": "U1-web-app",
    "comparison": {
      "headers": [
        "Responsabilidad",
        "Servidor web",
        "Servidor de aplicaciones"
      ],
      "rows": [
        [
          "Función principal",
          "Atender HTTP y entregar recursos.",
          "Ejecutar la lógica y servicios de la aplicación."
        ],
        [
          "Servicios",
          "Recursos estáticos y cooperación con la parte dinámica.",
          "Sesiones, seguridad, componentes y acceso a datos."
        ],
        [
          "Integración",
          "Puede compartir producto con otras funciones.",
          "No exige una máquina distinta del servidor web."
        ]
      ]
    },
    "optionFeedback": [
      "Un servidor web puede entregar respuestas dinámicas cooperando con otros componentes.",
      "Almacenar datos es la responsabilidad de la capa de datos, no la única de un servidor de aplicaciones.",
      "Distingue la atención HTTP de la provisión de servicios y ejecución de la aplicación.",
      "La diferencia se refiere a responsabilidades, no a un reparto obligatorio entre sistemas operativos."
    ]
  },
  {
    "id": "DES-R19-U1-043",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Explica cómo se reparten las responsabilidades en una arquitectura formada por navegador, servidor web, servidor de aplicaciones y base de datos. Indica si las funciones tienen que estar siempre en productos separados.",
    "solution": "Navegador: solicita recursos y presenta la respuesta.\n\nServidor web: recibe peticiones HTTP/HTTPS, sirve recursos estáticos o reenvía las peticiones que requieren procesamiento.\n\nServidor de aplicaciones: ejecuta la lógica y los servicios de la aplicación.\n\nBase de datos: almacena y recupera la información que necesita la aplicación.\n\nEstas responsabilidades pueden estar distribuidas en varios productos o integradas en uno, según la tecnología.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "El **navegador** solicita recursos y presenta los resultados.\nEl **servidor web** atiende HTTP y sirve recursos o deriva el procesamiento.\nEl **servidor de aplicaciones** ejecuta la lógica y accede a la base de datos, que almacena la información.\nLas responsabilidades pueden integrarse en un producto o distribuirse; no exigen productos separados.",
    "section": "3. Servidores web — Servidor web e servidor de aplicacións",
    "reference": "PDF original UD1, págs. 10–12",
    "sourcePage": 10,
    "conceptGroup": "U1-web-app"
  },
  {
    "id": "DES-R19-U1-044",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "multi",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué capacidades puede proporcionar un servidor de aplicaciones? Selecciona todas las correctas.",
    "solution": "Un servidor de aplicaciones proporciona un entorno para ejecutar aplicaciones y servicios del lado servidor.\n\nFuncionalidades que puede ofrecer\n• Ejecución de la lógica de negocio.\n• Gestión de sesiones.\n• Seguridad y autenticación.\n• Acceso a bases de datos y otros recursos.\n• Gestión de componentes y servicios de la aplicación.\n\nNo tiene como responsabilidad sustituir al navegador ni virtualizar hardware, función que corresponde al hipervisor.",
    "options": [
      "Sustitución necesaria del navegador para presentar la interfaz al usuario.",
      "Acceso a bases de datos y otros recursos.",
      "Virtualización obligatoria de todo el hardware mediante un hipervisor.",
      "Gestión de sesiones y mecanismos de seguridad y autenticación.",
      "Ejecución de la lógica y gestión de componentes de la aplicación."
    ],
    "correct": [
      1,
      3,
      4
    ],
    "code": "",
    "check": "",
    "section": "4. Servidores de aplicacións",
    "reference": "PDF original UD1, pág. 11",
    "sourcePage": 11,
    "conceptGroup": "U1-app-server",
    "optionFeedback": [
      "La interfaz sigue siendo mostrada por el navegador del usuario.",
      "Puede proporcionar acceso gestionado a bases de datos y otros recursos.",
      "Virtualizar hardware es la función de un hipervisor, no una capacidad obligatoria del servidor de aplicaciones.",
      "Puede ofrecer servicios de sesión, seguridad y autenticación.",
      "Ejecutar la lógica y gestionar componentes es parte de su función."
    ]
  },
  {
    "id": "DES-R19-U1-045",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "Relaciona cada servidor de aplicaciones con su ámbito tecnológico o su fabricante.",
    "solution": "Apache Tomcat: aplicaciones Java basadas en servlets.\n\nWildFly y Payara: aplicaciones del ecosistema Jakarta EE.\n\nWebLogic: servidor empresarial de Oracle.\n\nWebSphere: plataforma empresarial de IBM.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "4. Servidores de aplicacións",
    "reference": "PDF original UD1, pág. 11",
    "sourcePage": 11,
    "conceptGroup": "U1-app-server",
    "pairs": [
      {
        "left": "Apache Tomcat",
        "right": "Aplicaciones Java basadas en servlets"
      },
      {
        "left": "WildFly",
        "right": "Ecosistema Jakarta EE"
      },
      {
        "left": "WebLogic",
        "right": "Servidor empresarial de Oracle"
      },
      {
        "left": "WebSphere",
        "right": "Plataforma empresarial de IBM"
      }
    ]
  },
  {
    "id": "DES-R19-U1-046",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué producto de la lista está orientado a ejecutar aplicaciones Java basadas en servlets?",
    "solution": "Respuesta correcta: Apache Tomcat.\n\nTomcat proporciona un entorno para ejecutar aplicaciones Java basadas en servlets y tecnologías relacionadas.\n\nApache HTTP Server, Nginx e IIS son servidores web cuya función principal es atender peticiones HTTP/HTTPS y proporcionar recursos o respuestas. Tomcat y Apache HTTP Server no son el mismo producto.",
    "options": [
      "Apache HTTP Server.",
      "Microsoft IIS.",
      "Nginx.",
      "Apache Tomcat."
    ],
    "correct": [
      3
    ],
    "code": "",
    "check": "",
    "section": "4. Servidores de aplicacións",
    "reference": "PDF original UD1, pág. 11",
    "sourcePage": 11,
    "conceptGroup": "U1-app-server",
    "optionFeedback": [
      "Apache HTTP Server atiende HTTP; no es el contenedor Java Tomcat.",
      "IIS es un servidor web de Microsoft, no el producto especializado en servlets de la lista.",
      "Nginx es servidor web y proxy; no es un contenedor de servlets.",
      "Tomcat proporciona el entorno de ejecución de servlets y tecnologías web Java."
    ]
  },
  {
    "id": "DES-R19-U1-047",
    "subjectId": "despregamento",
    "unit": 1,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Cita dos servidores de aplicaciones que implementen tecnologías de la plataforma Jakarta EE.",
    "solution": "Dos ejemplos son WildFly y Payara, orientados a aplicaciones del ecosistema Jakarta EE.\n\nUn servidor de aplicaciones proporciona un entorno para ejecutar la lógica y los servicios de una aplicación, como gestión de sesiones, seguridad y acceso a datos.\n\nApache Tomcat está especializado en aplicaciones Java basadas en servlets y tecnologías relacionadas; no debe confundirse con Apache HTTP Server.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "Dos ejemplos válidos son **WildFly y Payara**; también se aceptan otros servidores que cumplan la plataforma solicitada.\nEstos servidores ofrecen un entorno de ejecución y servicios para aplicaciones Jakarta EE.",
    "section": "4. Servidores de aplicacións",
    "reference": "PDF original UD1, pág. 11",
    "sourcePage": 11,
    "conceptGroup": "U1-jakarta"
  },
  {
    "id": "DES-R19-U2-001",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "order",
    "level": "medio",
    "origin": "temario",
    "prompt": "Ordena las operaciones del ciclo básico de atención de una petición HTTP en un servidor web.",
    "solution": "Contexto: un servidor web es un programa que atiende solicitudes HTTP o HTTPS de clientes, normalmente navegadores. El puerto identifica el punto de comunicación; HTTP utiliza habitualmente el 80.\n\n1. Escuchar en el puerto TCP configurado.\n\n2. Recibir la petición del cliente.\n\n3. Localizar el recurso solicitado.\n\n4. Enviar la respuesta por la conexión correspondiente.\n\nSi el recurso no se encuentra, el ejemplo básico devuelve 404 Not Found.\n\nEjemplo: al solicitar /index.html, el servidor busca el recurso y responde al navegador. Si no está disponible, puede devolver 404. El ciclo se repite para cada recurso solicitado.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "1. Introdución aos servidores web — Funcionamento básico",
    "reference": "PDF original UD2, pág. 1",
    "sourcePage": 1,
    "conceptGroup": "U2-http",
    "sequence": [
      "Escuchar en el puerto TCP configurado",
      "Recibir la petición del cliente",
      "Buscar el recurso solicitado",
      "Enviar el recurso o devolver un error 404 si no se encuentra"
    ]
  },
  {
    "id": "DES-R19-U2-002",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Un cliente se conecta a Apache por el puerto correcto y recibe una respuesta HTTP 404. ¿Qué indica ese código de estado?",
    "solution": "Respuesta correcta: 404 Not Found (recurso no encontrado).\n\nUn código de estado HTTP es un número que el servidor devuelve para indicar el resultado de una petición. Apache ha recibido la solicitud y ha respondido, pero no ha localizado el recurso solicitado.\n\nOtros códigos que debes distinguir\n• 200 OK: petición procesada correctamente.\n• 401 Unauthorized: faltan credenciales válidas para acceder a un recurso protegido.\n• 403 Forbidden: el servidor entiende la petición, pero deniega el acceso.\n• 404 Not Found: no encuentra el recurso solicitado.\n\nPor qué no las demás: un puerto sin servicio de escucha no produciría por sí mismo una respuesta HTTP de Apache.\n\nLa autenticación y la denegación de acceso corresponden normalmente a 401 y 403, respectivamente.\n\nEjemplo complementario: pedir /archivo-inexistente.html puede producir un 404.",
    "options": [
      "El servidor no está escuchando en ese puerto.",
      "El cliente no ha superado la autenticación.",
      "El recurso existe pero se ha prohibido necesariamente el acceso.",
      "El servidor no ha encontrado el recurso solicitado."
    ],
    "correct": [
      3
    ],
    "code": "",
    "check": "",
    "section": "1. Introdución aos servidores web — Funcionamento básico",
    "reference": "PDF original UD2, pág. 1",
    "sourcePage": 1,
    "conceptGroup": "U2-http",
    "optionFeedback": [
      "Un puerto sin servicio no produciría por sí solo una respuesta HTTP de Apache.",
      "La falta de credenciales válidas corresponde normalmente a 401, no a 404.",
      "Una denegación de acceso corresponde a 403; 404 indica recurso no encontrado.",
      "Apache ha atendido la solicitud, pero no ha encontrado el recurso solicitado."
    ]
  },
  {
    "id": "DES-R19-U2-003",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "multi",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué afirmaciones sobre Apache HTTP Server, IIS y Nginx son correctas? Selecciona todas las que correspondan.",
    "solution": "Un servidor web recibe peticiones HTTP/HTTPS y proporciona recursos o respuestas a los clientes. Apache, IIS y Nginx desempeñan ese papel, aunque pertenecen a ecosistemas distintos.\n\nApache HTTP Server: código abierto, disponible para Windows y Linux.\n\nIIS: software propietario de Microsoft integrado en Windows Server.\n\nNginx: código abierto y adecuado para numerosas conexiones simultáneas.\n\nNginx no es un contenedor Java de servlets (ese papel corresponde a Tomcat) e IIS no es un módulo de Apache.\n\nEjemplo: en Ubuntu podemos instalar Apache, mientras que IIS forma parte de Windows Server. Tomcat, en cambio, está especializado en ejecutar aplicaciones Java basadas en servlets.",
    "options": [
      "Apache es de código abierto y dispone de versiones para Windows y Linux.",
      "Nginx es un servidor de aplicaciones Java basado en servlets.",
      "IIS es software propietario de Microsoft integrado en Windows Server.",
      "Nginx es de código abierto y resulta adecuado para numerosos accesos.",
      "IIS es un módulo de Apache disponible solo en Linux."
    ],
    "correct": [
      0,
      2,
      3
    ],
    "code": "",
    "check": "",
    "section": "1. Introdución aos servidores web — Software de servidor web",
    "reference": "PDF original UD2, pág. 1",
    "sourcePage": 1,
    "conceptGroup": "U2-servers",
    "optionFeedback": [
      "Apache HTTP Server es de código abierto y dispone de versiones para ambos sistemas.",
      "El producto especializado en servlets de este temario es Tomcat, no Nginx.",
      "IIS pertenece al ecosistema Windows Server de Microsoft.",
      "Nginx es un servidor web de código abierto diseñado para gestionar numerosas conexiones.",
      "IIS no es un módulo de Apache ni un producto exclusivo de Linux."
    ]
  },
  {
    "id": "DES-R19-U2-004",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué diferencia existe entre Cloudflare y un servidor web como Apache o Nginx instalado en nuestro servidor?",
    "solution": "Un servidor de origen es el que aloja o genera el contenido de una web. Cloudflare puede situarse entre ese servidor y los visitantes.\n\nCloudflare: plataforma externa de servicios en la nube que puede complementar la infraestructura web con CDN, proxy inverso y protección frente a determinados ataques.\n\nApache y Nginx: software que podemos instalar en nuestro servidor para atender peticiones web.\n\nUna plataforma intermediaria no sustituye necesariamente al servidor de origen.\n\nCDN significa Content Delivery Network (red de distribución de contenido). Un proxy inverso recibe solicitudes en nombre del servidor de origen. DDoS significa Distributed Denial of Service (denegación de servicio distribuida).",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**Cloudflare** es una plataforma externa que puede situarse delante del servidor de origen.\n**Apache/Nginx** es software que se instala para atender peticiones; la intermediación no elimina necesariamente el origen.",
    "section": "1. Introdución aos servidores web — Cloudflare",
    "reference": "PDF original UD2, pág. 2",
    "sourcePage": 2,
    "conceptGroup": "U2-cloudflare"
  },
  {
    "id": "DES-R19-U2-005",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Un sitio recibe visitantes de varios países y su servidor de origen sufre picos de tráfico. Explica cómo pueden ayudar las funciones de CDN, proxy inverso y seguridad de Cloudflare.",
    "solution": "Cloudflare es una plataforma de servicios en la nube que puede actuar como intermediaria delante de un servidor web de origen.\n\nCDN: distribuye copias de determinados recursos en ubicaciones próximas a los visitantes, reduciendo latencia y parte de la carga del origen.\n\nProxy inverso: recibe las peticiones por delante del servidor de origen y las reenvía cuando es necesario.\n\nSeguridad: puede ayudar a mitigar ataques como DDoS.\n\nEstas funciones se complementan; el servidor de origen sigue siendo necesario para las solicitudes que debe procesar.\n\nCDN (Content Delivery Network) significa red de distribución de contenidos. DDoS (Distributed Denial of Service) es una denegación de servicio distribuida. Ejemplo: servir una imagen desde una copia próxima al visitante puede evitar una petición al origen.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "La **CDN** sirve copias próximas al visitante y puede reducir latencia y carga del origen.\nEl **proxy inverso** recibe peticiones y las reenvía al origen cuando procede.\nLas medidas de seguridad pueden mitigar ataques DDoS; los datos nuevos siguen necesitando procesamiento del origen.",
    "section": "1. Introdución aos servidores web — Cloudflare",
    "reference": "PDF original UD2, pág. 2",
    "sourcePage": 2,
    "conceptGroup": "U2-cloudflare"
  },
  {
    "id": "DES-R19-U2-006",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Interpreta estos comandos en una máquina virtual Ubuntu. Distingue iniciar el servicio ahora de configurar su inicio automático.",
    "solution": "Contexto: instalar Apache incorpora el software al sistema. Arrancar el servicio es una acción diferente: permite que Apache comience a recibir peticiones.\n\nPreparación\n• apt update: actualiza la información de los repositorios.\n• apt install apache2 -y: instala Apache y acepta automáticamente las confirmaciones.\n\nGestión del servicio\n• systemctl start: inicia Apache en ese momento.\n• systemctl enable: configura su inicio automático.\n• systemctl status: consulta el estado (active (running) indica que está en ejecución).\n\nDiferencia clave: enable no implica necesariamente que el servicio se inicie inmediatamente.\n\nEjemplo: start inicia el servicio ahora; enable prepara su inicio automático al arrancar Ubuntu. Es posible configurar uno sin hacer el otro.",
    "options": [],
    "correct": [],
    "code": "sudo apt update\nsudo apt install apache2 -y\nsudo systemctl start apache2\nsudo systemctl enable apache2\nsudo systemctl status apache2",
    "check": "`apt update` actualiza los índices de paquetes y `apt install` instala Apache.\n`start` inicia el servicio ahora; `enable` configura el inicio automático y no equivale por sí solo a arrancarlo.\n`status` consulta el estado, sin iniciar ni habilitar el servicio.",
    "section": "2. Servidor web Apache — Instalación de Apache",
    "reference": "PDF original UD2, pág. 3",
    "sourcePage": 3,
    "conceptGroup": "U2-install"
  },
  {
    "id": "DES-R19-U2-007",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Una máquina virtual Ubuntu utiliza systemd, pero un contenedor Ubuntu ejecuta una consola sin systemd como proceso de inicio. ¿Por qué se utiliza systemctl en la primera y service apache2 start en el segundo?",
    "solution": "systemd es un sistema de inicio y gestión de servicios. systemctl es la herramienta que permite consultar y controlar los servicios que gestiona.\n\nMáquina virtual: dispone de systemd como sistema de inicio; systemctl gestiona sus servicios.\n\nContenedor: en el entorno indicado no se está ejecutando systemd como proceso de inicio; se utiliza service para gestionar Apache.\n\nLa diferencia depende del entorno, no de que Apache sea un servidor distinto.\n\nEjemplo: sudo systemctl status apache2 en la máquina virtual y service apache2 status en el contenedor indicado tienen la finalidad de consultar el estado, aunque utilizan mecanismos de gestión diferentes.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "En la máquina virtual, **systemd** gestiona los servicios y `systemctl` se comunica con él.\nEn el contenedor descrito no se ejecuta systemd como inicio; se utiliza el mecanismo disponible mediante `service`.",
    "section": "2. Servidor web Apache — Instalación de Apache",
    "reference": "PDF original UD2, págs. 3-4",
    "sourcePage": 3,
    "conceptGroup": "U2-install"
  },
  {
    "id": "DES-R19-U2-008",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "Apache está instalado en Ubuntu y quieres gestionar su servicio. Relaciona cada operación con su efecto.",
    "solution": "Contexto: Apache es un servidor web que se ejecuta como servicio. Podemos controlar si está funcionando y cuándo lee de nuevo sus archivos de configuración.\n\nOperaciones y finalidad\n• start: inicia el servicio para que pueda atender peticiones.\n• stop: lo detiene y deja de atender nuevas peticiones.\n• restart: detiene y vuelve a iniciar el servicio, cargando la configuración.\n• reload: vuelve a cargar la configuración sin detener completamente el servicio.\n• status: consulta si está activo, sin cambiar su estado.\n\nEn una máquina virtual con systemd se usa, por ejemplo, sudo systemctl reload apache2. En el contenedor de las prácticas se usa service apache2 reload. Si cambias un VirtualHost, primero valida la sintaxis con apache2ctl configtest y luego aplica el cambio.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.1. Iniciar, parar e reiniciar Apache",
    "reference": "PDF original UD2, pág. 4",
    "sourcePage": 4,
    "conceptGroup": "U2-service",
    "pairs": [
      {
        "left": "start",
        "right": "Inicia el servicio"
      },
      {
        "left": "stop",
        "right": "Detiene el servicio"
      },
      {
        "left": "restart",
        "right": "Detiene e inicia de nuevo el servicio"
      },
      {
        "left": "reload",
        "right": "Vuelve a cargar la configuración sin detener completamente el servicio"
      },
      {
        "left": "status",
        "right": "Consulta el estado del servicio"
      }
    ]
  },
  {
    "id": "DES-R19-U2-009",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Has modificado un fichero de Apache y el servicio está funcionando. ¿Qué diferencia hay entre recargarlo y reiniciarlo?",
    "solution": "Los archivos de configuración contienen directivas que Apache debe cargar para que tengan efecto. Guardar el fichero no basta si el servicio sigue funcionando con su configuración anterior.\n\nreload: recarga la configuración sin detener completamente Apache.\n\nrestart: detiene y vuelve a iniciar el servicio.\n\nAmbos pueden aplicar cambios. Antes conviene validar la sintaxis para evitar introducir una configuración incorrecta.\n\nEjemplo: tras cambiar DirectoryIndex, valida con apache2ctl configtest. Si no hay errores, reload permite aplicar el cambio sin una parada completa; restart vuelve a iniciar el servicio.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "`reload` vuelve a cargar la configuración sin una parada completa; `restart` detiene e inicia el servicio.\nGuardar el archivo no aplica por sí solo el cambio: conviene comprobar la sintaxis antes de recargar o reiniciar.",
    "section": "2.1. Iniciar, parar e reiniciar Apache",
    "reference": "PDF original UD2, pág. 4",
    "sourcePage": 4,
    "conceptGroup": "U2-reload"
  },
  {
    "id": "DES-R19-U2-010",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "¿Qué comprueba el siguiente comando? Explica qué significa Syntax OK y si confirma por sí solo que una página es accesible.",
    "solution": "apache2ctl es una herramienta de control y diagnóstico de Apache; configtest es la operación que verifica los archivos de configuración.\n\nComprueba la sintaxis de los archivos de configuración de Apache; apache2ctl -t realiza la misma comprobación. Syntax OK significa que no se han encontrado errores sintácticos en la configuración.\n\nNo demuestra que el servicio esté iniciado ni que DNS, permisos o acceso a una página funcionen. Es recomendable ejecutarlo antes de recargar o reiniciar.\n\nEjemplo: un ServerName puede estar bien escrito y, aun así, no resolverse por DNS. Sintaxis correcta no es lo mismo que acceso correcto desde un navegador.",
    "options": [],
    "correct": [],
    "code": "apache2ctl configtest",
    "check": "`configtest` comprueba la **sintaxis** de la configuración de Apache.\n**Syntax OK** significa que no se detectaron errores sintácticos.\nNo prueba que Apache esté iniciado ni que DNS, permisos, red y página funcionen correctamente.",
    "section": "2.1. Iniciar, parar e reiniciar Apache — Comprobar a configuración",
    "reference": "PDF original UD2, pág. 5",
    "sourcePage": 5,
    "conceptGroup": "U2-configtest",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-011",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Quieres consultar los sitios virtuales configurados en Apache, no sus módulos. ¿Qué comando es el adecuado?",
    "solution": "Respuesta correcta: apache2ctl -S.\n\nApache permite alojar varios sitios web mediante VirtualHosts (sitios virtuales), cada uno con su propia configuración. -S permite inspeccionar qué sitios virtuales reconoce Apache a partir de sus archivos de configuración.\n\nOtros comandos y para qué sirven\n• apache2ctl -M: lista los módulos cargados, es decir, las extensiones que añaden funciones a Apache.\n• apache2ctl -t o apache2ctl configtest: verifica la sintaxis; si es válida muestra Syntax OK.\n• service apache2 status: consulta el estado del servicio en el contenedor.\n\nEjemplo de uso: si web2.test muestra el contenido de web1.test, -S ayuda a revisar los sitios y nombres configurados; no demuestra por sí solo que el navegador pueda acceder correctamente.",
    "options": [
      "apache2ctl -t",
      "apache2ctl -M",
      "apache2ctl -S",
      "service apache2 status"
    ],
    "correct": [
      2
    ],
    "code": "",
    "check": "",
    "section": "2.1. Iniciar, parar e reiniciar Apache — Comprobar a configuración",
    "reference": "PDF original UD2, pág. 5",
    "sourcePage": 5,
    "conceptGroup": "U2-diagnostic",
    "optionFeedback": [
      "`-t` valida la sintaxis de la configuración.",
      "`-M` muestra módulos cargados.",
      "`-S` permite inspeccionar los sitios virtuales configurados.",
      "`status` consulta el estado del servicio, no enumera los VirtualHosts."
    ]
  },
  {
    "id": "DES-R19-U2-012",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "order",
    "level": "medio",
    "origin": "temario",
    "prompt": "Ordena las acciones para aplicar de forma prudente un cambio en la configuración de Apache que está en ejecución.",
    "solution": "Cuando Apache está funcionando, un cambio erróneo de configuración puede impedir que se apliquen correctamente las reglas nuevas. Por eso se valida antes de recargar.\n\nPrimero se guarda el cambio, después se valida la sintaxis y solo si es correcta se aplica la configuración.\n\nVerificar el sitio permite distinguir una configuración sintácticamente válida de un funcionamiento correcto.\n\nOrden práctico: editar y guardar el fichero → apache2ctl configtest → si muestra Syntax OK, recargar Apache → probar el sitio desde el navegador.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.1. Iniciar, parar e reiniciar Apache — Comprobar a configuración",
    "reference": "PDF original UD2, pág. 5",
    "sourcePage": 5,
    "conceptGroup": "U2-apply",
    "sequence": [
      "Editar y guardar el fichero de configuración",
      "Comprobar la sintaxis con apache2ctl configtest",
      "Si la comprobación es correcta, recargar el servicio Apache",
      "Comprobar el funcionamiento del sitio afectado"
    ]
  },
  {
    "id": "DES-R19-U2-013",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "multi",
    "level": "medio",
    "origin": "temario",
    "prompt": "Selecciona las reglas correctas de escritura de directivas en los archivos de configuración de Apache.",
    "solution": "Contexto: las directivas son instrucciones que Apache lee de sus ficheros de configuración para determinar su comportamiento. Una escritura incorrecta puede impedir que cargue los cambios.\n\nAfirmaciones correctas\n• Los nombres de las directivas no distinguen mayúsculas de minúsculas: Listen y listen son el mismo nombre de directiva.\n• Una barra invertida al final de una línea permite continuarla, siempre que no haya caracteres ni espacios después.\n• Los argumentos con espacios deben ir entre comillas, por ejemplo DocumentRoot \"/var/www/mi sitio\".\n\nAfirmaciones incorrectas\n• Los comentarios con # deben ir en su propia línea, no detrás de una directiva.\n• Los argumentos no son siempre insensibles a mayúsculas: una ruta de Linux puede distinguirlas.\n\nTambién se ignoran las líneas vacías y los espacios al principio de línea. Para comprobar la sintaxis usa apache2ctl configtest.",
    "options": [
      "Los nombres de las directivas no distinguen mayúsculas y minúsculas.",
      "Se pueden añadir comentarios con # al final de cualquier directiva.",
      "Una barra invertida al final de la línea puede continuar una directiva en la siguiente.",
      "Los argumentos que contienen espacios se escriben entre comillas.",
      "Todos los argumentos de las directivas son siempre insensibles a mayúsculas y minúsculas."
    ],
    "correct": [
      0,
      2,
      3
    ],
    "code": "",
    "check": "",
    "section": "2.2. Ficheiros de configuración de Apache — Regras de sintaxe",
    "reference": "PDF original UD2, pág. 5",
    "sourcePage": 5,
    "conceptGroup": "U2-syntax",
    "optionFeedback": [
      "El nombre de la directiva es insensible a mayúsculas; esto no se extiende a todos sus argumentos.",
      "En la sintaxis de configuración de Apache el comentario debe ocupar su propia línea.",
      "Una barra invertida final continúa la directiva si no hay caracteres ni espacios detrás.",
      "Las comillas mantienen una ruta con espacios como un solo argumento.",
      "Una ruta del sistema de archivos puede distinguir mayúsculas y minúsculas."
    ]
  },
  {
    "id": "DES-R19-U2-014",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "Se quiere configurar una ruta física que contiene espacios y añadir un comentario. Localiza los dos problemas de escritura del ejemplo.",
    "solution": "Contexto: DocumentRoot indica la ruta física donde se encuentra el contenido web. Apache interpreta cada directiva y sus argumentos de acuerdo con las reglas de sintaxis.\n\nProblema 1: /var/www/mi sitio contiene un espacio. Se debe escribir entre comillas para que sea un solo argumento.\n\nProblema 2: el comentario no debe estar al final de la directiva; necesita su propia línea.\n\nConfiguración corregida:\n```Apache\n# contenido principal\nDocumentRoot \"/var/www/mi sitio\"\n```\n\nEl ejemplo corregido configura un directorio con espacios sin partir su nombre en dos argumentos. El comentario solo documenta la configuración; Apache lo ignora.",
    "options": [],
    "correct": [],
    "code": "DocumentRoot /var/www/mi sitio # contenido principal",
    "check": "La ruta con espacios debe ser un argumento entre comillas: `DocumentRoot \"/var/www/mi sitio\"`.\nEl comentario iniciado por `#` debe ir en una línea propia, separada de la directiva.",
    "section": "2.2. Ficheiros de configuración de Apache — Regras de sintaxe",
    "reference": "PDF original UD2, pág. 5",
    "sourcePage": 5,
    "conceptGroup": "U2-syntax-comment",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-015",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "En Ubuntu, Apache almacena su configuración en /etc/apache2. Relaciona cada archivo o directorio con su finalidad.",
    "solution": "Contexto: en Ubuntu, /etc/apache2 contiene los archivos que determinan cómo funciona Apache. Separarlos por finalidad facilita administrar el servidor.\n\nArchivos y directorios\n• apache2.conf: configuración principal; incorpora otras configuraciones mediante Include e IncludeOptional.\n• ports.conf: define los puertos de escucha mediante Listen, por ejemplo 80 o 443.\n• sites-available: archivos de los sitios virtuales que se pueden activar, con sus dominios y directorios web.\n• mods-available: configuración de módulos disponibles, como el soporte HTTPS.\n• conf-available: configuraciones adicionales, como opciones de seguridad o codificación.\n\nDisponible no significa activo: cada directorio available tiene su correspondiente enabled, donde se crean enlaces simbólicos a los archivos habilitados. El archivo principal carga esas configuraciones.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.2. Ficheiros de configuración de Apache — Directorio de configuración",
    "reference": "PDF original UD2, pág. 6",
    "sourcePage": 6,
    "conceptGroup": "U2-configfiles",
    "pairs": [
      {
        "left": "apache2.conf",
        "right": "Configuración principal que incorpora otros ficheros"
      },
      {
        "left": "ports.conf",
        "right": "Configuración de los puertos de escucha"
      },
      {
        "left": "sites-available",
        "right": "Ficheros disponibles de sitios virtuales"
      },
      {
        "left": "mods-available",
        "right": "Configuración disponible de módulos"
      },
      {
        "left": "conf-available",
        "right": "Configuraciones adicionales disponibles"
      }
    ]
  },
  {
    "id": "DES-R19-U2-016",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Explica la diferencia entre los directorios available y enabled de Apache en Ubuntu.",
    "solution": "Apache separa las configuraciones de sitios, módulos y opciones adicionales en tres pares de directorios bajo /etc/apache2.\n\navailable: contiene configuraciones que se pueden habilitar.\n\nenabled: contiene enlaces simbólicos hacia las configuraciones de available que están habilitadas.\n\nSe usa en sites, mods y conf. Crear un fichero en available no implica que Apache lo cargue automáticamente.\n\nEjemplo: a2ensite web1.conf crea el enlace de sites-enabled al archivo de sites-available. Después de validar y recargar Apache, la configuración puede aplicarse al servicio.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**available** contiene configuraciones disponibles; **enabled**, los enlaces de las habilitadas.\nEl esquema se utiliza para sitios, módulos y configuraciones; crear un archivo en available no basta para cargarlo.",
    "section": "2.2. Ficheiros de configuración de Apache — Directorio de configuración",
    "reference": "PDF original UD2, pág. 6",
    "sourcePage": 6,
    "conceptGroup": "U2-configfiles"
  },
  {
    "id": "DES-R19-U2-017",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "Se ha creado este archivo de sitio, pero no existe el enlace correspondiente en sites-enabled. ¿Está habilitado el sitio por el mero hecho de existir el fichero?",
    "solution": "Un VirtualHost define la configuración de un sitio, pero Apache necesita incorporar el archivo que contiene el bloque para utilizarlo.\n\nNo. En la organización de Ubuntu que describen los apuntes, sites-available contiene configuraciones disponibles y sites-enabled contiene los enlaces de las habilitadas.\n\nSe puede habilitar mediante a2ensite web1.conf y, tras validar la configuración, aplicarla al servicio. Se presupone la configuración estándar de inclusiones.\n\na2ensite habilita el sitio; a2dissite lo deshabilita. Ninguno elimina necesariamente el archivo original de sites-available ni sustituye la validación y recarga del servicio.",
    "options": [],
    "correct": [],
    "code": "/etc/apache2/sites-available/web1.conf",
    "check": "**No está habilitado** por existir en sites-available en la organización estándar descrita.\n`a2ensite web1.conf` crea el enlace correspondiente; después se valida y aplica la configuración al servicio.",
    "section": "2.2. Ficheiros de configuración de Apache — Directorio de configuración",
    "reference": "PDF original UD2, pág. 6",
    "sourcePage": 6,
    "conceptGroup": "U2-site-enable",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-018",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "En una instalación estándar de Apache en Ubuntu, ¿qué fichero contiene la configuración del sitio virtual HTTP predeterminado?",
    "solution": "Respuesta correcta: /etc/apache2/sites-available/000-default.conf, en la instalación descrita.\n\nUn sitio virtual contiene configuración propia: nombre, raíz de documentos y registros, entre otros parámetros.\n\n000-default.conf contiene la configuración del sitio virtual por defecto. /var/www/html es su directorio raíz habitual, no el fichero de configuración. ports.conf controla escuchas y mpm_prefork.conf configura el módulo de procesamiento.\n\nRecuerda: apache2.conf es la configuración general, ports.conf regula los puertos de escucha y /var/www/html contiene los documentos web. No son el archivo de configuración del sitio HTTP por defecto.",
    "options": [
      "/var/www/html/index.html",
      "/etc/apache2/sites-available/000-default.conf",
      "/etc/apache2/ports.conf",
      "/etc/apache2/mods-enabled/mpm_prefork.conf"
    ],
    "correct": [
      1
    ],
    "code": "",
    "check": "",
    "section": "2.2. Ficheiros de configuración de Apache — Directorio de configuración",
    "reference": "PDF original UD2, pág. 6",
    "sourcePage": 6,
    "conceptGroup": "U2-configfiles",
    "optionFeedback": [
      "index.html es contenido publicado, no el archivo que configura el sitio.",
      "000-default.conf contiene el sitio HTTP predeterminado de esta instalación.",
      "ports.conf controla las escuchas, no la configuración completa del sitio.",
      "Ese archivo configura el MPM Prefork, no el VirtualHost HTTP predeterminado."
    ]
  },
  {
    "id": "DES-R19-U2-019",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "En Ubuntu, se pueden habilitar o deshabilitar distintas partes de la configuración de Apache. Relaciona cada pareja de comandos con el tipo de elemento que gestiona.",
    "solution": "Contexto: Apache organiza los sitios, módulos y configuraciones adicionales en parejas de directorios available (disponibles) y enabled (habilitados). Los comandos a2en y a2dis gestionan sus enlaces simbólicos.\n\nComandos para habilitar o deshabilitar\n• a2ensite / a2dissite: sitios virtuales, por ejemplo a2ensite web1.conf.\n• a2enmod / a2dismod: módulos, por ejemplo a2enmod ssl para añadir soporte HTTPS.\n• a2enconf / a2disconf: configuraciones adicionales del servidor.\n\nEn significa habilitar y dis deshabilitar. El sufijo site, mod o conf indica qué elemento se modifica. Después se comprueba la sintaxis y se recarga o reinicia Apache. No son comandos para encender o apagar el servicio.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.2. Ficheiros de configuración de Apache — envvars e habilitación",
    "reference": "PDF original UD2, pág. 7",
    "sourcePage": 7,
    "conceptGroup": "U2-enable",
    "pairs": [
      {
        "left": "a2ensite / a2dissite",
        "right": "Sitios virtuales"
      },
      {
        "left": "a2enmod / a2dismod",
        "right": "Módulos"
      },
      {
        "left": "a2enconf / a2disconf",
        "right": "Configuraciones adicionales"
      }
    ]
  },
  {
    "id": "DES-R19-U2-020",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué tipo de información contiene envvars y cómo se diferencia de ports.conf?",
    "solution": "Apache necesita tanto directivas de configuración como valores del entorno en el que se ejecuta.\n\nenvvars: contiene variables de entorno usadas por los scripts de Apache, como el usuario, grupo y directorio de registros.\n\nports.conf: contiene directivas Listen que determinan las escuchas del servidor.\n\nEl primero establece parámetros del entorno; el segundo, dónde escucha Apache.\n\nEjemplo: APACHE_LOG_DIR puede utilizarse para indicar la ubicación de los registros; Listen 80 establece el puerto de escucha. Son responsabilidades distintas.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**envvars** contiene variables de entorno utilizadas por los scripts de Apache.\n**ports.conf** contiene directivas de escucha como `Listen 80`; no son las mismas responsabilidades.",
    "section": "2.2. Ficheiros de configuración de Apache — envvars e habilitación",
    "reference": "PDF original UD2, pág. 7",
    "sourcePage": 7,
    "conceptGroup": "U2-enable"
  },
  {
    "id": "DES-R19-U2-021",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué es un VirtualHost y cómo puede Apache alojar varios dominios en una sola dirección IP?",
    "solution": "Un VirtualHost permite configurar varios sitios web dentro de una misma instancia de Apache, cada uno con su propia configuración y directorio raíz.\n\nEn sitios virtuales basados en nombre, Apache utiliza el nombre solicitado por el cliente para seleccionar el sitio entre los que corresponden a la IP y puerto.\n\nEjemplo: dos bloques VirtualHost pueden compartir *:80 y utilizar ServerName www.tenda.com o www.blog.com, con DocumentRoot diferentes. El navegador solicita el nombre del sitio; Apache elige su configuración. DNS debe resolver esos nombres por separado.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "Un **VirtualHost** define la configuración de un sitio en una instancia de Apache.\nLos sitios basados en nombre pueden compartir IP y puerto: se seleccionan por el nombre solicitado por el cliente.\nCada sitio puede tener su propio DocumentRoot; los nombres necesitan resolución DNS u otro mecanismo independiente.",
    "section": "2.3. Sitios virtuais",
    "reference": "PDF original UD2, pág. 7",
    "sourcePage": 7,
    "conceptGroup": "U2-vhost"
  },
  {
    "id": "DES-R19-U2-022",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "www.tenda.com y www.blog.com resuelven a la misma IP y se sirven desde directorios distintos. ¿Qué mecanismo permite a Apache distinguir los dos sitios?",
    "solution": "Respuesta correcta: sitios virtuales basados en el nombre solicitado (VirtualHosts).\n\nUn VirtualHost es un bloque de configuración que permite alojar varios sitios en un mismo servidor Apache, aunque compartan dirección IP y puerto. Cada uno puede tener su propio nombre, directorio web y registros.\n\nCómo funciona: Apache utiliza el nombre solicitado por el cliente para seleccionar el VirtualHost. Por ejemplo, ServerName www.tenda.com con DocumentRoot /var/www/tenda y ServerName www.blog.com con DocumentRoot /var/www/blog.\n\nPor qué no las demás\n• DirectoryIndex elige el archivo inicial de un directorio, no el sitio según su dominio.\n• Alias relaciona una ruta URL con una ruta física; no distingue automáticamente dominios.\n• Un certificado permite autenticar el servidor en HTTPS; no sustituye la configuración de los sitios virtuales.",
    "options": [
      "Un fichero de certificados que selecciona por sí solo el DocumentRoot.",
      "Un único Alias que convierte automáticamente cada dominio en un directorio.",
      "Dos valores distintos de DirectoryIndex en un único sitio sin distinguir nombres.",
      "Sitios virtuales basados en el nombre solicitado."
    ],
    "correct": [
      3
    ],
    "code": "",
    "check": "",
    "section": "2.3. Sitios virtuais",
    "reference": "PDF original UD2, pág. 7",
    "sourcePage": 7,
    "conceptGroup": "U2-vhost",
    "optionFeedback": [
      "El certificado identifica el servidor en HTTPS, pero no sustituye la selección y configuración del sitio.",
      "Alias relaciona una URL con una ruta física; no selecciona automáticamente por dominio.",
      "DirectoryIndex selecciona el archivo inicial dentro del sitio que ya se ha elegido.",
      "Los VirtualHosts basados en nombre distinguen los dominios aunque compartan IP."
    ]
  },
  {
    "id": "DES-R19-U2-023",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Analiza las directivas. ¿En qué puertos escucha Apache y qué responsabilidad tiene ServerName? ¿Se crea automáticamente un registro DNS?",
    "solution": "Listen y ServerName son directivas de identificación y escucha, pero no realizan la misma función.\n\nListen 80 y Listen 8080: configuran escuchas en ambos puertos, en todas las interfaces si se pueden abrir.\n\nServerName: indica el nombre con el que se identifica el servidor.\n\nNo crea registros DNS. Ese nombre debe resolverse mediante DNS u otro mecanismo; tampoco abre por sí solo los puertos del firewall.\n\nDNS (Domain Name System) permite resolver nombres a direcciones IP. Configurar ServerName no crea ese registro ni garantiza que el cliente pueda resolverlo.",
    "options": [],
    "correct": [],
    "code": "ServerName servidorweb.daw.lan\nListen 80\nListen 8080",
    "check": "`Listen 80` y `Listen 8080` configuran escuchas en **ambos puertos** si pueden abrirse.\n`ServerName` configura el nombre de identificación, no el puerto de escucha.\nNo crea registros DNS ni abre automáticamente el firewall.",
    "section": "2.4. Directivas de configuración básicas — Identificación e escoita",
    "reference": "PDF original UD2, pág. 8",
    "sourcePage": 8,
    "conceptGroup": "U2-listen"
  },
  {
    "id": "DES-R19-U2-024",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "En ports.conf, Apache tiene únicamente la directiva Listen 8080, sin una dirección IP explícita. ¿Qué efecto tiene sobre las conexiones al servidor?",
    "solution": "Respuesta correcta: Apache escucha en el puerto 8080 en todas las interfaces disponibles.\n\nListen es una directiva que indica las direcciones IP y puertos en los que Apache acepta conexiones. Si solo se especifica un puerto, como Listen 8080, Apache intenta escuchar en ese puerto en todas las interfaces de red.\n\nEjemplo: en Ubuntu, estas directivas suelen estar en /etc/apache2/ports.conf. Para visitar localmente un servicio que escucha en 8080 se puede utilizar http://localhost:8080, si no hay otros impedimentos.\n\nPor qué no las demás\n• Una redirección se configura con Redirect; Listen no traslada las peticiones del puerto 80.\n• Un sitio virtual se define mediante VirtualHost y ServerName; 8080 es un puerto, no un nombre.\n• El firewall controla las conexiones permitidas por la red; Listen no modifica sus reglas.",
    "options": [
      "Redirige las peticiones del puerto 80 al 8080.",
      "Crea un sitio virtual de nombre 8080.",
      "Escucha en el puerto 8080 en todas las interfaces disponibles.",
      "Permite automáticamente el tráfico 8080 en el firewall."
    ],
    "correct": [
      2
    ],
    "code": "",
    "check": "",
    "section": "2.4. Directivas de configuración básicas — Identificación e escoita",
    "reference": "PDF original UD2, pág. 8",
    "sourcePage": 8,
    "conceptGroup": "U2-listen",
    "optionFeedback": [
      "Escuchar no equivale a redirigir: se necesita una regla de redirección.",
      "8080 es un puerto; Listen no crea un nombre de sitio.",
      "Sin IP explícita se intenta escuchar en ese puerto en todas las interfaces.",
      "Abrir el puerto de escucha no modifica las reglas del firewall."
    ]
  },
  {
    "id": "DES-R19-U2-025",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Con esta configuración, ¿qué ruta física corresponde a /exemplo.html y desde dónde se resuelve el Include relativo?",
    "solution": "Contexto: Apache diferencia las rutas de configuración de las rutas en las que busca los recursos de una página web.\n\nDocumentRoot: /var/www/html. Por tanto, /exemplo.html se asocia a /var/www/html/exemplo.html si no existen reglas especiales.\n\nServerRoot: /etc/apache2. Include ports.conf incorpora /etc/apache2/ports.conf porque la ruta relativa se resuelve desde ServerRoot.\n\nNo deben confundirse la raíz de configuración y la raíz del contenido web.\n\nInclude permite dividir la configuración en varios archivos. En cambio, la URL /exemplo.html no se busca dentro de /etc/apache2, sino bajo DocumentRoot salvo que otra regla cambie la correspondencia.",
    "options": [],
    "correct": [],
    "code": "ServerRoot \"/etc/apache2\"\nInclude ports.conf\nDocumentRoot \"/var/www/html\"",
    "check": "La URL `/exemplo.html` corresponde a `/var/www/html/exemplo.html` según DocumentRoot, sin otras reglas.\n`Include ports.conf` se resuelve como `/etc/apache2/ports.conf` desde ServerRoot.",
    "section": "2.4. Directivas de configuración básicas — Localización dos ficheiros",
    "reference": "PDF original UD2, pág. 8",
    "sourcePage": 8,
    "conceptGroup": "U2-roots"
  },
  {
    "id": "DES-R19-U2-026",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Diferencia ServerRoot y DocumentRoot en Apache. Indica un ejemplo de ruta para cada una en Ubuntu.",
    "solution": "ServerRoot: directorio base de configuración del servidor, por ejemplo /etc/apache2.\n\nDocumentRoot: directorio físico desde el que se sirven los documentos web, por ejemplo /var/www/html.\n\nCambiar DocumentRoot cambia la raíz del contenido, no la base de configuración de Apache.\n\nEjemplo: Include ports.conf utiliza la base de configuración; una petición a /index.html utiliza la raíz de documentos. Así se evita confundir los archivos de configuración con los que se publican a los visitantes.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**ServerRoot** es la base de configuración: por ejemplo, `/etc/apache2`.\n**DocumentRoot** es la raíz física del contenido publicado: por ejemplo, `/var/www/html`.",
    "section": "2.4. Directivas de configuración básicas — Localización dos ficheiros",
    "reference": "PDF original UD2, pág. 8",
    "sourcePage": 8,
    "conceptGroup": "U2-roots",
    "comparison": {
      "headers": [
        "Directiva",
        "Responsabilidad",
        "Ejemplo"
      ],
      "rows": [
        [
          "ServerRoot",
          "Base de configuración del servidor.",
          "/etc/apache2"
        ],
        [
          "DocumentRoot",
          "Raíz del contenido publicado.",
          "/var/www/html"
        ]
      ]
    }
  },
  {
    "id": "DES-R19-U2-027",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "En un directorio existen inicio.php e index.html, pero no portada.html. ¿Qué archivo entrega Apache cuando se solicita la URL del directorio sin indicar un archivo?",
    "solution": "DirectoryIndex establece una lista ordenada de archivos de inicio que Apache prueba cuando el cliente solicita un directorio sin indicar un archivo.\n\nEntrega inicio.php, siempre que sea accesible y no intervenga otra regla.\n\nApache busca los nombres en el orden indicado: portada.html no existe, inicio.php sí y por ello no necesita probar index.html.\n\nEl orden de DirectoryIndex, no el alfabético, determina la prioridad.\n\nSi todos los nombres faltaran, el resultado dependería de otras directivas, como Options Indexes y Require. No es el orden alfabético de los archivos lo que determina cuál se entrega.",
    "options": [],
    "correct": [],
    "code": "DirectoryIndex portada.html inicio.php index.html",
    "check": "Se selecciona **inicio.php**, el primer nombre existente y accesible de la lista.\nApache prueba `portada.html`, `inicio.php` e `index.html` en ese orden, no por orden alfabético.",
    "section": "2.4. Directivas de configuración básicas — DirectoryIndex",
    "reference": "PDF original UD2, pág. 8",
    "sourcePage": 8,
    "conceptGroup": "U2-index",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-028",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "En el directorio existen index.html e index.php. ¿Qué recurso se selecciona al solicitar /? ¿Qué cambiaría si se intercambiase el orden de los dos nombres?",
    "solution": "DirectoryIndex permite establecer prioridades entre posibles documentos de inicio.\n\nSe selecciona index.php, suponiendo que ambos archivos son accesibles.\n\nSi se configura DirectoryIndex index.html index.php, se seleccionará index.html.\n\nDirectoryIndex determina el orden en que Apache prueba los recursos de inicio; no controla el acceso directo a los demás archivos.\n\nEjemplo: /index.html podría solicitarse directamente aunque Apache prefiera index.php al recibir una petición a /, si los permisos lo permiten.",
    "options": [],
    "correct": [],
    "code": "DirectoryIndex index.php index.html",
    "check": "Con el orden mostrado se selecciona **index.php**.\nAl invertir la lista se selecciona **index.html**; DirectoryIndex define prioridad, no prohíbe pedir el otro archivo directamente.",
    "section": "2.4. Directivas de configuración básicas — DirectoryIndex",
    "reference": "PDF original UD2, pág. 8",
    "sourcePage": 8,
    "conceptGroup": "U2-index",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-029",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "¿Qué diferencia existe entre las dos directivas del ejemplo? ¿Qué recibe el cliente al pedir un recurso que no existe?",
    "solution": "Un código HTTP comunica el resultado de una petición. Apache puede registrar el problema internamente y mostrar al cliente una página personalizada.\n\nErrorLog: establece el archivo donde Apache escribe los errores.\n\nErrorDocument 404: define el contenido personalizado que se entrega al producirse un 404.\n\nResultado: el cliente recibe /erros/error404.html si está disponible, conservándose el estado 404 al tratarse de una ruta local. La directiva no convierte en existente el recurso que faltaba.\n\nErrorLog sirve para investigar incidencias; ErrorDocument sirve para controlar qué contenido recibe el visitante. Son funciones complementarias.",
    "options": [],
    "correct": [],
    "code": "ErrorLog \"/var/log/apache2/error.log\"\nErrorDocument 404 /erros/error404.html",
    "check": "**ErrorLog** indica el archivo de registro interno de errores.\n**ErrorDocument** personaliza lo que recibe el cliente para ese estado.\nLa ruta local de error conserva el **404** si puede servirse; no hace existir el recurso original.",
    "section": "2.4. Directivas de configuración básicas — Rexistro e tratamento de erros",
    "reference": "PDF original UD2, pág. 9",
    "sourcePage": 9,
    "conceptGroup": "U2-error",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-030",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Se quiere mostrar un mensaje personalizado cuando se deniega el acceso a un recurso, sin cambiar quién tiene permiso para acceder. ¿Qué directiva corresponde?",
    "solution": "Respuesta correcta: ErrorDocument 403 \"Acceso non permitido\".\n\nErrorDocument indica qué contenido devuelve Apache cuando se produce un error HTTP concreto. El código 403 Forbidden indica que el acceso está denegado. La directiva personaliza el mensaje, pero no cambia la autorización.\n\nPor qué no las demás\n• ErrorLog indica el archivo donde se registran errores, no el mensaje que ve el visitante.\n• Require all granted permite el acceso a todos los clientes; cambiaría la autorización.\n• Redirect indica al navegador que solicite otra URL; no configura un documento para un error 403.\n\nOtro ejemplo del temario: ErrorDocument 404 /erros/error404.html muestra una página personalizada cuando no se encuentra el recurso.",
    "options": [
      "ErrorLog \"Acceso non permitido\"",
      "Require all granted",
      "Redirect /privado /erros/403",
      "ErrorDocument 403 \"Acceso non permitido\""
    ],
    "correct": [
      3
    ],
    "code": "",
    "check": "",
    "section": "2.4. Directivas de configuración básicas — Rexistro e tratamento de erros",
    "reference": "PDF original UD2, pág. 9",
    "sourcePage": 9,
    "conceptGroup": "U2-error",
    "optionFeedback": [
      "ErrorLog configura el registro interno; no el mensaje que muestra un error al visitante.",
      "Require all granted cambiaría quién tiene acceso.",
      "Redirect provoca otra petición; no define el contenido del estado 403.",
      "ErrorDocument personaliza la respuesta 403 manteniendo la decisión de autorización."
    ]
  },
  {
    "id": "DES-R19-U2-031",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "Suponiendo que los permisos permiten el acceso, ¿qué archivo físico se solicita al abrir /ciclos/daw/guia.pdf? ¿El navegador necesita cambiar de URL?",
    "solution": "DocumentRoot es la raíz física del contenido web; Alias permite asociar una ruta URL con otro directorio del sistema de archivos.\n\nLa petición se asocia a /home/usuario/daw/guia.pdf.\n\nAlias cambia la correspondencia entre la URL y el sistema de archivos, permitiendo servir contenido fuera de DocumentRoot.\n\nNo necesita redirigir al navegador a una nueva URL.\n\nAlias no concede permisos automáticamente. Puede ser necesario un bloque Directory que autorice el acceso a la nueva ubicación.",
    "options": [],
    "correct": [],
    "code": "DocumentRoot /var/www/html\nAlias /ciclos/daw /home/usuario/daw",
    "check": "La ruta física es `/home/usuario/daw/guia.pdf`.\n**Alias** cambia la correspondencia interna y conserva la URL solicitada; no concede permisos por sí solo.",
    "section": "2.4. Directivas de configuración básicas — Alias e Redirect",
    "reference": "PDF original UD2, pág. 9",
    "sourcePage": 9,
    "conceptGroup": "U2-alias",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-032",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "¿Qué sucede cuando un cliente solicita /antigo con esta configuración? Distingue el efecto de Redirect del de Alias.",
    "solution": "Contexto: Redirect y Alias relacionan rutas, pero una operación se realiza mediante una nueva petición del cliente y la otra dentro del servidor.\n\nRedirect: Apache envía una respuesta de redirección hacia https://servidor/novo. El navegador solicita la nueva URL.\n\nAlias: asocia una ruta URL a una ubicación física del servidor sin obligar al cliente a solicitar una URL diferente.\n\nEjemplo: Redirect es útil para enviar al visitante desde una página antigua a una nueva. Alias permite publicar un PDF alojado fuera de la raíz web manteniendo la URL solicitada.",
    "options": [],
    "correct": [],
    "code": "Redirect /antigo https://servidor/novo",
    "check": "**Redirect** envía al navegador a `https://servidor/novo`, que requiere una nueva petición.\n**Alias** asocia una URL a una ubicación física sin exigir una nueva URL al cliente.",
    "section": "2.4. Directivas de configuración básicas — Alias e Redirect",
    "reference": "PDF original UD2, pág. 9",
    "sourcePage": 9,
    "conceptGroup": "U2-redirect",
    "codeTask": "interpret",
    "comparison": {
      "headers": [
        "Directiva",
        "Efecto",
        "URL del navegador"
      ],
      "rows": [
        [
          "Alias",
          "Asocia una ruta URL a un archivo o directorio físico.",
          "Puede conservarse."
        ],
        [
          "Redirect",
          "Indica al cliente que solicite otro destino.",
          "Cambia al destino al seguir la redirección."
        ]
      ]
    }
  },
  {
    "id": "DES-R19-U2-033",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Un administrador quiere publicar documentos que están fuera del DocumentRoot manteniendo una ruta URL del mismo sitio. ¿Qué directiva debe elegir y por qué no le sirve Redirect para ese objetivo?",
    "solution": "Una URL es la dirección que solicita el navegador; una ruta física indica dónde se encuentra un recurso en el sistema de archivos del servidor.\n\nDebe utilizar Alias para asociar una ruta URL a la ubicación física de los documentos, y configurar los permisos correspondientes.\n\nRedirect comunica al navegador que debe solicitar otro destino; no establece por sí mismo una correspondencia entre una URL y un directorio físico.\n\nEjemplo: Alias /ciclos/daw /home/usuario/daw permite asociar esas rutas. El permiso de acceso se configura por separado, por ejemplo con Directory y Require.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "Debe utilizar **Alias** y configurar la autorización correspondiente.\nRedirect hace solicitar otro destino al navegador; no establece por sí mismo el mapa URL–directorio físico.",
    "section": "2.4. Directivas de configuración básicas — Alias e Redirect",
    "reference": "PDF original UD2, pág. 9",
    "sourcePage": 9,
    "conceptGroup": "U2-alias"
  },
  {
    "id": "DES-R19-U2-034",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "¿Qué dos funcionalidades modifica esta directiva? Explica la diferencia entre los signos + y -.",
    "solution": "Options regula funcionalidades de un directorio de Apache. Indexes genera un listado de archivos y FollowSymLinks permite seguir enlaces simbólicos.\n\n+Indexes: habilita el listado automático cuando no existe un fichero de índice.\n\n-FollowSymLinks: deshabilita el seguimiento de enlaces simbólicos.\n\nLos signos + y - modifican las opciones heredadas en lugar de reemplazar todo el conjunto. El listado sigue dependiendo del módulo y de los permisos.\n\nUn enlace simbólico es una referencia del sistema de archivos a otra ruta. Desactivar su seguimiento no equivale a deshabilitar todos los accesos del directorio.",
    "options": [],
    "correct": [],
    "code": "Options +Indexes -FollowSymLinks",
    "check": "`+Indexes` permite el listado automático cuando no hay índice y se cumplen las demás condiciones.\n`-FollowSymLinks` desactiva el seguimiento de enlaces simbólicos.\nLos signos `+` y `-` modifican las opciones heredadas en lugar de sustituir todo el conjunto.",
    "section": "2.4. Directivas de configuración básicas — Options",
    "reference": "PDF original UD2, pág. 9",
    "sourcePage": 9,
    "conceptGroup": "U2-options",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-035",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Con permisos de acceso suficientes, desactivar Indexes impide el listado automático, pero puede permitir abrir un archivo por su URL directa. ¿Verdadero o falso?",
    "solution": "Respuesta correcta: verdadero.\n\n**Options -Indexes** impide generar el listado automático cuando no se encuentra un documento de inicio. No cambia por sí solo la autorización de los archivos.\n\nEjemplo: `/ciclos/` puede devolver 403 sin índice, mientras `/ciclos/guia.pdf` sigue siendo accesible si el archivo existe y los permisos lo permiten.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": [
      0
    ],
    "code": "",
    "check": "",
    "section": "2.4. Directivas de configuración básicas — Options",
    "reference": "PDF original UD2, pág. 9",
    "sourcePage": 9,
    "conceptGroup": "U2-options",
    "format": "true-false",
    "optionFeedback": [
      "La opción controla el listado; un archivo puede seguir siendo accesible por su URL si está autorizado.",
      "Desactivar Indexes no es una regla general de denegación de acceso a archivos."
    ],
    "revision": 2,
    "previousVersion": {
      "revision": 1,
      "prompt": "Desactivar Indexes impide siempre acceder a los archivos individuales de un directorio.",
      "solution": "Respuesta correcta: falso.\n\nIndexes es una opción de Apache relacionada con la generación automática de un listado de directorio, no con la autorización de los archivos.\n\nOptions -Indexes solo impide el listado automático del directorio cuando no se encuentra un fichero de índice. Si se conoce la URL de un archivo y los permisos lo permiten, puede accederse directamente a él.\n\nEjemplo: /ciclos/ puede devolver 403 por no tener índice, mientras /ciclos/guia.pdf sigue siendo accesible. Para denegar el acceso hay que configurar una regla de autorización como Require all denied.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correct": [
        1
      ]
    }
  },
  {
    "id": "DES-R19-U2-036",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "Para aplicar una regla de acceso a recursos concretos de Apache, podemos utilizar distintos bloques. Relaciona cada bloque con el criterio de selección que utiliza.",
    "solution": "Contexto: Apache agrupa directivas en bloques para que una regla se aplique únicamente a los recursos seleccionados. Lo importante es distinguir el criterio de selección de la acción que se ejecuta.\n\nRelaciones correctas\n• Directory: ruta física absoluta, por ejemplo /var/www/html/privado; afecta al directorio y sus descendientes.\n• Files: nombre de fichero dentro del ámbito del bloque, por ejemplo privado.html, aunque esté en distintos directorios.\n• Location: ruta de la URL solicitada, por ejemplo /privado; no depende de la ubicación física.\n\nEjemplo: Require all denied dentro de cualquiera de estos bloques deniega el acceso a los recursos seleccionados. La diferencia no es el permiso, sino qué se selecciona. DirectoryMatch y FilesMatch permiten seleccionar mediante expresiones regulares.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.5. Directivas de bloque — Directory, Files e Location",
    "reference": "PDF original UD2, págs. 10–12",
    "sourcePage": 10,
    "conceptGroup": "U2-blocks",
    "pairs": [
      {
        "left": "Directory",
        "right": "Ruta física absoluta de un directorio"
      },
      {
        "left": "Files",
        "right": "Nombre de archivo dentro del ámbito del bloque"
      },
      {
        "left": "Location",
        "right": "Ruta URL solicitada"
      }
    ]
  },
  {
    "id": "DES-R19-U2-037",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Explica las diferencias entre Directory, Files y Location indicando qué selecciona cada bloque y cómo utilizarías cada uno para restringir el acceso.",
    "solution": "Las directivas de bloque delimitan el ámbito de las instrucciones que contienen, de modo que no se aplican indiscriminadamente a todos los recursos.\n\nDirectory: selecciona una ruta física absoluta, sus subdirectorios y sus archivos. Ejemplo: /var/www/html/privado.\n\nFiles: selecciona archivos cuyo nombre coincide dentro del ámbito correspondiente. Ejemplo: privado.html.\n\nLocation: selecciona una ruta URL, como /privado, con independencia de su ubicación física.\n\nPara restringir el acceso, en cualquiera de los bloques puede utilizarse Require all denied. La diferencia está en qué recurso selecciona cada bloque, no en la acción de denegación.\n\nEjemplo: para proteger todos los archivos de una carpeta se selecciona Directory; para prohibir todos los llamados privado.html dentro de un ámbito se usa Files; para proteger una ruta de una aplicación se usa Location.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**Directory** selecciona una ruta física y sus descendientes.\n**Files** selecciona nombres de archivo dentro del ámbito correspondiente.\n**Location** selecciona una ruta URL; `Require all denied` deniega los recursos seleccionados por cada bloque.",
    "section": "2.5. Directivas de bloque — Directory, Files e Location",
    "reference": "PDF original UD2, págs. 10-12",
    "sourcePage": 10,
    "conceptGroup": "U2-blocks",
    "comparison": {
      "headers": [
        "Bloque",
        "Qué selecciona",
        "Ejemplo"
      ],
      "rows": [
        [
          "Directory",
          "Ruta física y descendientes.",
          "/var/www/html/privado"
        ],
        [
          "Files",
          "Nombre de archivo en su ámbito.",
          "privado.html"
        ],
        [
          "Location",
          "Ruta URL.",
          "/privado"
        ]
      ]
    }
  },
  {
    "id": "DES-R19-U2-038",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Un usuario solicita /ciclos/ y después /ciclos/daw/guia.pdf. No hay fichero de índice en /ciclos/ y guia.pdf existe. El DocumentRoot es /var/www/html, no hay otras reglas que modifiquen el acceso y los permisos del sistema de archivos son suficientes. ¿Qué respuesta obtiene en cada caso?",
    "solution": "La configuración combina dos decisiones: Options controla si se genera el listado de un directorio y Require decide si se autoriza el acceso.\n\nPetición /ciclos/: no se genera el listado automático porque Options -Indexes lo deshabilita. Al no existir índice, Apache devuelve normalmente 403 Forbidden.\n\nPetición /ciclos/daw/guia.pdf: puede entregar el archivo existente porque Require all granted permite el acceso y los permisos son suficientes.\n\nIdea clave: desactivar el listado no equivale a prohibir el acceso directo a archivos.\n\nSi existiera un index.html seleccionado por DirectoryIndex, Apache podría entregarlo en lugar de generar un listado. El 403 de la primera petición no significa que el archivo PDF esté prohibido.",
    "options": [],
    "correct": [],
    "code": "<Directory /var/www/html/ciclos>\n    Options -Indexes\n    Require all granted\n</Directory>",
    "check": "`/ciclos/` no tiene índice y tiene el listado desactivado: devuelve normalmente **403**.\nEl archivo `/ciclos/daw/guia.pdf` puede entregarse: existe y el acceso está autorizado.\n**Desactivar listado y denegar archivos son decisiones distintas.**",
    "section": "2.5. Directivas de bloque — Directory, Files e Location",
    "reference": "PDF original UD2, págs. 10–12",
    "sourcePage": 10,
    "conceptGroup": "U2-directory-noindex"
  },
  {
    "id": "DES-R19-U2-039",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "¿Qué directorios selecciona el siguiente patrón? Distingue /var/www/html/ciclos, /var/www/html/cursos y /var/www/html/imagenes.",
    "solution": "DirectoryMatch selecciona directorios mediante una expresión regular que se aplica a la ruta física. El carácter ^ marca el comienzo de la cadena y | permite alternativas.\n\nCoinciden\n• /var/www/html/ciclos\n• /var/www/html/cursos\n\nNo coincide: /var/www/html/imagenes.\n\nEl patrón selecciona las rutas que empiezan por ciclos o cursos bajo /var/www/html, incluidos sus descendientes. Deshabilita el listado en esas rutas.\n\nMatiz técnico: la expresión no exige un separador al final, por lo que también puede coincidir con nombres que comiencen por esos textos.\n\nEl grupo (ciclos|cursos) permite escoger dos comienzos de ruta en un solo bloque. Options -Indexes desactiva el listado de los directorios seleccionados, no el acceso a todos sus archivos.",
    "options": [],
    "correct": [],
    "code": "<DirectoryMatch \"^/var/www/html/(ciclos|cursos)\">\n    Options -Indexes\n</DirectoryMatch>",
    "check": "Coinciden las rutas de **ciclos y cursos**, no la de imagenes.\n`^` fija el comienzo y `|` ofrece alternativas; `-Indexes` desactiva su listado.\nSin un límite tras los nombres, también pueden coincidir rutas que empiecen por esos textos.",
    "section": "2.5. Directivas de bloque — Directory, Files e Location",
    "reference": "PDF original UD2, págs. 10–12",
    "sourcePage": 10,
    "conceptGroup": "U2-dirmatch",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-040",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "Este bloque está en la configuración global. Existen /privado.html, /ciclos/privado.html y /ciclos/daw/privado.html bajo el DocumentRoot. ¿A cuáles afecta la regla y por qué?",
    "solution": "Files es una directiva de bloque que selecciona archivos por su nombre, dentro del ámbito de configuración en que aparece.\n\nAfecta a los tres archivos porque Files selecciona por nombre, independientemente del directorio dentro del ámbito de configuración.\n\nRequire all denied deniega el acceso.\n\nNo afecta por el mero nombre a otros archivos, como /imagenes/logo.png.\n\nSi la regla estuviera dentro de Directory, quedaría limitada a la ruta física seleccionada. En configuración global puede alcanzar los tres archivos del ejemplo.",
    "options": [],
    "correct": [],
    "code": "<Files \"privado.html\">\n    Require all denied\n</Files>",
    "check": "La regla afecta a **los tres archivos privado.html** del enunciado.\nFiles selecciona el nombre dentro de su ámbito global y `Require all denied` deniega su acceso.",
    "section": "2.5. Directivas de bloque — Files e FilesMatch",
    "reference": "PDF original UD2, pág. 11",
    "sourcePage": 11,
    "conceptGroup": "U2-files",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-041",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "¿Cuáles de estos nombres quedan seleccionados por el patrón: config.bak, web.old, copia.bak.txt e index.html? Explica la función del símbolo $.",
    "solution": "FilesMatch permite utilizar expresiones regulares para seleccionar nombres de archivo. Es útil para aplicar una regla a varias extensiones sin enumerar todos los ficheros.\n\nCoinciden: config.bak y web.old.\n\nNo coinciden: copia.bak.txt e index.html.\n\nEl patrón \\. representa un punto literal y $ exige que la extensión esté al final del nombre. Require all denied deniega el acceso a los archivos seleccionados.\n\nEjemplo: el signo $ evita confundir un archivo terminado en .bak con copia.bak.txt. Para bloquear la descarga se utiliza Require all denied dentro del bloque.",
    "options": [],
    "correct": [],
    "code": "<FilesMatch \"\\.(bak|old)$\">\n    Require all denied\n</FilesMatch>",
    "check": "Coinciden **config.bak y web.old**, no copia.bak.txt ni index.html.\n`\\.` representa un punto literal, `|` ofrece alternativas y `$` exige que la extensión esté al final; los seleccionados quedan denegados.",
    "section": "2.5. Directivas de bloque — Files e FilesMatch",
    "reference": "PDF original UD2, pág. 11",
    "sourcePage": 11,
    "conceptGroup": "U2-filesmatch",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-042",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "El administrador coloca el siguiente bloque dentro de Directory. ¿Se deniega también /var/www/html/publico/privado.html?",
    "solution": "Los bloques pueden anidarse: el bloque exterior restringe el ámbito y el interior selecciona recursos dentro de él.\n\nNo por este bloque.\n\nFiles está limitado por el Directory exterior, de modo que afecta a los archivos llamados privado.html situados en ciclos y sus descendientes.\n\nEl archivo de publico queda fuera de ese ámbito.\n\nPuede haber otras reglas que lo afecten, pero no esta.\n\nAsí se distingue un Files global, que puede afectar a todos los archivos del mismo nombre, de un Files limitado a una carpeta concreta mediante Directory.",
    "options": [],
    "correct": [],
    "code": "<Directory /var/www/html/ciclos>\n    <Files \"privado.html\">\n        Require all denied\n    </Files>\n</Directory>",
    "check": "**No por este bloque:** publico está fuera de `/var/www/html/ciclos`.\nEl Directory exterior limita el Files a ciclos y sus descendientes; otras reglas podrían actuar por separado.",
    "section": "2.5. Directivas de bloque — Files e FilesMatch",
    "reference": "PDF original UD2, pág. 11",
    "sourcePage": 11,
    "conceptGroup": "U2-files-scope",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-043",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "Con el siguiente bloque y sin otras reglas que lo anulen, ¿puede un cliente abrir /privado1/documentos.html? ¿Cambiaría la decisión si Alias asignase esa URL a un archivo fuera del DocumentRoot?",
    "solution": "Respuesta: no puede acceder; el cambio de ruta física mediante Alias no altera por sí solo esa denegación.\n\nLocation selecciona la ruta de la URL, por lo que /privado1/documentos.html queda dentro del ámbito.\n\nRequire all denied deniega el acceso aunque el recurso físico se encuentre en otra ubicación gracias a Alias.\n\nDirectory, por el contrario, selecciona rutas físicas.\n\nLocation selecciona la ruta de la URL; Directory selecciona rutas físicas. Alias permite cambiar la ruta física asociada a una URL, pero no elimina una regla Location que se aplica a esa misma URL.",
    "options": [],
    "correct": [],
    "code": "<Location /privado1>\n    Require all denied\n</Location>",
    "check": "**Se deniega** `/privado1/documentos.html` por `Require all denied`.\nLocation selecciona la URL; cambiar su ubicación física mediante Alias no elimina esta regla.",
    "section": "2.5. Directivas de bloque — Location",
    "reference": "PDF original UD2, pág. 11",
    "sourcePage": 11,
    "conceptGroup": "U2-location",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-044",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Una aplicación web tiene una ruta /privado que no corresponde necesariamente a un único archivo o directorio físico. ¿Qué bloque de Apache permite restringir el acceso según la URL solicitada?",
    "solution": "Respuesta correcta: Location.\n\nLocation aplica reglas a una ruta URL solicitada, independientemente de dónde esté físicamente el recurso. Es útil cuando /privado puede representar una ruta de una aplicación dinámica y no un archivo con ese nombre.\n\nEjemplo: <Location /privado> con Require all denied deniega el acceso a esa ruta de la aplicación.\n\nPor qué no las demás\n• Directory selecciona una ruta física absoluta y sus descendientes.\n• Files selecciona nombres de archivo, como privado.html.\n• FilesMatch selecciona nombres mediante expresiones regulares, por ejemplo archivos que terminan en .bak o .old. Limitarlo a .html no cubriría la ruta dinámica solicitada.\n\nRecuerda: Directory es sistema de archivos; Location es espacio de URL.",
    "options": [
      "Directory.",
      "FilesMatch aplicado únicamente a la extensión .html.",
      "Files.",
      "Location."
    ],
    "correct": [
      3
    ],
    "code": "",
    "check": "",
    "section": "2.5. Directivas de bloque — Location",
    "reference": "PDF original UD2, pág. 11",
    "sourcePage": 11,
    "conceptGroup": "U2-location",
    "optionFeedback": [
      "Directory selecciona ubicaciones físicas, que no describen necesariamente esa ruta dinámica.",
      "FilesMatch aplica una expresión al nombre del archivo; una extensión no cubre cualquier ruta de aplicación.",
      "Files selecciona nombres de archivo dentro de su ámbito.",
      "Location aplica reglas según la ruta URL solicitada."
    ]
  },
  {
    "id": "DES-R19-U2-045",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "¿Qué ocurre al solicitar directamente un archivo existente en el directorio protegido por este bloque? Compara el resultado con Options -Indexes.",
    "solution": "Require controla la autorización, mientras que Options controla funcionalidades disponibles en un directorio.\n\nRequire all denied: deniega el acceso a los recursos del directorio, incluso si el archivo existe y se solicita directamente. La respuesta habitual es 403.\n\nOptions -Indexes: solo impide generar un listado automático cuando no hay índice; no deniega por sí misma la descarga de un archivo autorizado.\n\nEjemplo: aunque conozcas /privado/documento.pdf, Require all denied impide el acceso. Options -Indexes no impediría por sí sola obtener ese PDF si está autorizado.",
    "options": [],
    "correct": [],
    "code": "<Directory /var/www/html/privado>\n    Require all denied\n</Directory>",
    "check": "`Require all denied` impide abrir el archivo aunque exista; normalmente responde **403**.\n`Options -Indexes` solo desactiva el listado y no bloquea por sí solo archivos autorizados.",
    "section": "2.5. Directivas de bloque — Control básico de acceso",
    "reference": "PDF original UD2, pág. 12",
    "sourcePage": 12,
    "conceptGroup": "U2-require",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-046",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué significa el contexto de una directiva de Apache? ¿Por qué no es correcto colocar cualquier directiva dentro de cualquier bloque?",
    "solution": "El contexto determina dónde está permitido utilizar una directiva.\n\nContextos habituales\n• Configuración global del servidor.\n• Dentro de VirtualHost.\n• Dentro de bloques de directorios, archivos o URL, cuando la directiva lo admite.\n\nUna directiva fuera de su contexto permitido puede provocar errores. Por eso conviene comprobar la documentación y validar la sintaxis.\n\nEjemplo: Alias se puede usar globalmente o dentro de VirtualHost. No debe suponerse que cualquier directiva de configuración del servidor es válida dentro de .htaccess. El contexto permite evitar errores de configuración.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "El **contexto** indica dónde admite Apache una directiva: servidor, VirtualHost, directorio o .htaccess, según el caso.\nUna directiva fuera de su contexto puede causar errores; se consulta su documentación y se valida la configuración.",
    "section": "2.6. Contexto das directivas",
    "reference": "PDF original UD2, pág. 12",
    "sourcePage": 12,
    "conceptGroup": "U2-context"
  },
  {
    "id": "DES-R19-U2-047",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "Compara el ámbito de estas dos declaraciones de Alias. ¿Cuál puede afectar a todos los sitios y cuál es específica de web1.test?",
    "solution": "Alias permite publicar recursos de una ruta física mediante una ruta URL. VirtualHost permite limitar una configuración a un sitio concreto.\n\nAlias /recursos/: está fuera de VirtualHost; tiene ámbito global y puede aplicarse a los sitios que lo heredan.\n\nAlias /imagenes/: está dentro del VirtualHost de web1.test; es específico de ese sitio.\n\nEl ámbito depende de la posición de la directiva y no del nombre del archivo de configuración.\n\nLa ubicación del fichero no determina por sí sola el alcance: una directiva fuera de los bloques VirtualHost puede aplicarse globalmente aunque esté en un fichero llamado web1.conf.",
    "options": [],
    "correct": [],
    "code": "Alias /recursos/ /var/www/recursos/\n\n<VirtualHost *:80>\n    ServerName web1.test\n    Alias /imagenes/ /var/www/imagenes/\n</VirtualHost>",
    "check": "`/recursos/` está en ámbito **global** y puede ser heredado por varios sitios.\n`/imagenes/` está dentro del VirtualHost y se limita a **web1.test**; el alcance no depende del nombre del archivo de configuración.",
    "section": "2.6. Contexto das directivas",
    "reference": "PDF original UD2, pág. 12",
    "sourcePage": 12,
    "conceptGroup": "U2-context",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-048",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Dos sitios virtuales, web1.test y web2.test, utilizan el mismo Alias /compartido/ hacia /var/www/compartido/. El bloque Directory solo aparece en web1. No hay fichero de índice, mod_autoindex está disponible, Indexes está habilitado globalmente y los permisos son suficientes. ¿Qué muestra cada sitio al solicitar /compartido/?",
    "solution": "En Apache, varios VirtualHosts pueden compartir un directorio físico a través de Alias, pero cada uno puede tener reglas de acceso o listado diferentes.\n\nweb1.test: no muestra el listado; Options -Indexes lo desactiva dentro de su VirtualHost. Sin índice, devuelve normalmente 403.\n\nweb2.test: puede mostrar el listado porque Indexes está habilitado globalmente y el bloque de web1 no se aplica allí.\n\nLos dos sitios comparten la ruta física, pero no necesariamente las reglas de configuración. Un archivo individual sigue siendo accesible si los permisos lo permiten.\n\nNota sobre los apuntes: la frase de la página 15 sobre Indexes contradice la tabla de la página 17. Este caso fija explícitamente que está habilitado globalmente.\n\nEl ejemplo demuestra que los permisos de acceso y la posibilidad de generar un listado son cosas distintas; también que un Directory dentro de VirtualHost tiene alcance específico del sitio.",
    "options": [],
    "correct": [],
    "code": "<VirtualHost *:80>\n    ServerName web1.test\n    DocumentRoot /var/www/web1\n    Alias /compartido/ /var/www/compartido/\n    <Directory /var/www/compartido>\n        Options -Indexes\n        Require all granted\n    </Directory>\n</VirtualHost>",
    "check": "**web1** no muestra listado y normalmente devuelve 403, porque su Directory desactiva Indexes.\n**web2** puede mostrarlo: hereda Indexes global y no el Directory específico de web1.\nCompartir ruta física no obliga a compartir todas las reglas de los sitios.",
    "section": "2.7. Exemplo de contexto da directiva",
    "reference": "PDF original UD2, págs. 13-17",
    "sourcePage": 14,
    "conceptGroup": "U2-vhost-dir"
  },
  {
    "id": "DES-R19-U2-049",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "web1.test y web2.test tienen el mismo Alias /compartido/ hacia /var/www/compartido/. El siguiente bloque Directory se ha movido fuera de VirtualHost. No hay índices ni reglas que lo sustituyan y los permisos son suficientes. ¿Qué respuesta se obtiene en cada sitio al solicitar /compartido/?",
    "solution": "Un Directory exterior a VirtualHost forma parte de la configuración general del servidor; no queda restringido al sitio cuyo nombre aparece en el archivo.\n\nweb1.test: no muestra el listado del directorio compartido.\n\nweb2.test: tampoco muestra el listado.\n\nEl bloque Directory se encuentra fuera de VirtualHost, por lo que su ámbito es global aunque se escriba en web1.conf. En ausencia de índice, ambas peticiones al directorio pueden devolver 403. Los archivos individuales siguen siendo accesibles si los permisos lo permiten.\n\nEn este caso las dos URLs apuntan al mismo directorio físico, por eso ambas reciben el efecto de la regla global, salvo que otras reglas la sustituyan.",
    "options": [],
    "correct": [],
    "code": "<VirtualHost *:80>\n    ServerName web1.test\n    DocumentRoot /var/www/web1\n    Alias /compartido/ /var/www/compartido/\n</VirtualHost>\n\n<Directory /var/www/compartido>\n    Options -Indexes\n    Require all granted\n</Directory>",
    "check": "**Ninguno de los dos sitios** muestra el listado; sin índice, ambos pueden devolver 403.\nEl Directory exterior tiene alcance global sobre esa ruta física, aunque esté escrito en web1.conf.\nLos archivos individuales pueden seguir siendo accesibles con los permisos adecuados.",
    "section": "2.7. Exemplo de contexto da directiva",
    "reference": "PDF original UD2, págs. 15-17",
    "sourcePage": 15,
    "conceptGroup": "U2-vhost-dir"
  },
  {
    "id": "DES-R19-U2-050",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "La captura muestra un 403 al solicitar /compartido/ tras mover el bloque Directory fuera de VirtualHost. El bloque contiene Options -Indexes y Require all granted, y no existe un fichero de índice. ¿Demuestra el 403 que se ha prohibido descargar todos los archivos del directorio?",
    "solution": "403 Forbidden es una respuesta HTTP que indica que el servidor deniega el acceso a esa solicitud concreta.\n\nNo. El 403 significa que Apache no entrega el recurso correspondiente a esa petición.\n\nOptions -Indexes: impide generar el listado si no existe índice.\n\nRequire all granted: permite el acceso según esa regla de autorización.\n\nAcceso directo: /compartido/ficheiro1.txt podría seguir funcionando si existe y los permisos son suficientes. El 403 de la URL del directorio no demuestra que todos sus archivos estén bloqueados.\n\nDirectoryIndex seleccionaría una página de inicio si existiera; Options -Indexes impide generar un listado en su ausencia. Ninguna de esas condiciones equivale a prohibir todos los archivos mediante Require all denied.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "El **403 del directorio** no demuestra que todos los archivos estén prohibidos.\nSin índice, `-Indexes` impide listar; `Require all granted` permite el acceso según esa regla.\nUn archivo existente puede seguir descargándose mediante su URL directa.",
    "section": "2.7. Exemplo de contexto da directiva",
    "reference": "PDF original UD2, pág. 16",
    "sourcePage": 16,
    "conceptGroup": "U2-vhost-dir",
    "image": "r19-u2-403.png"
  },
  {
    "id": "DES-R19-U2-051",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Un administrador configura web1.test y web2.test en Apache. Afirma que un bloque Directory situado en web1.conf solo afecta a web1.test, incluso si está fuera de VirtualHost. ¿Es correcto?",
    "solution": "Respuesta correcta: falso.\n\nUn VirtualHost delimita la configuración de un sitio virtual. El bloque Directory selecciona un directorio físico. El ámbito de sus reglas depende de dónde está colocado el bloque, no de cómo se llama el archivo.\n\nDentro de VirtualHost: un Directory dentro del bloque de web1.test afecta específicamente a ese sitio virtual.\n\nFuera de VirtualHost: un Directory situado después de </VirtualHost>, incluso dentro de web1.conf, puede afectar a otros sitios que utilicen el mismo directorio físico.\n\nEjemplo: si web1 y web2 comparten /var/www/compartido, Options -Indexes dentro de web1 desactiva el listado solo allí; fuera de VirtualHost puede desactivarlo en ambos, si no existen reglas que lo sustituyan.\n\nNota: para comparar los listados se supone que no hay fichero de índice, los permisos son suficientes y el listado estaría habilitado en ausencia de esa regla.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": [
      1
    ],
    "code": "",
    "check": "",
    "section": "2.7. Exemplo de contexto da directiva",
    "reference": "PDF original UD2, pág. 17",
    "sourcePage": 17,
    "conceptGroup": "U2-vhost-dir",
    "format": "true-false",
    "optionFeedback": [
      "El nombre web1.conf no limita el alcance de un bloque que se encuentra fuera de VirtualHost.",
      "La posición del bloque, y no el nombre del fichero, determina su ámbito."
    ]
  },
  {
    "id": "DES-R19-U2-052",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "Apache puede incorporar funcionalidades adicionales mediante módulos. Relaciona cada módulo con la tarea que permite realizar.",
    "solution": "Un **módulo** añade funciones a Apache. En Ubuntu puede habilitarse con a2enmod y consultarse con apache2ctl -M.\n\nMódulos y finalidad\n• mod_ssl: soporte HTTPS mediante TLS.\n• mod_rewrite: reglas para reescribir o redirigir URLs.\n• mod_headers: modificación de cabeceras HTTP.\n• mod_status: consulta del estado y la actividad de Apache.\n• mod_proxy: intermediación con otros servidores o aplicaciones.\n\nOtros ejemplos: mod_userdir permite publicar contenido bajo `/~usuario`; php8.3 integra la ejecución de PHP. Cada módulo añade una capacidad distinta, por lo que conviene habilitar solo los necesarios.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.8. Módulos de Apache",
    "reference": "PDF original UD2, pág. 18",
    "sourcePage": 18,
    "conceptGroup": "U2-modules",
    "pairs": [
      {
        "left": "mod_ssl",
        "right": "Comunicación HTTPS mediante TLS"
      },
      {
        "left": "mod_rewrite",
        "right": "Reescritura o redirección de URL mediante reglas"
      },
      {
        "left": "mod_headers",
        "right": "Configuración de cabeceras HTTP"
      },
      {
        "left": "mod_status",
        "right": "Información de actividad y estado del servidor"
      },
      {
        "left": "mod_proxy",
        "right": "Intermediación con otros servidores"
      }
    ]
  },
  {
    "id": "DES-R19-U2-053",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Un usuario llamado maria quiere publicar archivos de /home/maria/public_html mediante una URL del tipo /~maria. ¿Qué módulo corresponde a este mecanismo?",
    "solution": "Respuesta correcta: **mod_userdir**.\n\nPermite publicar archivos de cuentas del sistema mediante URLs del tipo `/~usuario`. En el ejemplo, `/home/maria/public_html` se publica bajo `/~maria` si el módulo y los permisos están configurados.\n\nEl nombre combina user (usuario) y directory (directorio). Los módulos de estado, proxy y cabeceras cumplen otras funciones.",
    "options": [
      "mod_userdir.",
      "mod_status.",
      "mod_proxy.",
      "mod_headers."
    ],
    "correct": [
      0
    ],
    "code": "",
    "check": "",
    "section": "2.8. Módulos de Apache",
    "reference": "PDF original UD2, pág. 18",
    "sourcePage": 18,
    "conceptGroup": "U2-userdir",
    "optionFeedback": [
      "mod_userdir publica directorios personales mediante URLs como /~maria.",
      "mod_status informa de la actividad de Apache.",
      "mod_proxy intermedia entre clientes y otros servidores.",
      "mod_headers modifica cabeceras HTTP."
    ]
  },
  {
    "id": "DES-R19-U2-054",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué función cumple el módulo php8.3 de Apache y en qué se diferencia de mod_ssl?",
    "solution": "Los módulos amplían las capacidades de Apache. PHP es una tecnología de ejecución de código del lado servidor; HTTPS es el transporte HTTP protegido por TLS.\n\nphp8.3: integra PHP con Apache para ejecutar los archivos PHP.\n\nmod_ssl: incorpora soporte HTTPS mediante TLS para proteger la comunicación.\n\nUno interviene en la ejecución del código; el otro en la seguridad del transporte.\n\nEjemplo: una petición a index.php puede necesitar PHP para generar HTML y, al mismo tiempo, utilizar mod_ssl para transmitir la respuesta por HTTPS. Ambos módulos cumplen objetivos distintos.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**php8.3** integra la ejecución de archivos PHP en Apache.\n**mod_ssl** proporciona HTTPS mediante TLS; ejecución del programa y protección del transporte son funciones distintas.",
    "section": "2.8. Módulos de Apache",
    "reference": "PDF original UD2, pág. 18",
    "sourcePage": 18,
    "conceptGroup": "U2-php-module"
  },
  {
    "id": "DES-R19-U2-055",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Explica qué comprueba cada comando y cuál utilizarías para saber si un módulo está cargado por Apache.",
    "solution": "En Ubuntu, los módulos de Apache tienen archivos de configuración en /etc/apache2/mods-available y enlaces de habilitación en mods-enabled.\n\nmods-available: muestra los módulos disponibles para habilitar.\n\nmods-enabled: muestra los módulos habilitados mediante sus enlaces.\n\napache2ctl -M: muestra los módulos que Apache carga al procesar la configuración. Es la opción adecuada para consultar esa lista.\n\nPara que los cambios afecten al proceso que está en ejecución, hay que aplicar la configuración.\n\nEjemplo: a2enmod ssl habilita el módulo SSL/TLS. Después de validar y aplicar la configuración, apache2ctl -M permite inspeccionar los módulos que carga Apache al leerla.",
    "options": [],
    "correct": [],
    "code": "ls /etc/apache2/mods-available/\nls /etc/apache2/mods-enabled/\napache2ctl -M",
    "check": "**mods-available** enumera configuraciones disponibles y **mods-enabled** los enlaces habilitados.\n`apache2ctl -M` enumera módulos según la configuración que Apache carga al leerla.\nPara cambiar el proceso que está funcionando hay que aplicar la configuración, no basta con crear el enlace.",
    "section": "2.8. Módulos de Apache — Consultar e habilitar módulos",
    "reference": "PDF original UD2, pág. 19",
    "sourcePage": 19,
    "conceptGroup": "U2-mod-enable"
  },
  {
    "id": "DES-R19-U2-056",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "order",
    "level": "medio",
    "origin": "temario",
    "prompt": "Apache está en ejecución en un contenedor Ubuntu y ya dispone de la configuración y del certificado de un sitio HTTPS. Ordena los pasos para habilitar el módulo mod_ssl y aplicar el cambio.",
    "solution": "Contexto: mod_ssl es el módulo de Apache que proporciona soporte HTTPS mediante TLS (Transport Layer Security). SSL significa Secure Sockets Layer, nombre histórico del protocolo anterior a TLS.\n\nOrden correcto\n• 1. a2enmod ssl: habilita el módulo.\n• 2. apache2ctl configtest: valida la sintaxis de la configuración. Debe mostrar Syntax OK antes de aplicar cambios.\n• 3. service apache2 reload: recarga Apache en el contenedor sin detener completamente el servicio.\n• 4. Comprobar el sitio mediante HTTPS para verificar su funcionamiento.\n\napache2ctl -t es equivalente a configtest; apache2ctl -M permite comprobar los módulos cargados. Habilitar mod_ssl no crea el certificado ni configura por sí solo el VirtualHost HTTPS. Esos requisitos deben existir, tal como indica el enunciado.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.8. Módulos de Apache — Consultar e habilitar módulos",
    "reference": "PDF original UD2, pág. 19",
    "sourcePage": 19,
    "conceptGroup": "U2-mod-enable",
    "sequence": [
      "Habilitar el módulo con a2enmod ssl",
      "Validar la configuración con apache2ctl configtest",
      "Si no hay errores, ejecutar service apache2 reload",
      "Comprobar el funcionamiento de la configuración HTTPS"
    ]
  },
  {
    "id": "DES-R19-U2-057",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Define confidencialidad, integridad y autenticidad en el contexto de una comunicación. Distingue claramente qué protege cada propiedad.",
    "solution": "La criptografía ofrece mecanismos para proteger distintas propiedades de la información.\n\nConfidencialidad: limita la lectura a quienes están autorizados.\n\nIntegridad: permite detectar si los datos se han modificado.\n\nAutenticidad: permite comprobar la identidad o procedencia según el mecanismo de confianza utilizado.\n\nEjemplo: un documento público puede estar firmado. La firma ayuda a verificar integridad y autenticidad, pero no oculta su contenido.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**Confidencialidad:** impedir lecturas no autorizadas.\n**Integridad:** detectar modificaciones de los datos.\n**Autenticidad:** comprobar la identidad o procedencia respecto al mecanismo de confianza utilizado.",
    "section": "2.9. Fundamentos de criptografía — Propiedades",
    "reference": "PDF original UD2, pág. 20",
    "sourcePage": 20,
    "conceptGroup": "U2-crypto-properties"
  },
  {
    "id": "DES-R19-U2-058",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Un archivo se descarga públicamente y se verifica que no ha sido alterado desde que fue publicado. ¿Qué propiedad se está comprobando principalmente?",
    "solution": "Respuesta correcta: integridad.\n\nLa integridad es la propiedad que permite comprobar que la información no ha sido modificada. Por ejemplo, se puede comparar la huella digital (hash) de un archivo descargado con una huella de referencia obtenida de una fuente fiable.\n\nDiferencias con las demás opciones\n• Confidencialidad: limita quién puede leer los datos. El archivo del ejemplo es público.\n• Disponibilidad: que el servicio o recurso esté accesible cuando se necesita; no demuestra que su contenido sea íntegro.\n• Autenticación: verifica una identidad, por ejemplo la de quien descarga el archivo. No es lo que se está comprobando.\n\nLa autenticidad del emisor es otra propiedad que puede comprobarse con una firma digital y una clave pública de confianza. Integridad y autenticidad pueden combinarse, pero no son lo mismo.",
    "options": [
      "Confidencialidad.",
      "Disponibilidad del servidor.",
      "Autenticación del usuario que descarga.",
      "Integridad."
    ],
    "correct": [
      3
    ],
    "code": "",
    "check": "",
    "section": "2.9. Fundamentos de criptografía — Propiedades",
    "reference": "PDF original UD2, pág. 20",
    "sourcePage": 20,
    "conceptGroup": "U2-crypto-properties",
    "optionFeedback": [
      "La confidencialidad restringe quién lee; aquí el archivo es público.",
      "La disponibilidad mide si el recurso puede utilizarse, no si ha sido modificado.",
      "Autenticar al visitante no comprueba si el archivo cambió.",
      "La integridad permite detectar alteraciones del contenido."
    ]
  },
  {
    "id": "DES-R19-U2-059",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Compara criptografía simétrica y asimétrica indicando cuántas claves utilizan, cómo deben protegerse y qué problema plantea cada esquema al comunicar información de forma segura.",
    "solution": "Cifrar consiste en transformar información para que no pueda leerse sin el mecanismo y la clave adecuados.\n\nCriptografía simétrica\n• Claves: una misma clave secreta cifra y descifra.\n• Ventaja: rapidez.\n• Dificultad: las partes tienen que compartir la clave de forma segura.\n\nCriptografía asimétrica\n• Claves: par de claves relacionadas, pública y privada.\n• Protección: la pública se distribuye; la privada debe mantenerse en secreto.\n• Dificultad: se necesita asociar de forma fiable la clave pública con su titular.\n\nEn HTTPS pueden combinarse mecanismos asimétricos de autenticación con cifrado simétrico de la sesión.\n\nEjemplo: en un esquema asimétrico de cifrado, la clave pública del destinatario puede usarse para proteger datos que recupera con su clave privada. En un esquema simétrico las partes necesitan compartir la misma clave secreta.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "La criptografía **simétrica** usa una misma clave secreta para cifrar y descifrar y suele ser rápida.\nLa **asimétrica** utiliza un par relacionado de clave pública y privada; esta última permanece secreta.\nLa simétrica exige compartir la clave con seguridad; la asimétrica requiere confiar en la asociación entre clave pública e identidad.",
    "section": "2.9. Fundamentos de criptografía — Criptografía simétrica e asimétrica",
    "reference": "PDF original UD2, pág. 20",
    "sourcePage": 20,
    "conceptGroup": "U2-crypto-types",
    "comparison": {
      "headers": [
        "Aspecto",
        "Simétrica",
        "Asimétrica"
      ],
      "rows": [
        [
          "Claves",
          "Una misma clave secreta.",
          "Un par de clave pública y privada."
        ],
        [
          "Protección",
          "Hay que proteger y compartir la clave de forma segura.",
          "La pública se distribuye; la privada se guarda en secreto."
        ],
        [
          "Dificultad",
          "Distribución segura del secreto compartido.",
          "Asociación fiable entre identidad y clave pública."
        ]
      ]
    }
  },
  {
    "id": "DES-R19-U2-060",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué afirmación describe correctamente la gestión de claves en la criptografía asimétrica?",
    "solution": "Respuesta correcta: la clave pública puede distribuirse y la privada debe mantenerse secreta.\n\nLa criptografía asimétrica utiliza un par de claves relacionadas matemáticamente. Para proteger información destinada a alguien, se utiliza su clave pública y se requiere la privada correspondiente para descifrar, en un esquema de cifrado adecuado.\n\nFirma digital: el emisor genera la firma con su clave privada y el receptor la verifica con la pública. La privada nunca necesita compartirse.\n\nPor qué no las demás\n• Un certificado contiene la clave pública, no la privada.\n• Utilizar una misma clave secreta para cifrar y descifrar corresponde a criptografía simétrica.\n• Para verificar una firma no hacen falta ambas claves: basta la pública correspondiente.\n\nLa criptografía simétrica es rápida, pero requiere distribuir de forma segura la clave compartida. HTTPS combina mecanismos asimétricos y cifrado simétrico de sesión.",
    "options": [
      "La clave privada se publica en el certificado y la clave pública debe guardarse en secreto.",
      "La misma clave secreta debe compartirse entre todos los usuarios para cifrar y descifrar.",
      "La clave pública puede distribuirse y la clave privada debe mantenerse secreta.",
      "Ambas claves deben enviarse al destinatario para que pueda verificar una firma."
    ],
    "correct": [
      2
    ],
    "code": "",
    "check": "",
    "section": "2.9. Fundamentos de criptografía — Criptografía simétrica e asimétrica",
    "reference": "PDF original UD2, pág. 20",
    "sourcePage": 20,
    "conceptGroup": "U2-crypto-types",
    "optionFeedback": [
      "La clave privada permanece secreta; el certificado publica la pública.",
      "Compartir una misma clave secreta describe el esquema simétrico.",
      "La pública se distribuye y la privada se protege.",
      "Para verificar basta la clave pública correspondiente: no se entrega la privada."
    ]
  },
  {
    "id": "DES-R19-U2-061",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "order",
    "level": "medio",
    "origin": "temario",
    "prompt": "Ordena las fases de generación y verificación de una firma digital a partir de la huella de un documento y las claves del emisor.",
    "solution": "Una firma digital permite comprobar la integridad de un documento y que su firma corresponde al poseedor de una clave privada. Un hash es una huella calculada a partir del contenido.\n\nPrimero se obtiene una huella del documento.\n\nLa firma se genera con la clave privada y se verifica con la clave pública correspondiente.\n\nEsto permite detectar modificaciones y verificar que la firma corresponde al poseedor de la clave privada; la asociación de esa clave con la identidad debe ser fiable.\n\nOrden: calcular el hash → generar la firma con la clave privada → verificarla con la clave pública. Una firma válida no significa necesariamente que el documento esté cifrado.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.9. Fundamentos de criptografía — Sinatura dixital",
    "reference": "PDF original UD2, pág. 20",
    "sourcePage": 20,
    "conceptGroup": "U2-signature",
    "sequence": [
      "El emisor calcula el hash del documento",
      "El emisor genera la firma utilizando su clave privada",
      "El receptor verifica la firma con la clave pública del emisor"
    ]
  },
  {
    "id": "DES-R19-U2-062",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué claves intervienen en la creación y verificación de una firma digital? ¿Qué propiedades permite comprobar?",
    "solution": "La firma digital es un mecanismo criptográfico de verificación, distinto del cifrado para mantener información secreta.\n\nCreación: el emisor firma el documento o su huella utilizando su clave privada.\n\nVerificación: el receptor comprueba la firma con la clave pública del emisor.\n\nPropiedades: integridad y autenticidad respecto a la clave utilizada. No proporciona por sí sola confidencialidad; el documento puede seguir siendo legible.\n\nSi el documento se altera después de firmarlo, la verificación debería fallar. Para identificar al firmante hay que confiar en la asociación de su identidad con la clave pública.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "Se firma con la **clave privada** del emisor y se verifica con su **clave pública**.\nSe comprueban integridad y autenticidad respecto a esa clave; la identidad exige una asociación fiable.\nLa firma por sí sola no oculta el documento: no aporta confidencialidad.",
    "section": "2.9. Fundamentos de criptografía — Sinatura dixital",
    "reference": "PDF original UD2, pág. 20",
    "sourcePage": 20,
    "conceptGroup": "U2-signature"
  },
  {
    "id": "DES-R19-U2-063",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Una firma digital proporciona por sí sola confidencialidad: nadie que no posea la clave privada puede leer el documento firmado.",
    "solution": "Respuesta correcta: **falso**.\n\nLa firma digital permite verificar integridad y autenticidad respecto a una clave. **Firmar no equivale a cifrar:** el contenido puede continuar siendo público y legible.\n\nEjemplo: un PDF publicado puede estar firmado para detectar modificaciones. Para impedir que terceros lo lean hace falta un mecanismo de cifrado adecuado.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": [
      1
    ],
    "code": "",
    "check": "",
    "section": "2.9. Fundamentos de criptografía — Sinatura dixital",
    "reference": "PDF original UD2, pág. 20",
    "sourcePage": 20,
    "conceptGroup": "U2-signature",
    "format": "true-false",
    "optionFeedback": [
      "Una firma puede acompañar un documento público y legible.",
      "Firmar verifica integridad y autenticidad; ocultar el contenido requiere cifrado."
    ]
  },
  {
    "id": "DES-R19-U2-064",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué vincula un certificado digital y qué información contiene habitualmente el certificado de un servidor web?",
    "solution": "Un certificado digital vincula una identidad con una clave pública.\n\nEn un certificado de servidor suelen aparecer\n• Identidad o nombres de dominio.\n• Clave pública del servidor.\n• Entidad emisora y período de validez.\n• Firma digital de la autoridad emisora.\n\nLa clave privada se guarda por separado; no se entrega al navegador.\n\nUna CA (autoridad de certificación) puede firmar ese documento electrónico. Así el navegador puede verificar que la clave pública está vinculada al nombre del servidor, si confía en la autoridad y el certificado supera las demás comprobaciones.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "El certificado vincula una **identidad con una clave pública**.\nIncluye nombres válidos, clave pública, emisor, período de validez y firma del emisor.\nLa clave privada se conserva aparte y no se entrega al navegador.",
    "section": "2.9. Fundamentos de criptografía — Certificado dixital",
    "reference": "PDF original UD2, pág. 21",
    "sourcePage": 21,
    "conceptGroup": "U2-certificate"
  },
  {
    "id": "DES-R19-U2-065",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "multi",
    "level": "medio",
    "origin": "temario",
    "prompt": "Al establecer una conexión HTTPS, ¿qué comprobaciones realiza el navegador para validar el certificado del servidor? Selecciona todas las correctas.",
    "solution": "Contexto: un certificado digital vincula la identidad de un servidor con su clave pública. Una CA (autoridad de certificación) lo firma para que el navegador pueda verificar esa vinculación.\n\nComprobaciones correctas\n• Confianza: verifica la firma y la cadena hasta una autoridad de confianza.\n• Validez: comprueba que las fechas del certificado incluyen el momento de la conexión.\n• Identidad: comprueba que el nombre solicitado coincide con los nombres admitidos por el certificado.\n\nAfirmaciones incorrectas\n• La clave privada permanece protegida en el servidor; no está en el certificado ni se entrega al navegador.\n• Una dirección IP privada no es un dato obligatorio del certificado.\n\nEjemplo: un certificado autofirmado puede permitir cifrar una conexión, pero el navegador advertirá si no puede establecer confianza en la identidad. El servidor también debe demostrar que posee la clave privada correspondiente.",
    "options": [
      "Obtener la clave privada del servidor desde el certificado.",
      "Comprobar que se encuentra dentro de su período de validez.",
      "Verificar la firma del certificado mediante una autoridad de confianza.",
      "Comprobar que corresponde al dominio solicitado.",
      "Comprobar que el certificado contiene necesariamente una dirección IP privada."
    ],
    "correct": [
      1,
      2,
      3
    ],
    "code": "",
    "check": "",
    "section": "2.9. Fundamentos de criptografía — Certificado dixital",
    "reference": "PDF original UD2, pág. 21",
    "sourcePage": 21,
    "conceptGroup": "U2-certificate",
    "optionFeedback": [
      "El navegador nunca necesita obtener la clave privada del servidor desde el certificado.",
      "La fecha de la conexión debe estar dentro de la vigencia del certificado.",
      "La firma y la cadena deben conducir a una autoridad en la que se confíe.",
      "El nombre solicitado debe corresponder a una identidad admitida por el certificado.",
      "No es obligatorio que el certificado contenga una dirección IP privada."
    ]
  },
  {
    "id": "DES-R19-U2-066",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Cuál es la función de una autoridad de certificación (CA) y con qué clave firma el certificado?",
    "solution": "Una CA (Certification Authority) es una autoridad que emite certificados digitales para vincular una identidad con una clave pública.\n\nLa CA verifica la identidad del solicitante o el control del dominio según el procedimiento aplicable y firma digitalmente el certificado con su clave privada.\n\nEl navegador utiliza una cadena de confianza y las claves públicas correspondientes para verificar la firma.\n\nLa CA no necesita recibir la clave privada del servidor.\n\nNo hay que confundir la clave privada de la CA, usada para firmar el certificado, con la clave privada del servidor, que permanece en ese servidor.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "La **CA** verifica la identidad o el control del dominio según el procedimiento y emite el certificado.\nLo firma con la **clave privada de la CA**; el navegador verifica la cadena con las claves públicas correspondientes.\nLa clave privada del servidor no se envía a la CA.",
    "section": "2.9. Fundamentos de criptografía — Certificado dixital",
    "reference": "PDF original UD2, pág. 21",
    "sourcePage": 21,
    "conceptGroup": "U2-ca"
  },
  {
    "id": "DES-R19-U2-067",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Describe el establecimiento simplificado de una comunicación HTTPS: qué envía el servidor, qué verifica el navegador, cómo se demuestra la posesión de la clave y cómo se protege el tráfico posterior.",
    "solution": "HTTPS (HyperText Transfer Protocol Secure) utiliza TLS (Transport Layer Security). Su objetivo es proteger el intercambio de información y autenticar al servidor.\n\n1. El servidor presenta su certificado digital.\n\n2. El navegador comprueba confianza, vigencia y correspondencia con el dominio solicitado.\n\n3. El servidor demuestra que posee la clave privada asociada sin entregarla.\n\n4. Se establecen claves de sesión que protegen el tráfico mediante criptografía simétrica.\n\nHTTPS utiliza TLS para proteger la comunicación; HTTP sin TLS no ofrece esas garantías.\n\nLa criptografía simétrica protege el tráfico posterior de forma eficiente; la validación del certificado ayuda a comprobar que nos comunicamos con el servidor esperado. La clave privada del servidor no se transmite.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "El servidor presenta su **certificado** y el navegador comprueba confianza, vigencia y dominio.\nEl servidor demuestra que posee la clave privada **sin transmitirla**.\nSe establecen claves de sesión para proteger el tráfico posterior mediante criptografía simétrica.",
    "section": "2.9. Fundamentos de criptografía — HTTPS e TLS",
    "reference": "PDF original UD2, pág. 21",
    "sourcePage": 21,
    "conceptGroup": "U2-tls"
  },
  {
    "id": "DES-R19-U2-068",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Una vez establecidas las claves de sesión de una conexión HTTPS, ¿para qué se utilizan?",
    "solution": "Respuesta correcta: cifrar la comunicación mediante criptografía simétrica.\n\nHTTPS (HyperText Transfer Protocol Secure) utiliza TLS (Transport Layer Security) para proteger el intercambio de datos. Durante el establecimiento de la conexión, el navegador verifica el certificado y se establecen claves de sesión.\n\nPara qué sirven: las claves de sesión protegen el tráfico entre navegador y servidor mediante criptografía simétrica, más adecuada para transmitir grandes cantidades de datos de forma eficiente.\n\nPor qué no las demás\n• La validación del dominio es parte de la comprobación de identidad del servidor; no se sustituye por una IP mediante estas claves.\n• La clave privada del servidor no se publica.\n• Una CA firma certificados con su propia clave privada, no con las claves de una sesión HTTPS.\n\nNo confundas las claves de sesión TLS, temporales, con el par de claves asociado al certificado.",
    "options": [
      "Para reemplazar la validación del nombre de dominio por una dirección IP.",
      "Para cifrar la comunicación mediante criptografía simétrica.",
      "Para publicar la clave privada del servidor en el navegador.",
      "Para firmar todos los certificados emitidos por la CA."
    ],
    "correct": [
      1
    ],
    "code": "",
    "check": "",
    "section": "2.9. Fundamentos de criptografía — HTTPS e TLS",
    "reference": "PDF original UD2, pág. 21",
    "sourcePage": 21,
    "conceptGroup": "U2-tls",
    "optionFeedback": [
      "Las claves de sesión no reemplazan la verificación de la identidad del dominio.",
      "Protegen el tráfico mediante cifrado simétrico eficiente.",
      "La clave privada del servidor se mantiene en secreto.",
      "La CA utiliza su propia clave para firmar certificados, no las claves temporales de esta conexión."
    ]
  },
  {
    "id": "DES-R19-U2-069",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "Relaciona HTTP (HyperText Transfer Protocol) y HTTPS (HyperText Transfer Protocol Secure) con sus puertos predeterminados.",
    "solution": "HTTP (HyperText Transfer Protocol) es el protocolo de transferencia de recursos web. HTTPS es HTTP protegido mediante TLS (Transport Layer Security).\n\nHTTP: puerto predeterminado 80.\n\nHTTPS: puerto predeterminado 443; utiliza TLS para proteger la comunicación.\n\nSon puertos convencionales y pueden modificarse en la configuración.\n\nEjemplo: http://web1.test utiliza normalmente 80 y https://web1.test utiliza 443. Es posible configurar otros puertos mediante Listen; usar un puerto determinado por sí solo no activa el cifrado.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.9. Fundamentos de criptografía — HTTPS e TLS",
    "reference": "PDF original UD2, pág. 21",
    "sourcePage": 21,
    "conceptGroup": "U2-http-ports",
    "pairs": [
      {
        "left": "HTTP",
        "right": "80"
      },
      {
        "left": "HTTPS",
        "right": "443"
      }
    ]
  },
  {
    "id": "DES-R19-U2-070",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "El módulo mod_ssl de Apache puede proporcionar conexiones HTTPS mediante TLS aunque conserve SSL en su nombre. ¿Verdadero o falso?",
    "solution": "Respuesta correcta: **verdadero**.\n\nSSL (Secure Sockets Layer) es el nombre histórico del protocolo anterior a TLS (Transport Layer Security). El módulo conserva el nombre mod_ssl y permite configurar TLS.\n\nPor tanto, el nombre del módulo no obliga a utilizar versiones antiguas de SSL. Configurar HTTPS requiere también el sitio, el certificado y la clave privada correspondientes.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": [
      0
    ],
    "code": "",
    "check": "",
    "section": "2.9. Fundamentos de criptografía — SSL e TLS",
    "reference": "PDF original UD2, pág. 22",
    "sourcePage": 22,
    "conceptGroup": "U2-ssl",
    "format": "true-false",
    "optionFeedback": [
      "El nombre histórico mod_ssl es compatible con TLS y no exige utilizar versiones antiguas de SSL.",
      "El nombre del módulo no determina que la conexión use SSL antiguo."
    ],
    "revision": 2,
    "previousVersion": {
      "revision": 1,
      "prompt": "Un administrador afirma que, como el módulo de Apache se llama mod_ssl, las conexiones HTTPS deben utilizar necesariamente las antiguas versiones de SSL. ¿Es correcto?",
      "solution": "Respuesta correcta: falso.\n\nSSL (Secure Sockets Layer) fue un protocolo de protección de comunicaciones. TLS (Transport Layer Security) es su sucesor y el protocolo empleado actualmente por HTTPS (HTTP sobre TLS).\n\nmod_ssl es el módulo de Apache que añade soporte para conexiones HTTPS. Mantiene el nombre histórico SSL, pero permite utilizar TLS; el nombre del módulo no obliga a emplear versiones antiguas de SSL.\n\nRecuerda: las versiones antiguas de SSL están obsoletas. HTTPS suele utilizar el puerto 443 y HTTP el 80. Para configurar HTTPS también hacen falta las directivas correspondientes y el certificado con su clave privada.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correct": [
        1
      ]
    }
  },
  {
    "id": "DES-R19-U2-071",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "order",
    "level": "medio",
    "origin": "temario",
    "prompt": "Un servidor web necesita un certificado digital emitido por una CA (Certification Authority, autoridad de certificación). Ordena los pasos desde la generación de la clave hasta la instalación del certificado.",
    "solution": "Contexto: una CA (Certification Authority, autoridad de certificación) emite y firma certificados digitales para vincular una identidad con una clave pública. La CSR (Certificate Signing Request) es la solicitud de emisión.\n\nOrden correcto\n• 1. Generar y proteger la clave privada del servidor.\n• 2. Crear la CSR, que contiene la clave pública y los datos del dominio.\n• 3. Enviar la CSR a la CA, que verifica la identidad o el control del dominio y firma el certificado.\n• 4. Instalar el certificado emitido en el servidor junto con la clave privada correspondiente.\n\nLa CA no necesita recibir la clave privada del servidor. A diferencia de un certificado autofirmado, uno emitido por una CA de confianza permite al navegador verificar la identidad sin advertencias, si las demás comprobaciones son correctas.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.10. Creación dun certificado dixital — Certificados autofirmados e emitidos por unha CA",
    "reference": "PDF original UD2, pág. 22",
    "sourcePage": 22,
    "conceptGroup": "U2-selfsigned",
    "sequence": [
      "Generar una clave privada en el servidor",
      "Crear una CSR con la clave pública y los datos del dominio",
      "Enviar la CSR a una CA para que verifique y firme",
      "Instalar el certificado emitido en el servidor"
    ]
  },
  {
    "id": "DES-R19-U2-072",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Por qué un navegador puede advertir de un problema de confianza al abrir una web con certificado autofirmado aunque la comunicación esté cifrada?",
    "solution": "Un certificado digital vincula la identidad de un servidor con su clave pública. En un certificado autofirmado, el propio titular lo firma en lugar de una CA de confianza.\n\nCifrado: una conexión TLS con certificado autofirmado puede cifrar el tráfico.\n\nConfianza: el certificado está firmado por su titular y no por una autoridad de certificación reconocida automáticamente por el navegador.\n\nPor eso puede aparecer una advertencia sobre la identidad del servidor, aunque exista cifrado.\n\nEjemplo: en una práctica local con web1.test se puede usar un certificado autofirmado y recibir una advertencia. Cifrar la conexión no demuestra por sí solo que la identidad del servidor haya sido verificada.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "Un certificado autofirmado puede permitir **cifrar** el tráfico con TLS.\nEl navegador puede no confiar automáticamente en su emisor y advertir sobre la **identidad** del servidor.",
    "section": "2.10. Creación dun certificado dixital — Certificados autofirmados e emitidos por unha CA",
    "reference": "PDF original UD2, pág. 22",
    "sourcePage": 22,
    "conceptGroup": "U2-selfsigned"
  },
  {
    "id": "DES-R19-U2-073",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Para obtener un certificado digital, el servidor envía una CSR (Certificate Signing Request, solicitud de firma de certificado) a una CA (autoridad de certificación). ¿Qué información incluye esa solicitud?",
    "solution": "Respuesta correcta: la clave pública y los datos de identificación del solicitante o dominio.\n\nCSR significa Certificate Signing Request (solicitud de firma de certificado). Es el documento que el servidor envía a una CA (autoridad de certificación) para pedir que emita un certificado digital.\n\nLa solicitud contiene información pública y se firma con la clave privada correspondiente para demostrar su posesión, pero no contiene esa clave privada.\n\nPor qué no las demás\n• Los puertos de Apache se configuran mediante Listen, no en la CSR.\n• La clave privada y su posible contraseña deben permanecer protegidas; no se envían a la CA.\n• Las claves simétricas de futuras conexiones TLS se establecen al conectar, no al solicitar el certificado.\n\nLa CA verifica y firma el certificado, que se instala después en el servidor.",
    "options": [
      "Únicamente la configuración de puertos de Apache.",
      "La clave privada del servidor y su contraseña de desbloqueo.",
      "Las claves simétricas de todas las futuras conexiones TLS.",
      "La clave pública y los datos del solicitante o dominio necesarios para la solicitud."
    ],
    "correct": [
      3
    ],
    "code": "",
    "check": "",
    "section": "2.10. Creación dun certificado dixital — Certificados autofirmados e emitidos por unha CA",
    "reference": "PDF original UD2, pág. 22",
    "sourcePage": 22,
    "conceptGroup": "U2-csr",
    "optionFeedback": [
      "Los puertos se configuran en Apache; no constituyen la información de una CSR.",
      "La clave privada y su contraseña no deben enviarse a la CA.",
      "Las claves de futuras sesiones se establecen al conectar, no al solicitar el certificado.",
      "La CSR contiene la clave pública y los datos necesarios para pedir el certificado."
    ]
  },
  {
    "id": "DES-R19-U2-074",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "¿Qué genera este comando? Explica las opciones -x509, -nodes, -days y -newkey, y distingue los dos archivos de salida.",
    "solution": "OpenSSL permite generar claves, solicitudes de certificado (CSR, Certificate Signing Request) y certificados digitales. El comando del ejercicio automatiza la creación de una clave y un certificado autofirmado.\n\nResultado: una clave RSA de 2048 bits y un certificado autofirmado válido durante 365 días.\n\nOpciones\n• -x509: genera el certificado en lugar de una CSR.\n• -nodes: guarda la clave privada sin cifrarla con contraseña.\n• -days: fija la validez.\n• -newkey: genera una clave del tipo y tamaño indicados.\n\nArchivos\n• -keyout: clave privada .key, que debe protegerse.\n• -out: certificado .crt, que puede presentarse al navegador.\n\nEl SAN incluye web1.test y web2.test como nombres del certificado.\n\nSAN (Subject Alternative Name) especifica los dominios válidos. CN (Common Name) identifica el nombre común, pero no sustituye al SAN para validar los nombres del servidor.",
    "options": [],
    "correct": [],
    "code": "openssl req -x509 -nodes -days 365 \\\n    -newkey rsa:2048 \\\n    -keyout /etc/ssl/private/apache-https.key \\\n    -out /etc/ssl/certs/apache-https.crt \\\n    -subj \"/CN=web1.test\" \\\n    -addext \"subjectAltName=DNS:web1.test,DNS:web2.test\"",
    "check": "Genera una clave **RSA de 2048 bits** y un certificado **autofirmado de 365 días**.\n`-x509` solicita certificado, `-nodes` deja la clave sin contraseña, `-days` fija la validez y `-newkey` crea la clave.\n`-keyout` guarda la clave privada y `-out` el certificado público.\nEl SAN incluye web1.test y web2.test como identidades; hay que proteger el archivo de clave privada.",
    "section": "2.10. Creación dun certificado dixital — OpenSSL",
    "reference": "PDF original UD2, págs. 22-24",
    "sourcePage": 22,
    "conceptGroup": "U2-openssl"
  },
  {
    "id": "DES-R19-U2-075",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "OpenSSL permite generar claves y certificados. Relaciona cada opción de openssl req con su función al generar una clave privada y un certificado autofirmado.",
    "solution": "Contexto: OpenSSL es una herramienta para generar claves criptográficas, solicitudes de certificado y certificados digitales. openssl req puede crear una CSR o, con -x509, un certificado autofirmado.\n\nOpciones y función\n• -x509: genera directamente un certificado autofirmado en lugar de una CSR.\n• -nodes: guarda la clave privada sin cifrarla con contraseña; hay que proteger el archivo.\n• -days 365: fija una validez de 365 días.\n• -newkey rsa:2048: crea una clave RSA de 2048 bits.\n• -keyout: indica la ruta de salida de la clave privada (.key).\n• -out: indica la ruta de salida del certificado (.crt).\n\nOtros argumentos del temario: -subj establece datos del titular, y -addext permite añadir extensiones como subjectAltName (SAN), donde se indican los dominios válidos. Un certificado autofirmado no está avalado por una CA de confianza.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.10. Creación dun certificado dixital — OpenSSL",
    "reference": "PDF original UD2, pág. 23",
    "sourcePage": 23,
    "conceptGroup": "U2-openssl",
    "pairs": [
      {
        "left": "-x509",
        "right": "Generar directamente un certificado autofirmado"
      },
      {
        "left": "-nodes",
        "right": "Guardar la clave privada sin contraseña de cifrado"
      },
      {
        "left": "-days 365",
        "right": "Establecer la validez durante 365 días"
      },
      {
        "left": "-newkey rsa:2048",
        "right": "Generar una nueva clave RSA de 2048 bits"
      },
      {
        "left": "-keyout",
        "right": "Ruta de salida de la clave privada"
      },
      {
        "left": "-out",
        "right": "Ruta de salida del certificado"
      }
    ]
  },
  {
    "id": "DES-R19-U2-076",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "Un administrador encuentra estas dos opciones. ¿Qué riesgo debe tener en cuenta al almacenar el archivo indicado por -keyout?",
    "solution": "OpenSSL puede proteger una clave privada mediante contraseña. La opción -nodes evita ese cifrado del archivo de clave.\n\n-nodes hace que la clave privada se guarde sin protección por contraseña.\n\nApache puede utilizarla sin pedir una contraseña al arrancar, pero quien obtenga acceso al archivo podría utilizarla.\n\nPor tanto, debe restringirse su acceso y evitar publicarlo. -keyout señala el archivo de la clave privada, no el certificado público.\n\nEsto no significa que HTTPS deje de cifrar la comunicación; afecta a cómo se guarda la clave privada. En las prácticas facilita el arranque de Apache, pero exige proteger los permisos del fichero.",
    "options": [],
    "correct": [],
    "code": "-nodes -keyout /etc/ssl/private/apache-https.key",
    "check": "`-nodes` guarda la **clave privada sin cifrado por contraseña**.\nQuien consiga el archivo podría usarla: hay que restringir sus permisos y evitar publicarlo.\nLa opción afecta al almacenamiento de la clave, no desactiva el cifrado de la conexión HTTPS.",
    "section": "2.10. Creación dun certificado dixital — OpenSSL",
    "reference": "PDF original UD2, pág. 23",
    "sourcePage": 23,
    "conceptGroup": "U2-nodes",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-077",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "El certificado contiene estas identidades y se utiliza para web1.test y web2.test. ¿Qué extensión permite incluir ambos nombres? ¿Qué ocurriría al solicitar web3.test si no existe ninguna otra identidad válida para él?",
    "solution": "Un certificado digital identifica al servidor mediante nombres asociados a una clave pública. El navegador compara el nombre solicitado con las identidades válidas del certificado.\n\nSAN (subjectAltName): incluye los nombres web1.test y web2.test.\n\nweb3.test: no está incluido, por lo que fallaría la validación de identidad del dominio.\n\nEl CN por sí solo no es suficiente para validar los nombres. Un certificado autofirmado puede además generar una advertencia de confianza aunque los nombres coincidan.\n\nCN significa Common Name (nombre común) y SAN significa Subject Alternative Name (nombre alternativo del sujeto). SAN permite indicar varios nombres, por ejemplo web1.test y web2.test, en un mismo certificado.",
    "options": [],
    "correct": [],
    "code": "-subj \"/CN=web1.test\"\n-addext \"subjectAltName=DNS:web1.test,DNS:web2.test\"",
    "check": "**SAN** incluye las identidades web1.test y web2.test.\nweb3.test no coincide con ninguna identidad indicada y falla la validación de nombre.\nEl certificado puede presentar además un problema de confianza independiente si es autofirmado.",
    "section": "2.10. Creación dun certificado dixital — CN, SAN e ficheiros",
    "reference": "PDF original UD2, pág. 24",
    "sourcePage": 24,
    "conceptGroup": "U2-san",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-078",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué diferencia existe entre el archivo apache-https.key y apache-https.crt? ¿Cuál puede presentar Apache a los navegadores?",
    "solution": "Para HTTPS, el servidor necesita un certificado digital y la clave privada correspondiente. Son dos archivos que cumplen funciones diferentes.\n\napache-https.key: clave privada del servidor. Se conserva en secreto y con permisos adecuados.\n\napache-https.crt: certificado digital con clave pública y datos de identidad. Apache lo presenta a los navegadores.\n\nEl navegador no necesita recibir la clave privada para establecer una conexión HTTPS.\n\nEl certificado permite verificar la identidad y la clave pública asociada. La clave privada permite demostrar su posesión sin enviarla al navegador. No publiques el fichero .key.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "El archivo **.key** contiene la clave privada y debe permanecer secreto.\nEl archivo **.crt** es el certificado con clave pública e identidad que Apache puede presentar al navegador.",
    "section": "2.10. Creación dun certificado dixital — CN, SAN e ficheiros",
    "reference": "PDF original UD2, pág. 24",
    "sourcePage": 24,
    "conceptGroup": "U2-key-cert",
    "comparison": {
      "headers": [
        "Archivo",
        "Contenido",
        "Tratamiento"
      ],
      "rows": [
        [
          ".key",
          "Clave privada.",
          "Secreta y protegida mediante permisos."
        ],
        [
          ".crt",
          "Certificado con clave pública e identidad.",
          "Puede presentarse al navegador."
        ]
      ]
    }
  },
  {
    "id": "DES-R19-U2-079",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "order",
    "level": "medio",
    "origin": "temario",
    "prompt": "Ordena el intercambio simplificado de HTTP Basic cuando el cliente aún no ha enviado credenciales.",
    "solution": "HTTP Basic es un mecanismo de autenticación con nombre de usuario y contraseña definido por HTTP.\n\nLa respuesta 401 plantea el desafío de autenticación mediante WWW-Authenticate.\n\nEl navegador responde enviando Authorization con las credenciales codificadas.\n\nEl servidor verifica los datos mediante el proveedor configurado y aplica las reglas de acceso.\n\nLa codificación Base64 de las credenciales es reversible, no es cifrado. Por eso debe utilizarse HTTPS para proteger el transporte. El proveedor puede ser un fichero local o LDAP sin cambiar el intercambio con el navegador.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.11. Autenticación e control de acceso — HTTP Basic",
    "reference": "PDF original UD2, pág. 25",
    "sourcePage": 25,
    "conceptGroup": "U2-basic",
    "sequence": [
      "El navegador solicita el recurso protegido",
      "Apache responde 401 con la cabecera WWW-Authenticate",
      "El navegador obtiene las credenciales y envía Authorization con el esquema Basic",
      "Apache verifica las credenciales con el proveedor configurado"
    ]
  },
  {
    "id": "DES-R19-U2-080",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué papel cumplen WWW-Authenticate y Authorization en HTTP Basic? Indica cuál envía el servidor y cuál el cliente.",
    "solution": "HTTP Basic permite solicitar y enviar credenciales dentro del intercambio HTTP entre el navegador y Apache.\n\nWWW-Authenticate: cabecera de respuesta del servidor, normalmente acompañada de un 401, que indica el mecanismo de autenticación solicitado.\n\nAuthorization: cabecera de petición del cliente que incluye las credenciales con el esquema Basic.\n\nNo son intercambiables: una solicita autenticación y la otra aporta las credenciales.\n\nEjemplo: una primera solicitud a /privado puede recibir 401 con WWW-Authenticate. La siguiente petición incluye Authorization: Basic seguido del valor codificado en Base64. HTTPS protege ese valor durante el transporte.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**WWW-Authenticate** lo envía el servidor para solicitar autenticación, normalmente con 401.\n**Authorization** lo envía el cliente para aportar credenciales Basic codificadas en Base64.\nLas cabeceras no son intercambiables y Base64 no cifra: HTTPS protege el transporte.",
    "section": "2.11. Autenticación e control de acceso — HTTP Basic",
    "reference": "PDF original UD2, pág. 25",
    "sourcePage": 25,
    "conceptGroup": "U2-basic"
  },
  {
    "id": "DES-R19-U2-081",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Un administrador utiliza HTTP Basic, un mecanismo de autenticación con usuario y contraseña. Afirma que las credenciales están protegidas porque Base64 las cifra antes de enviarlas. ¿Es correcto?",
    "solution": "Respuesta correcta: falso.\n\nHTTP Basic es un mecanismo de autenticación HTTP mediante nombre de usuario y contraseña. Cuando Apache protege un recurso, responde con 401 Unauthorized y la cabecera WWW-Authenticate para solicitar credenciales.\n\nEl navegador envía las credenciales en Authorization con el esquema Basic, codificadas en Base64.\n\nBase64 es una codificación que representa datos mediante caracteres de texto y puede revertirse sin una clave secreta. No es cifrado: quien obtenga ese valor puede recuperar las credenciales.\n\nPor eso se utiliza HTTPS, que mediante TLS cifra la comunicación durante el transporte. Basic define cómo se envían las credenciales; el proveedor de autenticación determina cómo las comprueba Apache.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": [
      1
    ],
    "code": "",
    "check": "",
    "section": "2.11. Autenticación e control de acceso — HTTP Basic",
    "reference": "PDF original UD2, pág. 25",
    "sourcePage": 25,
    "conceptGroup": "U2-basic",
    "format": "true-false",
    "optionFeedback": [
      "Base64 se puede revertir sin una clave secreta y no proporciona cifrado.",
      "HTTP Basic codifica las credenciales; HTTPS/TLS protege su transporte."
    ]
  },
  {
    "id": "DES-R19-U2-082",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Una web protegida con HTTP Basic verifica las credenciales en un fichero local. Si Apache pasa a consultarlas en un servidor LDAP (Lightweight Directory Access Protocol), ¿qué cambia en el proceso de autenticación?",
    "solution": "Respuesta correcta: cambia la fuente donde Apache verifica las credenciales, no el mecanismo HTTP Basic.\n\nHTTP Basic es un mecanismo de autenticación entre navegador y servidor. Apache solicita credenciales con WWW-Authenticate y el navegador las envía mediante Authorization, codificadas en Base64.\n\nCon fichero local, Apache puede comprobar las credenciales en un archivo .htpasswd. Con LDAP (Lightweight Directory Access Protocol), consulta un servicio de directorio centralizado.\n\nPor qué no las demás\n• Authorization sigue utilizándose: LDAP no sustituye el intercambio HTTP entre navegador y Apache.\n• El navegador no se conecta directamente al puerto LDAP; Apache realiza esa consulta.\n• Base64 sigue siendo codificación reversible. HTTPS protege las credenciales durante el transporte.\n\nEl proveedor cambia el lugar de verificación, no el modo en que el navegador inicia sesión.",
    "options": [
      "La fuente de verificación de las credenciales; el intercambio HTTP Basic con el navegador sigue siendo el mismo.",
      "Authorization deja de utilizarse y se sustituye por el certificado del servidor LDAP.",
      "El navegador debe conectarse directamente al puerto LDAP.",
      "Base64 pasa automáticamente a cifrar la contraseña."
    ],
    "correct": [
      0
    ],
    "code": "",
    "check": "",
    "section": "2.11. Autenticación e control de acceso — HTTP Basic",
    "reference": "PDF original UD2, pág. 25",
    "sourcePage": 25,
    "conceptGroup": "U2-provider",
    "optionFeedback": [
      "Cambia dónde consulta Apache las credenciales, manteniendo el mecanismo Basic con el navegador.",
      "Authorization sigue transportando credenciales Basic; LDAP no la sustituye por un certificado.",
      "Apache consulta LDAP: el navegador sigue comunicándose con el servidor web.",
      "Cambiar de proveedor no transforma Base64 en cifrado."
    ]
  },
  {
    "id": "DES-R19-U2-083",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué es LDAP y qué ventaja ofrece utilizarlo para autenticar usuarios de varias aplicaciones?",
    "solution": "LDAP significa Lightweight Directory Access Protocol (protocolo ligero de acceso a directorios).\n\nLDAP es un protocolo de acceso a un directorio que permite almacenar, organizar y consultar información jerárquica y centralizada.\n\nUn servicio de directorio puede gestionar usuarios, grupos y otros datos de acceso.\n\nDistintas aplicaciones pueden consultar la misma fuente de identidad en vez de mantener cada una una lista independiente. OpenLDAP y Active Directory son ejemplos del temario.\n\nEjemplo: varias aplicaciones pueden consultar un mismo directorio de usuarios y grupos, evitando mantener cuentas independientes en cada una. OpenLDAP implementa un servicio de directorio; LDAP es el protocolo.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**LDAP** significa Lightweight Directory Access Protocol, protocolo ligero de acceso a directorios.\nPermite consultar una fuente centralizada y jerárquica de usuarios y grupos.\nVarias aplicaciones pueden verificar identidades en la misma fuente sin duplicar sus listas de cuentas.",
    "section": "2.11. Autenticación e control de acceso — LDAP",
    "reference": "PDF original UD2, pág. 26",
    "sourcePage": 26,
    "conceptGroup": "U2-ldap-intro"
  },
  {
    "id": "DES-R19-U2-084",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Explica la diferencia entre autenticación y autorización en Apache. Describe un caso en el que un usuario se autentique correctamente pero no obtenga acceso al recurso.",
    "solution": "Autenticación: verifica la identidad del usuario, por ejemplo comprobando su contraseña en un fichero o en LDAP.\n\nAutorización: decide si esa identidad o petición cumple las condiciones de acceso al recurso.\n\nEjemplo: si Apache exige Require user ana, Pedro puede tener credenciales válidas y quedar autenticado, pero no satisface la regla de autorización.\n\nIdentificarse correctamente no concede acceso a todos los recursos.\n\nEn Apache, AuthBasicProvider indica la fuente de verificación de credenciales, mientras Require expresa la condición de autorización. Esta diferencia explica por qué una contraseña correcta no garantiza acceso a todos los recursos.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "La **autenticación** comprueba quién es el usuario; la **autorización** decide si puede acceder.\nUn usuario puede tener contraseña válida y no cumplir una regla como `Require user ana`.",
    "section": "2.11. Autenticación e control de acceso — Directivas de autorización: Require",
    "reference": "PDF original UD2, pág. 27",
    "sourcePage": 27,
    "conceptGroup": "U2-auth-vs-authz"
  },
  {
    "id": "DES-R19-U2-085",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "¿Qué usuarios pueden satisfacer esta configuración y dónde se verifican sus credenciales? Explica el papel de AuthType, AuthName y Require.",
    "solution": "HTTP Basic define cómo el navegador entrega credenciales. Apache puede separar el mecanismo de autenticación, el proveedor que verifica y las reglas de autorización.\n\nMecanismo\n• AuthType Basic: selecciona HTTP Basic.\n• AuthName: identifica el ámbito de autenticación o zona protegida.\n\nProveedor\n• AuthBasicProvider file: utiliza un fichero para verificar credenciales.\n• AuthUserFile: indica la ruta de ese fichero.\n\nAutorización\n• Require valid-user: permite el acceso a cualquier usuario correctamente autenticado mediante ese proveedor, si se cumplen las demás condiciones.\n\nNo exige un grupo concreto.\n\nEjemplo: un usuario presente en .htpasswd y con contraseña correcta cumple valid-user. Si se cambiara a Require user ana, solo Ana cumpliría esa nueva condición.",
    "options": [],
    "correct": [],
    "code": "<Directory /var/www/html/privado>\n    AuthType Basic\n    AuthName \"Zona privada\"\n    AuthBasicProvider file\n    AuthUserFile /etc/apache2/.htpasswd\n    Require valid-user\n</Directory>",
    "check": "**AuthType Basic** selecciona el mecanismo; **AuthName** identifica el ámbito protegido.\n**file** y AuthUserFile indican que las credenciales se verifican en `/etc/apache2/.htpasswd`.\n`Require valid-user` admite cualquier usuario correctamente autenticado por ese proveedor, sin exigir un grupo concreto.",
    "section": "2.11. Autenticación e control de acceso — Directivas de autorización: Require",
    "reference": "PDF original UD2, pág. 27",
    "sourcePage": 27,
    "conceptGroup": "U2-auth-vs-authz"
  },
  {
    "id": "DES-R19-U2-086",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "Ana y Luis tienen credenciales válidas en el proveedor configurado. ¿Cuál de los dos cumple la regla de autorización? ¿Cambiaría si se usase Require valid-user?",
    "solution": "Require es una directiva de autorización, distinta del proveedor que comprueba las credenciales.\n\nRequire user ana: solo Ana cumple esta regla, aunque Luis tenga también credenciales válidas. Luis puede estar autenticado pero no autorizado.\n\nRequire valid-user: permitiría el acceso a ambos usuarios correctamente autenticados, si no intervienen otros requisitos.\n\nCambia la autorización, no el mecanismo que verifica las contraseñas.\n\nEjemplo: una misma cuenta puede autenticarse en Apache y tener acceso a una zona común, pero no a una zona reservada exclusivamente a Ana.",
    "options": [],
    "correct": [],
    "code": "Require user ana",
    "check": "`Require user ana` admite a **Ana**, pero no a Luis aunque ambos tengan credenciales válidas.\n`Require valid-user` permitiría a ambos satisfacer la regla; cambia la autorización, no la comprobación de contraseña.",
    "section": "2.11. Autenticación e control de acceso — Directivas de autorización: Require",
    "reference": "PDF original UD2, pág. 27",
    "sourcePage": 27,
    "conceptGroup": "U2-require-user",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-087",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "Se ha configurado este requisito. Suponiendo que el proveedor de grupos está correctamente configurado, ¿basta con tener una contraseña válida para acceder?",
    "solution": "Require group selecciona usuarios que pertenecen a un grupo, a diferencia de Require user, que selecciona identidades concretas.\n\nNo.\n\nEl usuario debe estar autenticado y pertenecer al grupo administradores que consulta la configuración de autorización.\n\nTener credenciales válidas no garantiza la pertenencia al grupo.\n\nRequire valid-user sería una condición menos específica.\n\nEl proveedor de autenticación verifica la contraseña; la configuración de grupos permite comprobar la pertenencia. Deben satisfacerse ambas condiciones según el ejemplo.",
    "options": [],
    "correct": [],
    "code": "Require group administradores",
    "check": "**No basta** una contraseña válida: también hay que pertenecer al grupo administradores.\nEl proveedor de autenticación verifica credenciales y la configuración de autorización comprueba la pertenencia al grupo.",
    "section": "2.11. Autenticación e control de acceso — Directivas de autorización: Require",
    "reference": "PDF original UD2, pág. 27",
    "sourcePage": 27,
    "conceptGroup": "U2-require-group",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-088",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "¿Qué clientes cumplen esta condición? Compara 192.168.1.35 y 192.168.2.35 y explica si la regla exige un nombre de usuario.",
    "solution": "Require ip es una regla de autorización que utiliza la dirección IP del cliente. El prefijo /24 del ejemplo identifica una red de direcciones IPv4.\n\n192.168.1.35: pertenece a la red 192.168.1.0/24 y satisface la regla.\n\n192.168.2.35: pertenece a otra red y no satisface la regla.\n\nRequire ip autoriza por dirección IP. No exige por sí misma un nombre de usuario ni una contraseña; pueden existir condiciones adicionales.\n\nA diferencia de Require valid-user, esta condición no pide por sí misma credenciales. Es posible controlar el acceso por red sin utilizar un usuario y contraseña.",
    "options": [],
    "correct": [],
    "code": "Require ip 192.168.1.0/24",
    "check": "**192.168.1.35** pertenece a 192.168.1.0/24 y cumple la condición; 192.168.2.35 no.\nLa regla autoriza por dirección IP y no exige por sí misma un usuario ni una contraseña.",
    "section": "2.11. Autenticación e control de acceso — Directivas de autorización: Require",
    "reference": "PDF original UD2, pág. 27",
    "sourcePage": 27,
    "conceptGroup": "U2-require-ip",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-089",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "Apache puede autorizar o denegar el acceso a un recurso según diferentes condiciones. Relaciona cada regla Require con la condición que establece.",
    "solution": "Contexto: Require es una directiva de autorización de Apache. La autenticación comprueba quién es el usuario; la autorización decide si puede acceder al recurso.\n\nReglas y efecto\n• Require all granted: permite el acceso a cualquier cliente.\n• Require all denied: deniega el acceso a todos.\n• Require valid-user: exige un usuario autenticado correctamente.\n• Require user ana: exige que el usuario autenticado sea ana.\n• Require group administradores: exige pertenecer a ese grupo.\n• Require ip 192.168.1.0/24: exige que la dirección IP del cliente pertenezca a esa red.\n\nEjemplo: en una zona privada, si Ana y Luis tienen credenciales correctas, valid-user permite a ambos satisfacer la regla; user ana solo a Ana. AuthBasicProvider indica cómo verificar las credenciales, no quién está autorizado.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.11. Autenticación e control de acceso — Directivas de autorización: Require",
    "reference": "PDF original UD2, pág. 27",
    "sourcePage": 27,
    "conceptGroup": "U2-auth-vs-authz",
    "pairs": [
      {
        "left": "Require all granted",
        "right": "Permitir el acceso a cualquier cliente"
      },
      {
        "left": "Require all denied",
        "right": "Denegar el acceso a todos"
      },
      {
        "left": "Require valid-user",
        "right": "Usuario autenticado correctamente"
      },
      {
        "left": "Require user ana",
        "right": "Identidad concreta ana"
      },
      {
        "left": "Require group administradores",
        "right": "Pertenencia al grupo indicado"
      },
      {
        "left": "Require ip 192.168.1.0/24",
        "right": "Dirección IP de la red indicada"
      }
    ]
  },
  {
    "id": "DES-R19-U2-090",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "¿A qué métodos se aplica la denegación de este bloque? Explica qué puede deducirse sobre POST y DELETE sin conocer las demás reglas.",
    "solution": "Limit delimita qué métodos HTTP quedan afectados por las directivas de autorización escritas en el bloque. GET y POST son métodos de solicitud.\n\nGET y POST: la regla los deniega expresamente.\n\nDELETE: queda fuera de esta regla; su acceso depende de las demás directivas y del soporte del método.\n\nLimit delimita métodos HTTP, no solicita credenciales.\n\nMatiz técnico: Apache trata HEAD junto con GET dentro de Limit.\n\nUna regla de denegación solo dice qué queda prohibido dentro de su ámbito: no autoriza automáticamente todos los demás métodos. Esa distinción evita confundir Limit con LimitExcept.",
    "options": [],
    "correct": [],
    "code": "<Directory /var/www/html>\n    <Limit GET POST>\n        Require all denied\n    </Limit>\n</Directory>",
    "check": "La denegación se aplica a **GET y POST**; Apache trata HEAD junto con GET en este bloque.\n**DELETE** queda fuera de esta regla y depende de otras restricciones y del soporte del método.\nLimit delimita métodos, no verifica identidades ni autoriza automáticamente el resto.",
    "section": "2.11. Autenticación e control de acceso — Control segundo o método HTTP",
    "reference": "PDF original UD2, pág. 28",
    "sourcePage": 28,
    "conceptGroup": "U2-limit",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-091",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "¿Qué diferencia introduce LimitExcept respecto al bloque Limit? Indica si esta regla deniega POST y PUT.",
    "solution": "LimitExcept se utiliza para aplicar una regla a los métodos que no aparecen en la lista de excepciones.\n\nPOST: está expresamente excluido de esta regla de denegación.\n\nPUT: no está en la lista de excepciones, por lo que la regla lo deniega.\n\nLimit aplica las directivas a los métodos indicados; LimitExcept las aplica a los demás. Que POST esté fuera de la denegación no garantiza acceso si hay otras restricciones.\n\nEjemplo: si la lista es GET POST y la regla es Require all denied, PUT queda denegado por ese bloque. POST no se deniega por ese bloque, aunque podrían existir otros requisitos.",
    "options": [],
    "correct": [],
    "code": "<Directory /var/www/html>\n    <LimitExcept GET POST>\n        Require all denied\n    </LimitExcept>\n</Directory>",
    "check": "**POST** está excluido de esta regla de denegación; **PUT** sí queda denegado.\nLimitExcept aplica su contenido a los métodos no enumerados; otras reglas pueden seguir restringiendo POST.",
    "section": "2.11. Autenticación e control de acceso — Control segundo o método HTTP",
    "reference": "PDF original UD2, pág. 28",
    "sourcePage": 28,
    "conceptGroup": "U2-limit",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-092",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué diferencia existe entre Limit y LimitExcept? ¿Son por sí mismas mecanismos de autenticación?",
    "solution": "Limit delimita las directivas de autorización a los métodos HTTP enumerados; LimitExcept aplica las directivas a los métodos que no están enumerados.\n\nPor sí mismas no verifican identidades ni piden credenciales: determinan a qué métodos se aplican las reglas contenidas.\n\nEjemplo: Limit GET POST con Require all denied deniega esos métodos (HEAD se trata junto a GET). LimitExcept GET POST con la misma regla deniega los métodos restantes. El mecanismo de autenticación se configura por separado.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**Limit** aplica sus reglas a los métodos enumerados; **LimitExcept**, a los demás.\nNo son mecanismos de autenticación: delimitan el alcance de las reglas contenidas.",
    "section": "2.11. Autenticación e control de acceso — Control segundo o método HTTP",
    "reference": "PDF original UD2, pág. 28",
    "sourcePage": 28,
    "conceptGroup": "U2-limit",
    "comparison": {
      "headers": [
        "Bloque",
        "Aplica sus reglas a"
      ],
      "rows": [
        [
          "Limit GET POST",
          "Los métodos enumerados; HEAD se trata junto con GET."
        ],
        [
          "LimitExcept GET POST",
          "Los métodos que no están en la lista de excepciones."
        ]
      ]
    }
  },
  {
    "id": "DES-R19-U2-093",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Diferencia el access log y el error log de Apache. Indica qué directiva permite configurar cada uno.",
    "solution": "Un log es un registro de la actividad del servidor que permite investigar incidencias y analizar el uso de los sitios web.\n\nAccess log (CustomLog): registra solicitudes HTTP y respuestas, con campos como cliente, recurso y estado.\n\nError log (ErrorLog): registra errores y avisos del servidor.\n\nLos dos ayudan a investigar problemas desde perspectivas diferentes.\n\nEjemplo: para saber qué URL recibió un 404 se consulta el access log; para investigar avisos de funcionamiento o configuración se consulta el error log. LogFormat define los campos del registro de acceso.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "El **access log**, configurado con CustomLog, registra solicitudes y sus respuestas.\nEl **error log**, configurado con ErrorLog, registra errores y avisos; LogFormat define campos del registro de acceso.",
    "section": "2.12. Xestión de rexistros (logs) — Configuración dos rexistros",
    "reference": "PDF original UD2, pág. 29",
    "sourcePage": 29,
    "conceptGroup": "U2-logs",
    "comparison": {
      "headers": [
        "Registro",
        "Directiva",
        "Información"
      ],
      "rows": [
        [
          "Accesos",
          "CustomLog; campos definidos por LogFormat.",
          "Solicitudes y respuestas."
        ],
        [
          "Errores",
          "ErrorLog.",
          "Errores y avisos del servidor."
        ]
      ]
    }
  },
  {
    "id": "DES-R19-U2-094",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "¿Dónde quedan registradas las solicitudes de este sitio y qué función desempeña combined? ¿Qué información guarda ErrorLog?",
    "solution": "Apache puede registrar la actividad de cada VirtualHost en archivos distintos. APACHE_LOG_DIR es una variable de entorno que señala el directorio de registros.\n\nCustomLog: guarda las solicitudes en web1-access.log, dentro de APACHE_LOG_DIR.\n\ncombined: identifica el formato de registro definido con LogFormat y determina los campos escritos.\n\nErrorLog: guarda los errores y avisos en web1-error.log. No establece el formato del registro de accesos.\n\nCustomLog combina el destino y el formato elegido. LogFormat define previamente combined. ErrorLog tiene otra finalidad: guardar avisos y errores, no enumerar todas las solicitudes.",
    "options": [],
    "correct": [],
    "code": "ErrorLog ${APACHE_LOG_DIR}/web1-error.log\nCustomLog ${APACHE_LOG_DIR}/web1-access.log combined",
    "check": "Las solicitudes se escriben en **web1-access.log**, bajo APACHE_LOG_DIR.\n**combined** selecciona el formato definido mediante LogFormat.\n**ErrorLog** escribe errores y avisos en web1-error.log, no define los campos del registro de accesos.",
    "section": "2.12. Xestión de rexistros (logs) — Configuración dos rexistros",
    "reference": "PDF original UD2, pág. 29",
    "sourcePage": 29,
    "conceptGroup": "U2-logs",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-095",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Apache registra las peticiones HTTP en archivos de acceso. ¿Qué funciones complementarias cumplen LogFormat y CustomLog al configurar esos registros?",
    "solution": "Respuesta correcta: LogFormat define los campos y puede dar un nombre al formato; CustomLog indica dónde se guarda el registro de accesos y qué formato se usa.\n\nUn log es un registro de la actividad del servidor. El access log registra solicitudes y respuestas; el error log registra errores y avisos.\n\nEjemplo: LogFormat define el formato combined con campos como IP, petición, estado HTTP y navegador. CustomLog ${APACHE_LOG_DIR}/web1-ssl-access.log combined guarda los accesos de ese sitio usando dicho formato.\n\nPor qué no las demás\n• ErrorLog indica dónde se guardan los errores; LogFormat no activa el registro de errores.\n• CustomLog no modifica el código HTTP que recibe el cliente.\n• LogFormat no selecciona el sitio virtual. Ambas directivas cumplen funciones complementarias, no equivalentes.",
    "options": [
      "LogFormat activa el registro de errores y CustomLog cambia el código HTTP.",
      "LogFormat define los campos y puede asignar un nombre al formato; CustomLog selecciona el archivo de acceso y el formato que se utiliza.",
      "CustomLog define únicamente los campos y LogFormat selecciona el sitio virtual.",
      "Las dos directivas son equivalentes y solo cambian el nombre del fichero."
    ],
    "correct": [
      1
    ],
    "code": "",
    "check": "",
    "section": "2.12. Xestión de rexistros (logs) — Configuración dos rexistros",
    "reference": "PDF original UD2, pág. 29",
    "sourcePage": 29,
    "conceptGroup": "U2-logformat",
    "optionFeedback": [
      "ErrorLog configura los errores y CustomLog no modifica el estado HTTP.",
      "LogFormat define la estructura; CustomLog selecciona destino y formato del registro de acceso.",
      "Intercambia las responsabilidades y atribuye a LogFormat la selección de sitios.",
      "Son complementarias: definir campos y elegir el archivo no es la misma tarea."
    ]
  },
  {
    "id": "DES-R19-U2-096",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "Apache utiliza el formato combined para registrar las peticiones HTTP recibidas. Relaciona cada especificador del formato con el dato que guarda en el registro.",
    "solution": "Contexto: combined es un formato de registro de accesos de Apache. Se define con LogFormat en apache2.conf y se puede seleccionar con CustomLog en la configuración del sitio virtual.\n\nCampos y significado\n• %h: dirección IP o nombre del cliente.\n• %l: identidad del cliente mediante identd; normalmente aparece un guion.\n• %u: nombre del usuario autenticado, si consta.\n• %t: fecha y hora de la solicitud.\n• %r: método, recurso y versión HTTP de la petición.\n• %>s: código de estado final enviado, por ejemplo 200, 401 o 404.\n• %O: bytes enviados, incluidas las cabeceras HTTP.\n• %{Referer}i: página de procedencia, si se proporciona.\n• %{User-Agent}i: información del navegador o cliente.\n\nEjemplo: GET /index.html HTTP/1.1 en %r indica qué se pidió; 200 en %>s indica el resultado. Un guion indica normalmente que el campo no dispone de información. IP y usuario autenticado son datos distintos.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.12. Xestión de rexistros (logs) — Campos do formato combined",
    "reference": "PDF original UD2, pág. 30",
    "sourcePage": 30,
    "conceptGroup": "U2-log-fields",
    "pairs": [
      {
        "left": "%h",
        "right": "Dirección IP o nombre del cliente"
      },
      {
        "left": "%u",
        "right": "Usuario autenticado, si existe"
      },
      {
        "left": "%r",
        "right": "Método, recurso y versión HTTP de la solicitud"
      },
      {
        "left": "%>s",
        "right": "Código HTTP final enviado al cliente"
      },
      {
        "left": "%O",
        "right": "Bytes enviados, incluidas las cabeceras HTTP"
      }
    ]
  },
  {
    "id": "DES-R19-U2-097",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Interpreta esta línea de registro de accesos en un formato combined que utiliza %O para el tamaño: identifica cliente, usuario autenticado, método, recurso, versión HTTP, estado y bytes enviados.",
    "solution": "combined es un formato de access log. El orden de los campos se define mediante LogFormat; en el formato de los apuntes se utiliza %O para contar los bytes enviados.\n\nCliente: 192.168.1.25.\n\nUsuario autenticado: ana. El campo identd aparece como un guion.\n\nPetición\n• Método: GET.\n• Recurso: /privado/index.html.\n• Versión: HTTP/1.1.\n\nRespuesta\n• Estado: 200 (correcta).\n• Bytes enviados: 1240, incluidas las cabeceras HTTP.\n\nReferer: no consta.\n\nUser-Agent: Mozilla/5.0.\n\nEl estado 200 indica que la petición se atendió correctamente. El nombre ana indica la identidad registrada; no debe confundirse con la IP del cliente ni con User-Agent, que describe el software cliente.",
    "options": [],
    "correct": [],
    "code": "192.168.1.25 - ana [28/Nov/2026:12:30:00 +0100] \"GET /privado/index.html HTTP/1.1\" 200 1240 \"-\" \"Mozilla/5.0\"",
    "check": "**Cliente:** 192.168.1.25; **usuario autenticado:** ana.\n**Petición:** GET a /privado/index.html usando HTTP/1.1.\n**Respuesta:** estado 200 y 1240 bytes enviados, incluidas cabeceras por utilizar `%O`.",
    "section": "2.12. Xestión de rexistros (logs) — Campos do formato combined",
    "reference": "PDF original UD2, pág. 30",
    "sourcePage": 30,
    "conceptGroup": "U2-log-case200"
  },
  {
    "id": "DES-R19-U2-098",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Compara las dos líneas de registro. ¿Qué diferencia indican los estados HTTP y el campo de usuario?",
    "solution": "En un registro combined, %u identifica al usuario registrado y %>s indica el código HTTP final de la respuesta.\n\nPrimera línea: estado 401; no consta un usuario autenticado en %u. Indica una necesidad o fallo de autenticación.\n\nSegunda línea: estado 200 y usuario ana; es una petición atendida correctamente.\n\nEs compatible con un desafío Basic seguido de autenticación correcta, aunque los registros por sí solos no prueban toda la secuencia de autenticación.\n\nEn HTTP Basic, una solicitud sin credenciales válidas puede recibir 401; después de enviarlas, una solicitud autorizada puede recibir 200. Sin embargo, para reconstruir una secuencia exacta se necesita más contexto que dos líneas aisladas.",
    "options": [],
    "correct": [],
    "code": "192.168.1.25 - - [28/Nov/2026:12:30:00 +0100] \"GET /privado/ HTTP/1.1\" 401 430 \"-\" \"Mozilla/5.0\"\n192.168.1.25 - ana [28/Nov/2026:12:30:05 +0100] \"GET /privado/ HTTP/1.1\" 200 1240 \"-\" \"Mozilla/5.0\"",
    "check": "La primera solicitud tiene **401** y no registra usuario autenticado.\nLa segunda tiene **200** y registra al usuario **ana**.\nEs compatible con un desafío seguido de acceso correcto, pero dos líneas no demuestran por sí solas toda la secuencia.",
    "section": "2.12. Xestión de rexistros (logs) — Campos do formato combined",
    "reference": "PDF original UD2, pág. 30",
    "sourcePage": 30,
    "conceptGroup": "U2-log-case401"
  },
  {
    "id": "DES-R19-U2-099",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué información aportan Referer y User-Agent al analizar un registro de accesos? ¿Qué significa un guion si no hay información?",
    "solution": "Las cabeceras HTTP contienen información adicional sobre la solicitud o la respuesta. El formato combined puede guardar algunas cabeceras de petición en el registro.\n\nReferer: indica la página desde la que se llegó al recurso, si el cliente proporciona esa cabecera.\n\nUser-Agent: contiene información declarada por el navegador u otro cliente.\n\nUn guion suele indicar que no se dispone del dato. Estas cabeceras no constituyen por sí solas una identificación fiable del usuario.\n\nEjemplo: Referer puede señalar la página desde la que se siguió un enlace. User-Agent puede identificar el tipo de navegador. Ninguna es equivalente al usuario autenticado que registra %u.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**Referer** indica procedencia cuando el cliente la comunica; **User-Agent** describe el software que declara utilizar.\nUn guion indica normalmente ausencia de dato; ninguna cabecera identifica de forma fiable por sí sola al usuario autenticado.",
    "section": "2.12. Xestión de rexistros (logs) — Campos do formato combined",
    "reference": "PDF original UD2, pág. 30",
    "sourcePage": 30,
    "conceptGroup": "U2-log-headers"
  },
  {
    "id": "DES-R19-U2-100",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "Un administrador necesita supervisar el funcionamiento de Apache y analizar su actividad. Relaciona cada herramienta con su finalidad principal.",
    "solution": "Contexto: monitorizar un servidor permite conocer su funcionamiento, analizar peticiones y detectar problemas de carga. Las herramientas no realizan todas la misma tarea.\n\nRelaciones correctas\n• mod_status: módulo que muestra el estado actual de Apache, como peticiones en curso y workers libres.\n• GoAccess: analiza los archivos de registro de accesos y genera informes estadísticos.\n• Prometheus: recoge y almacena métricas de servidores y aplicaciones.\n• Grafana: presenta las métricas en paneles y gráficos; puede utilizar Prometheus como fuente.\n\nEjemplo: para investigar cuántas visitas hubo ayer, se pueden analizar los logs con GoAccess. Para ver cuántos workers están ocupados ahora se usa mod_status. Para observar la evolución de métricas se pueden combinar Prometheus y Grafana.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.12. Xestión de rexistros (logs) — Ferramentas de monitorización e análise",
    "reference": "PDF original UD2, pág. 31",
    "sourcePage": 31,
    "conceptGroup": "U2-monitor-tools",
    "pairs": [
      {
        "left": "mod_status",
        "right": "Consultar el estado de Apache en un instante"
      },
      {
        "left": "GoAccess",
        "right": "Analizar registros de acceso y generar informes"
      },
      {
        "left": "Prometheus",
        "right": "Recoger y almacenar métricas"
      },
      {
        "left": "Grafana",
        "right": "Visualizar métricas mediante paneles y gráficos"
      }
    ]
  },
  {
    "id": "DES-R19-U2-101",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "Se quiere analizar un access log ya existente y generar un informe estadístico de las solicitudes recibidas. ¿Qué herramienta se ajusta mejor a ese objetivo?",
    "solution": "Respuesta correcta: **GoAccess**.\n\nGoAccess procesa archivos de registro de accesos para obtener informes estadísticos de las solicitudes. Es la tarea que plantea el enunciado.\n\nLa monitorización instantánea de mod_status, los paneles de Grafana y el soporte TLS de mod_ssl cumplen otras funciones.",
    "options": [
      "mod_status.",
      "Grafana sin una fuente de datos.",
      "GoAccess.",
      "mod_ssl."
    ],
    "correct": [
      2
    ],
    "code": "",
    "check": "",
    "section": "2.12. Xestión de rexistros (logs) — Ferramentas de monitorización e análise",
    "reference": "PDF original UD2, pág. 31",
    "sourcePage": 31,
    "conceptGroup": "U2-monitor-tools",
    "optionFeedback": [
      "mod_status muestra actividad actual; no es la herramienta de análisis histórico del fichero solicitada.",
      "Grafana presenta datos de sus fuentes; no basta por sí sola para analizar ese access log.",
      "GoAccess procesa registros de acceso y genera informes estadísticos.",
      "mod_ssl aporta HTTPS/TLS, no informes de acceso."
    ]
  },
  {
    "id": "DES-R19-U2-102",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Compara Prefork, Worker y Event indicando cómo organizan los procesos y los hilos y qué diferencia introduce Event en las conexiones persistentes.",
    "solution": "MPM (Multi-Processing Module) determina cómo Apache organiza los recursos que atienden las peticiones.\n\nPrefork\n• Procesos independientes, sin hilos de trabajo múltiples por proceso.\n• Cada proceso atiende una petición a la vez.\n\nWorker\n• Combina procesos e hilos.\n• Varios hilos pueden atender peticiones simultáneamente.\n\nEvent\n• También combina procesos e hilos.\n• Optimiza la gestión de conexiones persistentes (Keep-Alive), evitando ocupar innecesariamente los hilos de trabajo mientras esperan nuevas peticiones.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**Prefork:** procesos independientes, una petición atendida por cada uno a la vez.\n**Worker:** procesos con varios hilos de trabajo.\n**Event:** procesos e hilos con gestión más eficiente de la espera en conexiones Keep-Alive.",
    "section": "2.13. Módulo de monitorización: mod_status — MPM",
    "reference": "PDF original UD2, pág. 31",
    "sourcePage": 31,
    "conceptGroup": "U2-mpm",
    "comparison": {
      "headers": [
        "MPM",
        "Organización",
        "Conexiones persistentes"
      ],
      "rows": [
        [
          "Prefork",
          "Procesos independientes.",
          "Cada proceso atiende una petición a la vez."
        ],
        [
          "Worker",
          "Procesos con varios hilos.",
          "Los hilos atienden peticiones simultáneas."
        ],
        [
          "Event",
          "Procesos e hilos.",
          "Optimiza la espera Keep-Alive sin ocupar innecesariamente hilos de trabajo."
        ]
      ]
    }
  },
  {
    "id": "DES-R19-U2-103",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué MPM (Multi-Processing Module, módulo de multiprocesamiento) de Apache gestiona más eficientemente las conexiones persistentes Keep-Alive sin ocupar innecesariamente los hilos de trabajo?",
    "solution": "Respuesta correcta: Event.\n\nMPM significa Multi-Processing Module (módulo de multiprocesamiento). Determina cómo Apache organiza los procesos y los hilos que atienden las peticiones HTTP.\n\nKeep-Alive permite reutilizar una conexión TCP para varias peticiones, en vez de abrir una nueva por cada recurso. Event gestiona de forma más eficiente la espera de esas conexiones persistentes sin ocupar innecesariamente los hilos de trabajo.\n\nPor qué no las demás\n• Prefork utiliza procesos independientes, cada uno atiende una petición a la vez.\n• Worker combina procesos con varios hilos, pero no incorpora las mejoras específicas de Event para gestionar conexiones persistentes.\n• mod_status permite observar el estado del servidor; no es un MPM ni sustituye al modelo de procesamiento.\n\nEvent no elimina las conexiones persistentes: mejora su gestión.",
    "options": [
      "mod_status.",
      "Prefork.",
      "Worker.",
      "Event."
    ],
    "correct": [
      3
    ],
    "code": "",
    "check": "",
    "section": "2.13. Módulo de monitorización: mod_status — MPM",
    "reference": "PDF original UD2, pág. 31",
    "sourcePage": 31,
    "conceptGroup": "U2-mpm",
    "optionFeedback": [
      "mod_status observa el servidor; no determina el modelo de procesamiento.",
      "Prefork utiliza procesos independientes y no incorpora la gestión de espera de Event.",
      "Worker utiliza hilos, pero Event añade la optimización específica de conexiones persistentes.",
      "Event evita ocupar innecesariamente hilos de trabajo mientras una conexión persistente espera."
    ]
  },
  {
    "id": "DES-R19-U2-104",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué diferencia existe entre Busy workers e Idle workers? Explica qué significa que haya muchos ocupados y pocos libres en una captura.",
    "solution": "Un worker es una unidad de trabajo encargada de atender peticiones; según el MPM puede ser un proceso o un hilo. mod_status muestra su actividad en un instante.\n\nBusy workers: están atendiendo peticiones.\n\nIdle workers: están disponibles para atender nuevas peticiones.\n\nMuchos ocupados y pocos libres indican un uso elevado de la capacidad en ese instante. No demuestran por sí solos una saturación permanente; debe observarse su evolución y compararse con los límites configurados.\n\nSi muchos workers están ocupados durante un periodo prolongado, conviene comparar la actividad con MaxRequestWorkers y los recursos disponibles. No basta una sola captura para diagnosticar el problema.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**Busy workers** atienden peticiones; **Idle workers** están disponibles.\nMuchos ocupados y pocos libres reflejan carga en ese instante; se necesita observar evolución y límites antes de concluir saturación permanente.",
    "section": "2.13. Módulo de monitorización: mod_status — MPM",
    "reference": "PDF original UD2, pág. 31",
    "sourcePage": 31,
    "conceptGroup": "U2-busy-idle"
  },
  {
    "id": "DES-R19-U2-105",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Interpreta los cinco parámetros de este ejemplo de MPM Prefork. Distingue los procesos iniciales, los libres, el máximo simultáneo y el límite de vida de un proceso.",
    "solution": "• StartServers 5: crea cinco procesos iniciales.\n• MinSpareServers 5: intenta mantener al menos cinco procesos libres.\n• MaxSpareServers 10: intenta no superar diez procesos libres.\n• MaxRequestWorkers 150: limita los procesos que pueden atender peticiones simultáneamente en Prefork.\n• MaxConnectionsPerChild 1000: renueva cada proceso después de atender 1000 conexiones.\n\nNo son límites equivalentes: regulan el arranque, la reserva, la concurrencia y la vida de los procesos.\n\nStartServers regula el arranque; MinSpareServers y MaxSpareServers mantienen una reserva de procesos libres; MaxRequestWorkers limita la concurrencia; MaxConnectionsPerChild permite renovar procesos y reducir acumulación de recursos.",
    "options": [],
    "correct": [],
    "code": "StartServers 5\nMinSpareServers 5\nMaxSpareServers 10\nMaxRequestWorkers 150\nMaxConnectionsPerChild 1000",
    "check": "**StartServers 5:** cinco procesos iniciales.\n**MinSpareServers 5 / MaxSpareServers 10:** reserva mínima y máxima de procesos libres.\n**MaxRequestWorkers 150:** límite de procesos que atienden peticiones simultáneas en Prefork.\n**MaxConnectionsPerChild 1000:** renovación del proceso después de 1000 conexiones, no un límite de concurrencia.",
    "section": "2.13. Módulo de monitorización: mod_status — Configuración dos workers",
    "reference": "PDF original UD2, pág. 32",
    "sourcePage": 32,
    "conceptGroup": "U2-prefork-config"
  },
  {
    "id": "DES-R19-U2-106",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "¿Qué significa el valor 0 de MaxConnectionsPerChild? ¿Se deshabilita el procesamiento de solicitudes?",
    "solution": "MaxConnectionsPerChild es una directiva que regula cuántas conexiones puede atender un proceso antes de ser sustituido por ese motivo.\n\nNo se establece un límite de conexiones atendidas antes de sustituir el proceso por ese motivo.\n\nEl proceso puede seguir atendiendo conexiones.\n\nEl valor no desactiva el servidor, no fija el número de workers simultáneos y no significa que se permitan cero peticiones.\n\nEjemplo: 1000 establece un límite de vida en conexiones; 0 elimina ese límite. MaxRequestWorkers, en cambio, regula cuántas peticiones pueden atenderse simultáneamente.",
    "options": [],
    "correct": [],
    "code": "MaxConnectionsPerChild 0",
    "check": "El valor **0 desactiva el límite de conexiones** que motivaría la renovación del proceso.\nNo significa cero peticiones, no detiene Apache y no establece la concurrencia máxima.",
    "section": "2.13. Módulo de monitorización: mod_status — Configuración dos workers",
    "reference": "PDF original UD2, pág. 32",
    "sourcePage": 32,
    "conceptGroup": "U2-child-limit",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-107",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "Apache utiliza el MPM (Multi-Processing Module) Prefork. Relaciona cada directiva con el parámetro de los procesos que regula.",
    "solution": "Prefork es un MPM (Multi-Processing Module) que utiliza procesos independientes. Sus parámetros permiten controlar la capacidad inicial, la reserva de procesos libres y la renovación de procesos.\n\n• StartServers: procesos iniciales.\n• MinSpareServers: mínimo de procesos libres que se intenta mantener.\n• MaxSpareServers: máximo de procesos libres que se intenta mantener.\n• MaxRequestWorkers: máximo de procesos que atienden peticiones simultáneas.\n• MaxConnectionsPerChild: límite de conexiones atendidas antes de renovar un proceso (0 desactiva ese límite).\n\nmod_status permite observar la actividad real, no sustituye a las directivas de configuración.\n\nEjemplo: StartServers 5 crea cinco procesos iniciales; MinSpareServers 5 intenta mantener cinco libres. No significan lo mismo: la primera regla actúa al iniciar y la segunda regula la reserva durante el funcionamiento.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.13. Módulo de monitorización: mod_status — Configuración dos workers",
    "reference": "PDF original UD2, pág. 32",
    "sourcePage": 32,
    "conceptGroup": "U2-prefork-config",
    "pairs": [
      {
        "left": "StartServers",
        "right": "Procesos creados inicialmente"
      },
      {
        "left": "MinSpareServers",
        "right": "Mínimo de procesos libres que se intenta mantener"
      },
      {
        "left": "MaxSpareServers",
        "right": "Máximo de procesos libres que se intenta mantener"
      },
      {
        "left": "MaxRequestWorkers",
        "right": "Máximo de procesos que atienden peticiones simultáneas"
      },
      {
        "left": "MaxConnectionsPerChild",
        "right": "Conexiones atendidas por un proceso antes de ser sustituido"
      }
    ]
  },
  {
    "id": "DES-R19-U2-108",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿En qué se diferencian Total accesses y Requests currently being processed en mod_status?",
    "solution": "mod_status permite observar la actividad del servidor Apache y muestra tanto contadores acumulados como medidas instantáneas.\n\nTotal accesses: acumulado de peticiones atendidas desde el arranque.\n\nRequests currently being processed: número de peticiones atendidas en el instante de la consulta.\n\nEl primero es un contador acumulativo; el segundo, una medida instantánea.\n\nEjemplo: un servidor puede haber atendido miles de peticiones desde su arranque y estar procesando solo dos en el momento de consultar su estado. Los dos datos son compatibles.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**Total accesses** es un contador acumulado de peticiones atendidas desde el arranque.\n**Requests currently being processed** cuenta las que se procesan en el instante de la consulta.",
    "section": "2.13. Módulo de monitorización: mod_status — Información relevante",
    "reference": "PDF original UD2, pág. 32",
    "sourcePage": 32,
    "conceptGroup": "U2-status-fields"
  },
  {
    "id": "DES-R19-U2-109",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "En la página de monitorización de Apache que proporciona mod_status, la columna M muestra el modo actual de cada worker. ¿Qué representan los símbolos W y _?",
    "solution": "Respuesta correcta: W indica envío de respuesta y _ indica espera de una conexión.\n\nmod_status es un módulo de monitorización que permite consultar la actividad de Apache en tiempo real. Un worker es una unidad de trabajo que atiende peticiones; puede ser un proceso o un hilo según el MPM (Multi-Processing Module).\n\nEn la tabla de estado, la columna M muestra el modo actual del worker.\n• W (Sending Reply): está enviando una respuesta.\n• _ (Waiting for Connection): está libre, esperando una conexión.\n\nPor qué no las demás: no representan bytes, límites configurados ni códigos de estado HTTP. Tampoco se deben intercambiar sus significados.\n\nEjemplo: observar muchos W y pocos workers libres puede indicar una carga elevada en ese instante; una sola captura no demuestra por sí sola saturación permanente.",
    "options": [
      "W indica la cantidad de bytes; _ indica el número de conexiones máximas.",
      "W indica que está esperando una conexión; _ indica que envía una respuesta.",
      "W indica un error HTTP 404; _ indica un error 403.",
      "W indica que se está enviando una respuesta; _ indica que el worker espera una conexión."
    ],
    "correct": [
      3
    ],
    "code": "",
    "check": "",
    "section": "2.13. Módulo de monitorización: mod_status — Información relevante",
    "reference": "PDF original UD2, pág. 32",
    "sourcePage": 32,
    "conceptGroup": "U2-scoreboard",
    "optionFeedback": [
      "M representa el modo del worker, no bytes ni límites de conexiones.",
      "Los significados están intercambiados.",
      "Los estados del worker no son códigos HTTP de respuesta.",
      "W significa Sending Reply y _ significa Waiting for Connection."
    ]
  },
  {
    "id": "DES-R19-U2-110",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Observa la captura de mod_status. ¿Qué información permiten identificar las columnas Client, VHost y Request? Explica por qué no representan lo mismo.",
    "solution": "mod_status es el módulo de Apache que permite consultar la actividad actual y ver información de las solicitudes en la tabla de workers.\n\nClient: dirección del cliente que realiza la petición.\n\nVHost: sitio virtual que la atiende.\n\nRequest: método HTTP, recurso solicitado y, cuando aparece, versión HTTP.\n\nPermiten relacionar el cliente, la solicitud y el sitio. En un contenedor, 172.17.0.1 puede representar al equipo anfitrión visto desde el contenedor.\n\nEjemplo: el mismo cliente puede enviar GET / a web1.test y posteriormente GET / a web2.test. Client puede coincidir, pero VHost cambia; Request describe la petición.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**Client:** dirección del cliente que realiza la petición.\n**VHost:** sitio virtual que la atiende.\n**Request:** método, recurso y, cuando figura, versión HTTP; un cliente puede consultar distintos VHosts.",
    "section": "2.13. Módulo de monitorización: mod_status — Información das peticións",
    "reference": "PDF original UD2, pág. 33",
    "sourcePage": 33,
    "conceptGroup": "U2-status-image",
    "image": "r19-u2-status.png"
  },
  {
    "id": "DES-R19-U2-111",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "¿Qué indica cada argumento de esta directiva y por qué se recomienda cargar únicamente los módulos necesarios?",
    "solution": "Un módulo añade funciones al servidor Apache. LoadModule indica el módulo que se incorpora y dónde está el archivo que implementa esa función.\n\nLoadModule: carga un módulo dinámico.\n\ndeflate_module: identificador del módulo.\n\n/usr/lib/apache2/modules/mod_deflate.so: ruta de su implementación.\n\nmod_deflate permite comprimir respuestas. Cargar solo módulos necesarios reduce funcionalidades innecesarias, consumo potencial de recursos y superficie de ataque.\n\nEjemplo: mod_deflate se utiliza para comprimir respuestas HTTP. Si una funcionalidad no se necesita, no conviene habilitar su módulo únicamente por estar disponible.",
    "options": [],
    "correct": [],
    "code": "LoadModule deflate_module /usr/lib/apache2/modules/mod_deflate.so",
    "check": "**LoadModule** carga el módulo dinámico identificado como deflate_module desde la ruta indicada.\n**mod_deflate** comprime respuestas.\nLimitar los módulos a los necesarios reduce funciones expuestas y consumo potencial de recursos.",
    "section": "2.14. Directivas de seguridade e optimización de Apache — Carga de módulos",
    "reference": "PDF original UD2, pág. 34",
    "sourcePage": 34,
    "conceptGroup": "U2-loadmodule",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-112",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "En /var/www/html existe un .htaccess con una regla de autenticación. No hay AllowOverrideList ni otras excepciones. ¿Puede modificar la configuración efectiva con este bloque? Justifica.",
    "solution": ".htaccess contiene directivas locales de configuración de un directorio. AllowOverride determina qué reglas pueden delegarse en ese tipo de archivo.\n\nNo. AllowOverride None impide que .htaccess aporte directivas en ese ámbito, suponiendo que no existe AllowOverrideList u otra excepción.\n\nRequire all granted: establece una regla de autorización que permite el acceso.\n\nDeshabilitar .htaccess evita comprobaciones innecesarias y cambios locales de la configuración. No deshabilita apache2.conf.\n\nCon AllowOverride None, la regla local indicada no se aplica en las condiciones del ejercicio. Si se quisiera admitir autenticación local, se necesitaría permitir la categoría apropiada, como AuthConfig.",
    "options": [],
    "correct": [],
    "code": "<Directory /var/www/html>\n    AllowOverride None\n    Require all granted\n</Directory>",
    "check": "Con **AllowOverride None**, sin excepciones, la regla del .htaccess no se aplica.\nRequire all granted es una regla de autorización independiente; AllowOverride limita la configuración local y no desactiva apache2.conf.",
    "section": "2.14. Directivas de seguridade e optimización de Apache — AllowOverride",
    "reference": "PDF original UD2, pág. 34",
    "sourcePage": 34,
    "conceptGroup": "U2-override",
    "codeTask": "interpret",
    "revision": 2,
    "previousVersion": {
      "revision": 1,
      "prompt": "En /var/www/html existe un .htaccess que contiene una regla de autenticación. ¿Puede modificar la configuración efectiva de Apache en el directorio con este bloque? Justifica.",
      "solution": ".htaccess contiene directivas locales de configuración de un directorio. AllowOverride determina qué reglas pueden delegarse en ese tipo de archivo.\n\nNo. AllowOverride None impide que .htaccess aporte directivas en ese ámbito, suponiendo que no existe AllowOverrideList u otra excepción.\n\nRequire all granted: establece una regla de autorización que permite el acceso.\n\nDeshabilitar .htaccess evita comprobaciones innecesarias y cambios locales de la configuración. No deshabilita apache2.conf.\n\nCon AllowOverride None, la regla local indicada no se aplica en las condiciones del ejercicio. Si se quisiera admitir autenticación local, se necesitaría permitir la categoría apropiada, como AuthConfig.",
      "options": [],
      "correct": []
    }
  },
  {
    "id": "DES-R19-U2-113",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Para qué sirve un fichero .htaccess y qué determina si Apache permite utilizarlo?",
    "solution": "Es un fichero de configuración local colocado en el directorio donde se desean aplicar reglas, que pueden afectar también a sus descendientes.\n\nAllowOverride determina qué categorías de directivas se permiten; con None no se autorizan esas categorías.\n\nEl administrador controla el alcance de las modificaciones locales.\n\nEjemplo: /var/www/html/privada/.htaccess puede contener reglas para proteger esa carpeta. Con AllowOverride None no se permite ese mecanismo de modificación local; con AuthConfig pueden autorizarse directivas de autenticación admitidas.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "Un **.htaccess** aporta configuración local al directorio y sus descendientes, si está permitida.\n**AllowOverride** controla las categorías delegadas y cada directiva conserva su contexto permitido.",
    "section": "2.14. Directivas de seguridade e optimización de Apache — AllowOverride",
    "reference": "PDF original UD2, pág. 34",
    "sourcePage": 34,
    "conceptGroup": "U2-override"
  },
  {
    "id": "DES-R19-U2-114",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "En esta estructura, ¿a qué archivos o directorios pueden afectar las reglas de cada .htaccess, suponiendo que están permitidas?",
    "solution": "Los archivos .htaccess permiten introducir reglas locales que afectan a la carpeta donde están situados y a sus descendientes, si Apache lo permite.\n\n.htaccess de /var/www/html: puede afectar al directorio raíz y a sus descendientes, incluidos privada e imaxes.\n\n.htaccess de privada/: puede afectar a ese directorio y sus descendientes, no a imaxes ni a index.php del directorio padre.\n\nLas directivas concretas pueden combinarse o sustituirse según su tipo y los permisos de configuración.\n\nEjemplo: el fichero de privada no puede afectar a una carpeta hermana imaxes por su mera ubicación. AllowOverride y el contexto de cada directiva limitan lo que puede modificar.",
    "options": [],
    "correct": [],
    "code": "/var/www/html/\n├── .htaccess\n├── index.php\n├── privada/\n│   ├── .htaccess\n│   └── documentos.php\n└── imaxes/\n    └── foto.jpg",
    "check": "El .htaccess de **/var/www/html** puede afectar a index.php, privada y imaxes.\nEl de **privada** afecta a esa carpeta y descendientes, no al padre ni a la hermana imaxes.\nLa combinación final depende de las directivas y de las categorías autorizadas.",
    "section": "2.14. Directivas de seguridade e optimización de Apache — Ficheiros .htaccess",
    "reference": "PDF original UD2, pág. 35",
    "sourcePage": 35,
    "conceptGroup": "U2-htaccess-scope"
  },
  {
    "id": "DES-R19-U2-115",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "Apache permite utilizar archivos .htaccess para configurar reglas locales de un directorio. Relaciona cada categoría de AllowOverride con el tipo de configuración que permite delegar.",
    "solution": "Contexto: un fichero .htaccess contiene directivas locales que se aplican al directorio donde se encuentra y a sus descendientes. AllowOverride determina qué categorías permite el administrador utilizar en esos archivos.\n\nCategorías y función\n• AuthConfig: autenticación y autorización, por ejemplo reglas de acceso a usuarios.\n• FileInfo: entre otras, redirecciones y documentos de error.\n• Indexes: configuración de los índices y listados de directorio.\n• Options: permite utilizar la directiva Options para configurar funcionalidades del directorio.\n\nEjemplo: AllowOverride AuthConfig permite las directivas de esa categoría admitidas en .htaccess. AllowOverride None impide que esos archivos modifiquen la configuración. AllowOverride All no permite directivas que solo admiten contexto global.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.14. Directivas de seguridade e optimización de Apache — Ficheiros .htaccess",
    "reference": "PDF original UD2, pág. 35",
    "sourcePage": 35,
    "conceptGroup": "U2-override-categories",
    "pairs": [
      {
        "left": "AuthConfig",
        "right": "Autenticación y autorización"
      },
      {
        "left": "FileInfo",
        "right": "Redirecciones y documentos de error"
      },
      {
        "left": "Indexes",
        "right": "Configuración del listado y archivos de inicio de directorios"
      },
      {
        "left": "Options",
        "right": "Opciones de funcionamiento del directorio"
      }
    ]
  },
  {
    "id": "DES-R19-U2-116",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "Solo se desea permitir que .htaccess configure autenticación y autorización. ¿Qué categoría del bloque sobra si no se necesitan redirecciones ni documentos de error?",
    "solution": "AllowOverride determina qué categorías de configuración pueden utilizarse en .htaccess, los archivos de reglas locales de directorios.\n\nFileInfo sobra para ese objetivo, porque permite, entre otras, directivas relacionadas con redirecciones y documentos de error.\n\nAuthConfig es la categoría relacionada con autenticación y autorización.\n\nLimitar las categorías reduce las modificaciones que puede introducir un fichero local.\n\nEjemplo: para autenticación, se autoriza AuthConfig. FileInfo permite otros cambios como Redirect y ErrorDocument. El administrador debe conceder únicamente las categorías necesarias.",
    "options": [],
    "correct": [],
    "code": "<Directory /var/www/html>\n    AllowOverride AuthConfig FileInfo\n</Directory>",
    "check": "Sobra **FileInfo**, porque permitiría también redirecciones y documentos de error, entre otras reglas.\n**AuthConfig** cubre las directivas de autenticación y autorización admitidas en .htaccess.",
    "section": "2.14. Directivas de seguridade e optimización de Apache — AllowOverride",
    "reference": "PDF original UD2, pág. 36",
    "sourcePage": 36,
    "conceptGroup": "U2-override-auth",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-117",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "AllowOverride All permite todas las categorías de directivas admitidas en .htaccess, pero cada directiva conserva sus restricciones de contexto. ¿Verdadero o falso?",
    "solution": "Respuesta correcta: **verdadero**.\n\nAllowOverride All permite todas las categorías que se pueden delegar en archivos .htaccess. No modifica los contextos que admite cada directiva.\n\nEjemplo: `Listen` configura la escucha global del servidor y no se puede trasladar a un .htaccess. All no significa que cualquier directiva sea válida en cualquier ubicación.",
    "options": [
      "Verdadero",
      "Falso"
    ],
    "correct": [
      0
    ],
    "code": "",
    "check": "",
    "section": "2.14. Directivas de seguridade e optimización de Apache — AllowOverride",
    "reference": "PDF original UD2, pág. 36",
    "sourcePage": 36,
    "conceptGroup": "U2-override-auth",
    "format": "true-false",
    "optionFeedback": [
      "All permite las categorías admitidas, pero conserva las restricciones de contexto de cada directiva.",
      "El contexto sigue siendo obligatorio: por ejemplo, Listen no pasa a ser válida en .htaccess."
    ],
    "revision": 2,
    "previousVersion": {
      "revision": 1,
      "prompt": "Un administrador establece AllowOverride All y afirma que podrá escribir cualquier directiva de Apache en .htaccess, incluso si solo admite contexto global. ¿Es correcto?",
      "solution": "Respuesta correcta: falso.\n\n.htaccess es un archivo de configuración local que puede aplicar reglas a un directorio y sus subdirectorios. AllowOverride, configurada en un bloque Directory apropiado, determina qué categorías de directivas se pueden delegar en esos archivos.\n\nAllowOverride All permite todas las categorías admitidas en .htaccess, no cualquier directiva de Apache. Cada directiva conserva sus restricciones de contexto.\n\nEjemplo: Listen determina los puertos en los que escucha el servidor y no se puede trasladar a un .htaccess. AllowOverride None deshabilita el uso de estos archivos.\n\nRecuerda las categorías del temario: AuthConfig (autenticación), FileInfo (entre otras, redirecciones), Indexes (índices) y Options (funcionalidades del directorio).",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correct": [
        1
      ]
    }
  },
  {
    "id": "DES-R19-U2-118",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "El servidor llega al límite indicado. ¿Qué ocurre con nuevas peticiones y por qué aumentar el límite sin tener en cuenta la memoria podría empeorar el rendimiento?",
    "solution": "MaxRequestWorkers limita la cantidad de peticiones que Apache puede procesar a la vez. El MPM (Multi-Processing Module) determina si esas unidades de trabajo son procesos o hilos.\n\nMaxRequestWorkers 150: limita a 150 las peticiones que Apache puede atender simultáneamente en la configuración indicada.\n\nAl alcanzar el límite: las solicitudes nuevas deben esperar si hay capacidad de cola disponible.\n\nUn valor demasiado alto puede agotar la memoria y empeorar el rendimiento; uno demasiado bajo limita la concurrencia. Hay que considerar el MPM y el consumo de cada proceso o hilo.\n\nEjemplo: en Prefork, aumentar mucho el número de procesos puede consumir demasiada memoria. Más concurrencia configurada no equivale necesariamente a más rendimiento real.",
    "options": [],
    "correct": [],
    "code": "MaxRequestWorkers 150",
    "check": "**MaxRequestWorkers 150** limita la atención simultánea, no el total histórico de solicitudes.\nAl alcanzar el límite, nuevas solicitudes esperan si la cola lo permite.\nElevarlo en exceso puede agotar memoria y empeorar el rendimiento; depende del MPM y de los recursos.",
    "section": "2.14. Directivas de seguridade e optimización de Apache — MaxRequestWorkers",
    "reference": "PDF original UD2, pág. 36",
    "sourcePage": 36,
    "conceptGroup": "U2-maxworkers"
  },
  {
    "id": "DES-R19-U2-119",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Por qué no existe un valor universalmente óptimo para MaxRequestWorkers? ¿Qué antigua directiva sustituye en Apache 2.4?",
    "solution": "MaxRequestWorkers regula el límite de peticiones atendidas simultáneamente y debe ajustarse a los recursos disponibles del servidor.\n\nEl valor adecuado depende de la memoria disponible, del consumo de procesos o hilos, del MPM y de la carga.\n\nUn valor insuficiente limita la concurrencia; uno excesivo puede agotar recursos.\n\nEn Apache 2.4 sustituye a la antigua directiva MaxClients.\n\nEjemplo: un servidor con poca memoria y procesos pesados no puede utilizar necesariamente el mismo límite que otro con más recursos. mod_status ayuda a observar la actividad real.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "El ajuste depende de **memoria, consumo de cada proceso/hilo, MPM y carga**.\nUn valor bajo limita concurrencia y uno excesivo puede agotar recursos.\nEn Apache 2.4 sustituye al nombre anterior **MaxClients**.",
    "section": "2.14. Directivas de seguridade e optimización de Apache — MaxRequestWorkers",
    "reference": "PDF original UD2, pág. 36",
    "sourcePage": 36,
    "conceptGroup": "U2-maxworkers"
  },
  {
    "id": "DES-R19-U2-120",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "Explica qué efecto tiene esta configuración cuando un navegador solicita varios recursos y qué representa exactamente el número 5.",
    "solution": "Una conexión persistente (Keep-Alive) permite reutilizar la conexión entre navegador y servidor en varias solicitudes HTTP.\n\nKeepAlive On: permite reutilizar una conexión TCP para varias peticiones HTTP.\n\nKeepAliveTimeout 5: espera hasta cinco segundos la siguiente petición antes de cerrar una conexión persistente.\n\nNo es el tiempo máximo de ejecución de una petición. La reutilización evita establecer una conexión TCP nueva para cada recurso.\n\nEjemplo: el navegador solicita HTML y después una hoja CSS por la misma conexión. El valor 5 regula cuánto espera Apache la siguiente solicitud cuando la conexión queda en espera.",
    "options": [],
    "correct": [],
    "code": "KeepAlive On\nKeepAliveTimeout 5",
    "check": "**KeepAlive On** permite reutilizar una conexión TCP para varias peticiones HTTP.\n**KeepAliveTimeout 5** espera hasta cinco segundos una nueva petición en una conexión persistente inactiva.\nNo limita a cinco segundos el tiempo de ejecución de una petición.",
    "section": "2.14. Directivas de seguridade e optimización de Apache — Conexións persistentes",
    "reference": "PDF original UD2, pág. 37",
    "sourcePage": 37,
    "conceptGroup": "U2-keepalive",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-121",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "¿Qué cambia al pasar de KeepAlive On a Off? ¿Tiene sentido interpretar KeepAliveTimeout como el tiempo máximo de respuesta?",
    "solution": "KeepAlive permite activar o desactivar las conexiones persistentes; KeepAliveTimeout establece cuánto se espera por la siguiente petición.\n\nCon KeepAlive Off se deshabilita la reutilización persistente de las conexiones HTTP en el modelo del temario.\n\nKeepAliveTimeout regula la espera de la siguiente petición cuando se permiten conexiones persistentes; no es el tiempo máximo para generar una respuesta.\n\nEn este ejemplo no se aprovecha esa espera persistente.\n\nNo confundas este tiempo de espera entre solicitudes con la duración que necesita Apache para generar una respuesta HTTP.",
    "options": [],
    "correct": [],
    "code": "KeepAlive Off\nKeepAliveTimeout 20",
    "check": "**KeepAlive Off** desactiva la reutilización persistente en el modelo HTTP estudiado.\nKeepAliveTimeout es la espera de una nueva petición en una conexión persistente, no el tiempo máximo para generar una respuesta.",
    "section": "2.14. Directivas de seguridade e optimización de Apache — Conexións persistentes",
    "reference": "PDF original UD2, pág. 37",
    "sourcePage": 37,
    "conceptGroup": "U2-keepalive",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-122",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué ventaja tienen las conexiones persistentes y qué inconveniente puede producir un KeepAliveTimeout excesivamente alto?",
    "solution": "HTTP puede reutilizar una conexión TCP existente para atender sucesivas peticiones. TCP es el protocolo de transporte que mantiene la conexión entre los extremos.\n\nPermiten realizar varias peticiones sobre una misma conexión TCP, evitando establecer una conexión nueva para cada imagen, hoja de estilo u otro recurso.\n\nUn tiempo de espera excesivo puede mantener recursos del servidor ocupados cuando no hay peticiones activas, especialmente según el MPM empleado.\n\nEjemplo: un visitante carga imágenes y CSS sin abrir una nueva conexión para cada recurso. Un tiempo de espera demasiado alto puede retener recursos mientras el visitante no envía nuevas peticiones.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "Reutilizar una **conexión TCP** evita abrir otra para cada recurso y reduce ese coste.\nUn timeout excesivo puede retener recursos durante la espera, con un impacto que depende del MPM y de la carga.",
    "section": "2.14. Directivas de seguridade e optimización de Apache — Conexións persistentes",
    "reference": "PDF original UD2, pág. 37",
    "sourcePage": 37,
    "conceptGroup": "U2-keepalive"
  },
  {
    "id": "DES-R19-U2-123",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "¿Qué tipos de contenido selecciona esta configuración para comprimir? ¿Qué módulo y qué condición aparecen en el bloque?",
    "solution": "La compresión HTTP reduce el tamaño de las respuestas transmitidas. mod_deflate permite comprimir determinados tipos de contenido mediante Gzip.\n\nTipos de contenido: HTML, texto plano, CSS, JavaScript y JSON.\n\nMódulo: mod_deflate, que permite aplicar compresión a la respuesta.\n\nIfModule: aplica la configuración si el módulo está cargado. La respuesta se comprime cuando corresponde según la negociación HTTP.\n\nJPEG y PNG no aparecen en este bloque; normalmente ya están comprimidos.\n\nAddOutputFilterByType selecciona los tipos MIME indicados (tipos de contenido). No implica que todos los archivos se compriman ni que se cifren: depende de la configuración y de la negociación con el cliente.",
    "options": [],
    "correct": [],
    "code": "<IfModule mod_deflate.c>\n    AddOutputFilterByType DEFLATE text/html text/plain text/css\n    AddOutputFilterByType DEFLATE application/javascript application/json\n</IfModule>",
    "check": "Se seleccionan **HTML, texto plano, CSS, JavaScript y JSON** por sus tipos MIME.\n**mod_deflate** aplica compresión y IfModule condiciona estas reglas a que esté cargado.\nLa compresión depende de la negociación HTTP: no selecciona automáticamente imágenes ni cifra los datos.",
    "section": "2.14. Directivas de seguridade e optimización de Apache — Compresión",
    "reference": "PDF original UD2, pág. 37",
    "sourcePage": 37,
    "conceptGroup": "U2-compression"
  },
  {
    "id": "DES-R19-U2-124",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Explica la negociación de compresión HTTP indicando qué cabecera envía el navegador y cuál utiliza Apache para identificar una respuesta comprimida.",
    "solution": "La compresión de respuestas HTTP sirve para transmitir menos datos y puede mejorar el tiempo de carga. Apache puede utilizar mod_deflate para aplicar Gzip.\n\nAccept-Encoding: el navegador indica las codificaciones de contenido que admite.\n\nContent-Encoding: Apache indica la codificación aplicada a la respuesta, por ejemplo gzip si corresponde.\n\nLa compresión reduce la cantidad de datos transmitidos; no los cifra.\n\nEjemplo: el navegador envía Accept-Encoding: gzip y el servidor, si comprime la respuesta, indica Content-Encoding: gzip. El navegador utiliza esa información para interpretar el contenido comprimido.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "El navegador envía **Accept-Encoding** con las codificaciones admitidas.\nApache responde con **Content-Encoding**, por ejemplo gzip, si aplica esa codificación.\nLa compresión reduce bytes, no sustituye al cifrado.",
    "section": "2.14. Directivas de seguridade e optimización de Apache — Compresión",
    "reference": "PDF original UD2, pág. 37",
    "sourcePage": 37,
    "conceptGroup": "U2-compression-headers",
    "comparison": {
      "headers": [
        "Cabecera",
        "Quién la envía",
        "Significado"
      ],
      "rows": [
        [
          "Accept-Encoding",
          "Cliente.",
          "Codificaciones de contenido que admite."
        ],
        [
          "Content-Encoding",
          "Servidor.",
          "Codificación realmente aplicada a la respuesta."
        ]
      ]
    }
  },
  {
    "id": "DES-R19-U2-125",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué grupo de recursos HTTP suele beneficiarse especialmente de la compresión Gzip?",
    "solution": "Respuesta correcta: HTML, CSS, texto plano y JSON.\n\nGzip es un método de compresión que reduce el tamaño de los datos enviados. En Apache, mod_deflate puede comprimir las respuestas HTTP de determinados tipos de contenido; los textos suelen contener patrones repetidos que se comprimen bien.\n\nPor qué no las demás\n• JPEG, PNG y ZIP ya suelen estar comprimidos, por lo que recomprimirlos aporta poco beneficio en general.\n• No se trata de comprimir únicamente certificados o claves privadas: el objetivo es reducir el tráfico de las respuestas web adecuadas.\n• La caché evita transferir recursos de nuevo; Gzip reduce los bytes de una respuesta que sí se transmite.\n\nEl navegador indica qué codificaciones acepta con Accept-Encoding y Apache señala la utilizada con Content-Encoding.",
    "options": [
      "JPEG, PNG y ZIP, porque la compresión se acumula siempre.",
      "Solo respuestas que se sirven desde una caché, por el hecho de estar en ella.",
      "HTML, CSS, texto plano y JSON.",
      "Cualquier contenido, porque Gzip aporta exactamente la misma reducción."
    ],
    "correct": [
      2
    ],
    "code": "",
    "check": "",
    "section": "2.14. Directivas de seguridade e optimización de Apache — Compresión",
    "reference": "PDF original UD2, pág. 37",
    "sourcePage": 37,
    "conceptGroup": "U2-compression",
    "optionFeedback": [
      "Estos formatos ya suelen estar comprimidos y recomprimirlos aporta poco; la reducción no se acumula siempre.",
      "Estar en caché no determina la compresibilidad; la caché puede evitar por completo una transferencia.",
      "El contenido textual suele contener repeticiones que Gzip comprime bien.",
      "La reducción depende del contenido y no es idéntica para todos los tipos de datos."
    ],
    "revision": 2,
    "previousVersion": {
      "revision": 1,
      "prompt": "¿Qué grupo de recursos HTTP suele beneficiarse especialmente de la compresión Gzip?",
      "solution": "Respuesta correcta: HTML, CSS, texto plano y JSON.\n\nGzip es un método de compresión que reduce el tamaño de los datos enviados. En Apache, mod_deflate puede comprimir las respuestas HTTP de determinados tipos de contenido; los textos suelen contener patrones repetidos que se comprimen bien.\n\nPor qué no las demás\n• JPEG, PNG y ZIP ya suelen estar comprimidos, por lo que recomprimirlos aporta poco beneficio en general.\n• No se trata de comprimir únicamente certificados o claves privadas: el objetivo es reducir el tráfico de las respuestas web adecuadas.\n• La caché evita transferir recursos de nuevo; Gzip reduce los bytes de una respuesta que sí se transmite.\n\nEl navegador indica qué codificaciones acepta con Accept-Encoding y Apache señala la utilizada con Content-Encoding.",
      "options": [
        "JPEG, PNG y ZIP en todos los casos.",
        "Solo certificados digitales y claves privadas.",
        "HTML, CSS, texto plano y JSON.",
        "Únicamente recursos que el navegador ya tiene almacenados en caché."
      ],
      "correct": [
        2
      ]
    }
  },
  {
    "id": "DES-R19-U2-126",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué objetivo tiene la caché HTTP y en qué lugares pueden almacenarse las copias de los recursos?",
    "solution": "La caché conserva temporalmente copias de recursos para evitar descargarlos de nuevo en cada petición cuando se pueden reutilizar.\n\nPuede existir en el navegador, en un proxy intermediario o en el propio servidor.\n\nAsí se reducen solicitudes y transferencia de datos. La duración debe ajustarse a la frecuencia con la que cambia cada recurso.\n\nEjemplo: si una imagen sigue siendo válida en la caché del navegador, puede reutilizarse sin descargarla de nuevo. mod_expires permite establecer tiempos de validez; mod_cache permite mecanismos de caché en el servidor.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "La **caché** guarda copias reutilizables para evitar descargas repetidas cuando la política lo permite.\nPuede estar en el **navegador, intermediarios o servidor**.\nSu vigencia debe adaptarse a los cambios del recurso para equilibrar reutilización y actualización.",
    "section": "2.14. Directivas de seguridade e optimización de Apache — Caché HTTP",
    "reference": "PDF original UD2, pág. 38",
    "sourcePage": 38,
    "conceptGroup": "U2-cache"
  },
  {
    "id": "DES-R19-U2-127",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "Apache puede controlar la caché HTTP y modificar las cabeceras de las respuestas. Relaciona cada módulo con su función principal.",
    "solution": "Contexto: la caché HTTP conserva temporalmente copias de recursos para evitar descargarlos otra vez. Puede estar en el navegador, en un proxy o en el servidor. Las cabeceras HTTP permiten comunicar políticas de reutilización.\n\nMódulos y función\n• mod_expires: establece el tiempo de validez de recursos en la caché del navegador o intermediarios, por ejemplo imágenes durante un mes.\n• mod_headers: añade o modifica cabeceras HTTP, incluidas las relacionadas con caché.\n• mod_cache: proporciona mecanismos de caché en el propio servidor.\n\nEjemplo: ExpiresActive On y ExpiresByType image/png \"access plus 1 month\" configuran una política para imágenes PNG mediante mod_expires. No es lo mismo conservar una respuesta en el servidor que indicar al navegador durante cuánto tiempo puede reutilizarla.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.14. Directivas de seguridade e optimización de Apache — Caché HTTP",
    "reference": "PDF original UD2, pág. 38",
    "sourcePage": 38,
    "conceptGroup": "U2-cache",
    "pairs": [
      {
        "left": "mod_expires",
        "right": "Establecer el tiempo durante el que los recursos pueden conservarse en caché"
      },
      {
        "left": "mod_headers",
        "right": "Añadir o modificar cabeceras HTTP"
      },
      {
        "left": "mod_cache",
        "right": "Proporcionar mecanismos de caché en el servidor"
      }
    ]
  },
  {
    "id": "DES-R19-U2-128",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "Interpreta el bloque: ¿qué recursos reciben esta política, durante cuánto tiempo y desde qué momento se calcula la vigencia?",
    "solution": "mod_expires permite controlar la vigencia de recursos en la caché del navegador o de intermediarios mediante información de expiración.\n\nCondición: mod_expires debe estar cargado. ExpiresActive On activa la información de expiración.\n\nTipos MIME: image/jpeg e image/png.\n\nVigencia: un mes desde el acceso.\n\nNo se aplica automáticamente a otros tipos MIME ni garantiza que las imágenes se almacenen durante todo el mes.\n\nUn tipo MIME identifica el contenido de una respuesta. ExpiresByType aplica la duración a los tipos seleccionados: JPEG y PNG en este ejemplo. Un recurso JSON no queda incluido por esas dos reglas.",
    "options": [],
    "correct": [],
    "code": "<IfModule mod_expires.c>\n    ExpiresActive On\n    ExpiresByType image/jpeg \"access plus 1 month\"\n    ExpiresByType image/png \"access plus 1 month\"\n</IfModule>",
    "check": "Se aplica a **JPEG y PNG**, si mod_expires está cargado y ExpiresActive está activo.\nLa validez es **un mes desde el acceso**.\nNo incluye automáticamente otros tipos ni obliga al cliente a conservar físicamente el recurso ese mes.",
    "section": "2.14. Directivas de seguridade e optimización de Apache — Caché HTTP",
    "reference": "PDF original UD2, pág. 38",
    "sourcePage": 38,
    "conceptGroup": "U2-expires",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-129",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Por qué no conviene utilizar indiscriminadamente un tiempo de caché de un mes para recursos que se modifican varias veces al día?",
    "solution": "Respuesta correcta: el cliente puede seguir usando una copia todavía válida en caché aunque la versión del servidor haya cambiado.\n\nLa caché HTTP guarda copias temporales de los recursos para evitar descargas innecesarias. Un tiempo de validez largo mejora la reutilización, pero puede retrasar la visualización de los cambios.\n\nEjemplo: si una imagen cambia varias veces al día y su copia sigue siendo válida durante un mes, el navegador podría continuar mostrando la antigua.\n\nPor qué no las demás\n• La caché es compatible con HTTPS.\n• Su objetivo es evitar descargas repetidas, no forzarlas.\n• También admite recursos que cambian; hay que ajustar su política de validez.\n\nEn Apache, mod_expires permite fijar duraciones según el tipo de contenido. Es importante adaptarlas a la frecuencia de cambios.",
    "options": [
      "Porque establecer un tiempo de validez impide configurar HTTPS.",
      "Porque la caché fuerza a descargar los recursos en cada petición.",
      "Porque la caché solo admite recursos que nunca se modifican.",
      "Porque el cliente podría seguir utilizando una copia válida en caché aunque el recurso del servidor haya cambiado."
    ],
    "correct": [
      3
    ],
    "code": "",
    "check": "",
    "section": "2.14. Directivas de seguridade e optimización de Apache — Caché HTTP",
    "reference": "PDF original UD2, pág. 38",
    "sourcePage": 38,
    "conceptGroup": "U2-cache-duration",
    "optionFeedback": [
      "La caché HTTP es compatible con HTTPS.",
      "La caché pretende reutilizar copias y evitar transferencias repetidas.",
      "Se pueden cachear recursos cambiantes, ajustando su vigencia o revalidación.",
      "Una copia todavía válida puede ocultar temporalmente los cambios de la versión del origen."
    ]
  },
  {
    "id": "DES-R19-U2-130",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "Una aplicación recibe formularios con archivos. ¿Qué parte de la petición limita este bloque, en qué unidad y a qué tamaño equivale el valor?",
    "solution": "LimitRequestBody permite proteger los recursos del servidor limitando cuánto puede ocupar el cuerpo de una solicitud HTTP.\n\nParte limitada: cuerpo de la petición HTTP en el directorio indicado.\n\nUnidad: bytes. 1048576 bytes equivalen a 1 MiB (1024 × 1024).\n\nEl cuerpo incluye los datos del formulario y su codificación, no solo los bytes del archivo. No limita el número de peticiones simultáneas ni el tamaño de la respuesta.\n\nEjemplo: si un formulario incluye un archivo y otros campos, todos forman parte del cuerpo. El límite debe adaptarse a las necesidades de subida y no es una política de caché ni un límite de concurrencia.",
    "options": [],
    "correct": [],
    "code": "<Directory /var/www/html>\n    LimitRequestBody 1048576\n</Directory>",
    "check": "Limita el **cuerpo completo de la petición**, incluidos campos y codificación del formulario.\nLa unidad es **bytes** y 1048576 equivale a **1 MiB**.\nNo limita el tamaño de la respuesta ni el número de peticiones simultáneas.",
    "section": "2.14. Directivas de seguridade e optimización de Apache — LimitRequestBody",
    "reference": "PDF original UD2, pág. 38",
    "sourcePage": 38,
    "conceptGroup": "U2-body",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-131",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué directiva utilizarías para limitar el tamaño del cuerpo de una petición, sin modificar el número de peticiones simultáneas?",
    "solution": "Respuesta correcta: **LimitRequestBody**.\n\nEstablece en bytes el tamaño máximo del cuerpo de una petición HTTP. Es útil para limitar los datos recibidos en formularios y subidas de archivos.\n\nEjemplo: `LimitRequestBody 1048576` limita el cuerpo completo a 1 MiB. MaxRequestWorkers regula concurrencia, KeepAliveTimeout espera entre peticiones y ExpiresByType vigencia en caché.",
    "options": [
      "MaxRequestWorkers.",
      "KeepAliveTimeout.",
      "ExpiresByType.",
      "LimitRequestBody."
    ],
    "correct": [
      3
    ],
    "code": "",
    "check": "",
    "section": "2.14. Directivas de seguridade e optimización de Apache — LimitRequestBody",
    "reference": "PDF original UD2, pág. 38",
    "sourcePage": 38,
    "conceptGroup": "U2-body",
    "optionFeedback": [
      "MaxRequestWorkers limita la concurrencia, no los bytes recibidos.",
      "KeepAliveTimeout regula la espera entre peticiones persistentes.",
      "ExpiresByType configura la validez en caché por tipo de contenido.",
      "LimitRequestBody establece un límite en bytes para el cuerpo de la solicitud."
    ]
  },
  {
    "id": "DES-R19-U2-132",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Un administrador quiere proteger un servidor Apache que recibe credenciales de usuarios. Explica cuatro medidas de seguridad complementarias e indica qué riesgo reduce cada una.",
    "solution": "La seguridad del servidor requiere proteger la comunicación, controlar la exposición en red, mantener el software y observar la actividad.\n\nHTTPS: cifra el tráfico y protege las credenciales durante el transporte.\n\nFirewall: restringe las conexiones y deja expuestos solo los puertos necesarios.\n\nActualizaciones: corrigen vulnerabilidades del servidor, módulos y sistema operativo.\n\nRegistros y monitorización: ayudan a detectar errores y actividad sospechosa.\n\nDeben combinarse con permisos, autenticación y autorización adecuados; ninguna sustituye a las demás.\n\nEjemplo: HTTPS protege los datos en tránsito, pero no corrige permisos excesivos en Apache. Un firewall controla conexiones de red, pero no sustituye la autenticación de los usuarios.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**HTTPS** protege las credenciales durante el transporte.\nUn **firewall** reduce los puertos y conexiones expuestos.\nLas **actualizaciones** corrigen vulnerabilidades del sistema y sus componentes.\nLos **registros y la monitorización** ayudan a detectar incidentes; las cuatro medidas se complementan con permisos y autenticación.",
    "section": "2.14. Directivas de seguridade e optimización de Apache — Outras medidas",
    "reference": "PDF original UD2, pág. 39",
    "sourcePage": 39,
    "conceptGroup": "U2-security"
  },
  {
    "id": "DES-R19-U2-133",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "multi",
    "level": "medio",
    "origin": "temario",
    "prompt": "¿Qué medidas contribuyen a mejorar la seguridad de un servidor Apache? Selecciona todas las correctas.",
    "solution": "Contexto: proteger Apache requiere combinar medidas que actúan sobre diferentes riesgos. Ninguna sustituye a todas las demás.\n\nMedidas correctas\n• HTTPS: cifra la comunicación y protege las credenciales durante el transporte.\n• Firewall: restringe las conexiones de red, dejando accesibles solo los puertos necesarios.\n• Actualizaciones: incorporan correcciones de seguridad de Apache, módulos y sistema operativo.\n• Registros y monitorización: permiten detectar errores, actividad sospechosa y problemas de funcionamiento.\n\nMedidas incorrectas\n• Permitir acceso a todos los directorios elimina restricciones necesarias; un 403 puede ser precisamente la respuesta correcta de seguridad.\n• Cargar todos los módulos aumenta la superficie de ataque y puede consumir recursos innecesarios.\n\nEstas medidas deben combinarse con autenticación, permisos y reglas de autorización apropiadas.",
    "options": [
      "Supervisar registros y actividad para detectar problemas.",
      "Permitir acceso a todos los directorios para evitar errores 403.",
      "Utilizar HTTPS para las comunicaciones que contienen credenciales.",
      "Habilitar todos los módulos disponibles aunque no se necesiten.",
      "Restringir los puertos expuestos mediante un firewall.",
      "Mantener Apache, sus módulos y el sistema operativo actualizados."
    ],
    "correct": [
      0,
      2,
      4,
      5
    ],
    "code": "",
    "check": "",
    "section": "2.14. Directivas de seguridade e optimización de Apache — Outras medidas",
    "reference": "PDF original UD2, pág. 39",
    "sourcePage": 39,
    "conceptGroup": "U2-security",
    "optionFeedback": [
      "Observar registros permite detectar errores y actividad sospechosa.",
      "Eliminar restricciones de acceso expone recursos que deberían estar protegidos.",
      "HTTPS protege las credenciales durante su transporte.",
      "Cargar funciones innecesarias aumenta la superficie expuesta y puede consumir recursos.",
      "El firewall permite reducir los puertos y conexiones expuestos.",
      "Las actualizaciones incorporan correcciones de seguridad."
    ]
  },
  {
    "id": "DES-R19-U2-134",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Apache y LDAP se ejecutan en el mismo contenedor. Interpreta el protocolo, la dirección y el puerto de AuthLDAPURL. ¿Por qué se utiliza 127.0.0.1?",
    "solution": "LDAP (Lightweight Directory Access Protocol) permite consultar un directorio centralizado. AuthLDAPURL indica el servidor LDAP y los parámetros para buscar usuarios.\n\nldap://: protocolo LDAP.\n\n127.0.0.1: dirección de loopback del entorno donde se ejecuta Apache. Se usa porque ambos servicios están en el mismo contenedor.\n\n389: puerto convencional LDAP.\n\nLDAPS: utiliza TLS implícito, normalmente en el puerto 636. El prefijo ldap:// no garantiza que la conexión esté cifrada.\n\nLa dirección 127.0.0.1 identifica el propio entorno de ejecución, no una IP del navegador. Si LDAP se ejecutara en otro contenedor, habría que configurar una dirección que Apache pudiera alcanzar.",
    "options": [],
    "correct": [],
    "code": "AuthLDAPURL \"ldap://127.0.0.1:389/ou=usuarios,dc=empresa,dc=test?uid?sub?(objectClass=inetOrgPerson)\"",
    "check": "`ldap://` indica el protocolo y **389** el puerto habitual del directorio.\n**127.0.0.1** se refiere al entorno de Apache: ambos servicios están en el mismo contenedor.\nEl prefijo ldap:// no garantiza cifrado; otro contenedor necesitaría una dirección alcanzable desde Apache.",
    "section": "2.15. Configuración do LDAP na Tarefa02.3 — AuthLDAPURL e enderezo",
    "reference": "PDF original UD2, pág. 39",
    "sourcePage": 39,
    "conceptGroup": "U2-ldap-url"
  },
  {
    "id": "DES-R19-U2-135",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Diferencia el puerto habitual de LDAP del de LDAPS e indica a qué componente se refiere el puerto de AuthLDAPURL.",
    "solution": "LDAP es Lightweight Directory Access Protocol. LDAPS se refiere al uso de LDAP sobre una conexión TLS implícita.\n\nLDAP: puerto habitual 389.\n\nLDAPS con TLS implícito: puerto habitual 636.\n\nEn AuthLDAPURL, el puerto identifica el servicio de directorio con el que se comunica Apache, no el puerto HTTP/HTTPS que utiliza el navegador.\n\nNo confundir los puertos del directorio con HTTP 80 y HTTPS 443. El navegador se conecta a Apache; Apache establece su propia comunicación con el servidor LDAP.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**LDAP:** puerto habitual 389; **LDAPS** con TLS implícito: 636.\nEl puerto de AuthLDAPURL es el del **directorio al que consulta Apache**, no el HTTP/HTTPS del navegador.",
    "section": "2.15. Configuración do LDAP na Tarefa02.3 — AuthLDAPURL e enderezo",
    "reference": "PDF original UD2, pág. 39",
    "sourcePage": 39,
    "conceptGroup": "U2-ldap-ports"
  },
  {
    "id": "DES-R19-U2-136",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Identifica la unidad organizativa, los componentes del dominio y la base de búsqueda de esta configuración. Escribe el DN de alumno2 si su entrada está directamente bajo esa unidad.",
    "solution": "LDAP organiza las entradas de un directorio de forma jerárquica. DN (Distinguished Name) identifica una entrada por su nombre completo en esa jerarquía.\n\nou=usuarios: unidad organizativa usuarios.\n\ndc=empresa y dc=test: componentes del dominio empresa.test.\n\nBase de búsqueda: ou=usuarios,dc=empresa,dc=test.\n\nDN de alumno2:\nuid=alumno2,ou=usuarios,dc=empresa,dc=test\n\nEl DN identifica la posición de una entrada en la jerarquía.\n\nou significa Organizational Unit; dc, Domain Component; uid identifica el usuario en el ejemplo. La base define desde dónde se busca, mientras el DN identifica una entrada concreta.",
    "options": [],
    "correct": [],
    "code": "ou=usuarios,dc=empresa,dc=test",
    "check": "**ou=usuarios** identifica la unidad organizativa; **dc=empresa,dc=test**, los componentes del dominio.\nLa base de búsqueda es `ou=usuarios,dc=empresa,dc=test`.\nEl DN solicitado es `uid=alumno2,ou=usuarios,dc=empresa,dc=test`.",
    "section": "2.15. Configuración do LDAP na Tarefa02.3 — Localización dos usuarios",
    "reference": "PDF original UD2, pág. 40",
    "sourcePage": 40,
    "conceptGroup": "U2-ldap-dn"
  },
  {
    "id": "DES-R19-U2-137",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "En un directorio LDAP (Lightweight Directory Access Protocol), las entradas se organizan jerárquicamente. Relaciona ou, dc, uid y DN con su significado.",
    "solution": "Contexto: LDAP (Lightweight Directory Access Protocol) permite consultar y organizar información de forma centralizada en una estructura jerárquica de directorio. Se utiliza habitualmente para gestionar usuarios y grupos.\n\nComponentes y significado\n• ou (Organizational Unit): unidad organizativa que agrupa entradas, por ejemplo ou=usuarios.\n• dc (Domain Component): componente del dominio, por ejemplo dc=empresa,dc=test representa empresa.test.\n• uid (user identifier): atributo usado en el ejemplo para localizar el nombre del usuario, como uid=alumno1.\n• DN (Distinguished Name): nombre distinguido que identifica una entrada por su posición completa en el directorio.\n\nEjemplo: uid=alumno1,ou=usuarios,dc=empresa,dc=test es el DN de alumno1 si está directamente bajo esa unidad. Un uid no es por sí solo el DN completo.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.15. Configuración do LDAP na Tarefa02.3 — Localización dos usuarios",
    "reference": "PDF original UD2, pág. 40",
    "sourcePage": 40,
    "conceptGroup": "U2-ldap-dn",
    "pairs": [
      {
        "left": "ou",
        "right": "Unidad organizativa"
      },
      {
        "left": "dc",
        "right": "Componente del dominio"
      },
      {
        "left": "uid",
        "right": "Atributo que identifica el nombre de usuario en el ejemplo"
      },
      {
        "left": "DN",
        "right": "Nombre distinguido que identifica una entrada"
      }
    ]
  },
  {
    "id": "DES-R19-U2-138",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "El usuario alumno1 está directamente bajo ou=usuarios y alumno2 bajo una unidad organizativa hija de usuarios. Si ambos cumplen el filtro y sus uid coinciden con los respectivos nombres buscados, ¿cuál puede localizarse con one y cuál con sub?",
    "solution": "La base de búsqueda LDAP es el punto de partida dentro de un directorio jerárquico; el ámbito determina qué niveles se inspeccionan.\n\none: busca solo en el nivel inmediatamente inferior a la base; localiza alumno1, pero no alumno2 si está en una unidad más profunda.\n\nsub: incluye la base y todos sus descendientes; puede localizar a ambos.\n\nEl uid y el filtro deben coincidir igualmente.\n\nbase examinaría únicamente la entrada base, sin localizar a ninguno de los dos usuarios hijos. one y sub permiten niveles distintos, pero también deben cumplirse el atributo y el filtro de búsqueda.",
    "options": [],
    "correct": [],
    "code": "AuthLDAPURL \"ldap://127.0.0.1:389/ou=usuarios,dc=empresa,dc=test?uid?one?(objectClass=inetOrgPerson)\"",
    "check": "Con **one** se localiza alumno1, que está directamente bajo la base, pero no alumno2, situado más abajo.\nCon **sub** pueden localizarse ambos porque incluye todos los descendientes.\nEl nombre buscado y el filtro también deben coincidir.",
    "section": "2.15. Configuración do LDAP na Tarefa02.3 — Ámbito da busca e filtro",
    "reference": "PDF original UD2, pág. 40",
    "sourcePage": 40,
    "conceptGroup": "U2-ldap-scope",
    "comparison": {
      "headers": [
        "Ámbito",
        "Entradas examinadas",
        "Usuarios del ejemplo"
      ],
      "rows": [
        [
          "base",
          "Solo la propia entrada base.",
          "Ninguno de sus usuarios hijos."
        ],
        [
          "one",
          "Hijos directos de la base.",
          "alumno1."
        ],
        [
          "sub",
          "Base y todos los descendientes.",
          "alumno1 y alumno2."
        ]
      ]
    }
  },
  {
    "id": "DES-R19-U2-139",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "En un directorio LDAP (Lightweight Directory Access Protocol), una búsqueda comienza en una entrada base. ¿Qué ámbito permite consultar únicamente esa entrada, sin recorrer sus descendientes?",
    "solution": "Respuesta correcta: base.\n\nLDAP (Lightweight Directory Access Protocol) es un protocolo de acceso a un directorio jerárquico. La base de búsqueda indica desde qué entrada se inicia una consulta y el ámbito determina qué parte del árbol se recorre.\n\nÁmbitos y diferencia\n• base: consulta únicamente la propia entrada base.\n• one: consulta únicamente las entradas del nivel inmediatamente inferior.\n• sub: consulta la base y todos sus descendientes.\n\nuid no es un ámbito: es el atributo que Apache utiliza en el ejemplo para localizar el nombre de usuario.\n\nEjemplo: con base ou=usuarios,dc=empresa,dc=test, el ámbito base examina esa unidad, no los usuarios situados bajo ella; one examina sus hijos directos y sub también los niveles más profundos.",
    "options": [
      "sub.",
      "uid.",
      "one.",
      "base."
    ],
    "correct": [
      3
    ],
    "code": "",
    "check": "",
    "section": "2.15. Configuración do LDAP na Tarefa02.3 — Ámbito da busca e filtro",
    "reference": "PDF original UD2, pág. 40",
    "sourcePage": 40,
    "conceptGroup": "U2-ldap-scope",
    "optionFeedback": [
      "sub incluye la base y todos sus descendientes.",
      "uid es un atributo de usuario, no un ámbito de búsqueda.",
      "one examina el nivel inmediatamente inferior, no la propia base.",
      "base consulta exclusivamente la entrada que sirve como punto de partida."
    ]
  },
  {
    "id": "DES-R19-U2-140",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "En el fragmento siguiente, ¿qué función desempeñan uid y (objectClass=inetOrgPerson)? ¿Qué ocurre si una entrada coincide con el nombre de usuario, pero no pertenece a esa clase?",
    "solution": "En AuthLDAPURL, Apache especifica cómo buscar usuarios dentro del directorio LDAP. El atributo, ámbito y filtro son condiciones complementarias.\n\nuid: atributo que Apache utiliza para buscar el nombre de usuario.\n\nsub: ámbito que incluye la base y todos sus descendientes.\n\nobjectClass=inetOrgPerson: filtro que limita los resultados a las entradas de esa clase.\n\nUna entrada con uid coincidente pero que no cumple el filtro queda excluida de los resultados.\n\nEjemplo: un uid=alumno1 coincidente no basta si la entrada no cumple el filtro objectClass=inetOrgPerson. El filtro restringe qué clase de entradas se considera para la búsqueda.",
    "options": [],
    "correct": [],
    "code": "?uid?sub?(objectClass=inetOrgPerson)",
    "check": "**uid** es el atributo utilizado para buscar el nombre de usuario.\n**sub** define el ámbito y **objectClass=inetOrgPerson** filtra las entradas por clase.\nUna entrada con uid coincidente pero que no cumple el filtro queda excluida.",
    "section": "2.15. Configuración do LDAP na Tarefa02.3 — Ámbito da busca e filtro",
    "reference": "PDF original UD2, pág. 40",
    "sourcePage": 40,
    "conceptGroup": "U2-ldap-filter"
  },
  {
    "id": "DES-R19-U2-141",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "¿Qué identidad describe AuthLDAPBindDN y a quién corresponde AuthLDAPBindPassword? ¿Son necesariamente las credenciales del usuario que abre la web?",
    "solution": "AuthLDAPURL indica dónde y cómo buscar usuarios. AuthLDAPBindDN y AuthLDAPBindPassword identifican la cuenta de consulta que Apache utiliza para localizar entradas.\n\nAuthLDAPBindDN: identifica la cuenta de consulta apache-reader.\n\nAuthLDAPBindPassword: contiene la contraseña de esa cuenta.\n\nNo son las credenciales del usuario que intenta acceder a la web. Apache utiliza la cuenta de consulta para localizar la entrada del usuario y después comprueba mediante LDAP la contraseña que este ha introducido.\n\nDN significa Distinguished Name (nombre distinguido). En la práctica, la cuenta apache-reader consulta LDAP; alumno1 es quien introduce sus credenciales en el navegador. No hay que publicar la contraseña de consulta.",
    "options": [],
    "correct": [],
    "code": "AuthLDAPBindDN \"cn=apache-reader,ou=usuarios,dc=empresa,dc=test\"\nAuthLDAPBindPassword \"<contraseña de la cuenta de consulta>\"",
    "check": "**AuthLDAPBindDN** identifica la cuenta de consulta apache-reader mediante su DN.\n**AuthLDAPBindPassword** contiene la contraseña de esa cuenta, que debe protegerse.\nNo son necesariamente las credenciales del visitante; Apache consulta con una cuenta y verifica la identidad de otra.",
    "section": "2.15. Configuración do LDAP na Tarefa02.3 — Conta de consulta",
    "reference": "PDF original UD2, pág. 41",
    "sourcePage": 41,
    "conceptGroup": "U2-ldap-bind"
  },
  {
    "id": "DES-R19-U2-142",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Apache utiliza la cuenta apache-reader para consultar LDAP y alumno1 intenta iniciar sesión en una web protegida. ¿Qué función tiene cada cuenta y por qué no son intercambiables?",
    "solution": "En la configuración de LDAP de la práctica hay dos identidades: la cuenta de servicio de Apache y la persona que solicita acceso a la web.\n\napache-reader: cuenta de servicio utilizada por Apache para consultar el directorio y localizar la entrada del usuario.\n\nalumno1: usuario que introduce sus propias credenciales para acceder a la web.\n\nLa contraseña de apache-reader no sustituye a la de alumno1: una permite consultar el directorio y la otra se utiliza para autenticar al usuario.\n\nAuthLDAPBindDN y AuthLDAPBindPassword pertenecen a la primera. El navegador entrega las credenciales de la segunda mediante HTTP Basic. Confundir ambas impediría entender el proceso de verificación.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "**apache-reader** es la cuenta de servicio con la que Apache consulta el directorio.\n**alumno1** es el visitante que debe acreditar su identidad con sus propias credenciales.\nLa contraseña de consulta no sustituye a la del visitante.",
    "section": "2.15. Configuración do LDAP na Tarefa02.3 — Conta de consulta",
    "reference": "PDF original UD2, pág. 41",
    "sourcePage": 41,
    "conceptGroup": "U2-ldap-bind"
  },
  {
    "id": "DES-R19-U2-143",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Describe el proceso desde que el navegador envía credenciales HTTP Basic hasta que Apache consulta LDAP y verifica al usuario. Explica el papel de AuthLDAPURL, AuthLDAPBindDN y AuthLDAPBindPassword.",
    "solution": "LDAP significa Lightweight Directory Access Protocol y permite consultar un directorio centralizado. HTTP Basic es el mecanismo mediante el que el navegador envía credenciales a Apache.\n\n1. El navegador envía las credenciales HTTP Basic a Apache (HTTPS protege el transporte).\n\n2. AuthLDAPURL establece la dirección del servidor LDAP y la base, atributo, ámbito y filtro de búsqueda.\n\n3. Apache utiliza AuthLDAPBindDN y AuthLDAPBindPassword para consultar el directorio con su cuenta de servicio y localizar la entrada del usuario.\n\n4. Apache verifica mediante LDAP las credenciales del usuario que intenta entrar.\n\n5. Las reglas de autorización deciden si esa identidad puede acceder.\n\nEl navegador no se conecta directamente a LDAP.\n\nLa autenticación y la autorización son pasos distintos: verificar la contraseña del usuario no implica que cumpla todas las reglas Require de acceso.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "El navegador envía credenciales **HTTP Basic a Apache**; HTTPS protege ese transporte.\n**AuthLDAPURL** fija servidor, base, atributo, ámbito y filtro de búsqueda.\n**BindDN y BindPassword** identifican la cuenta de consulta para localizar la entrada; después se verifican las credenciales del visitante.\nLas reglas **Require** deciden la autorización; el navegador no consulta directamente LDAP.",
    "section": "2.15. Configuración do LDAP na Tarefa02.3 — Resumo da configuración",
    "reference": "PDF original UD2, págs. 39-42",
    "sourcePage": 42,
    "conceptGroup": "U2-ldap-full"
  },
  {
    "id": "DES-R19-U2-144",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "multi",
    "level": "medio",
    "origin": "temario",
    "prompt": "Un sitio web protegido por HTTP Basic utiliza LDAP (Lightweight Directory Access Protocol) para verificar las credenciales. ¿Qué afirmaciones sobre la configuración de Apache y la búsqueda en el directorio son correctas? Selecciona todas las correctas.",
    "solution": "Contexto: LDAP (Lightweight Directory Access Protocol) permite consultar un directorio centralizado de usuarios. Apache necesita saber dónde buscar y, en el ejemplo de la práctica, identificarse con una cuenta de consulta.\n\nAfirmaciones correctas\n• AuthLDAPURL establece servidor, base de búsqueda, atributo, ámbito y filtro para localizar usuarios.\n• AuthLDAPBindDN indica el nombre distinguido de la cuenta que utiliza Apache para consultar LDAP.\n• AuthLDAPBindPassword establece la contraseña de esa cuenta, que debe mantenerse protegida.\n\nAfirmaciones incorrectas\n• apache-reader es la cuenta de consulta del servidor, no la identidad de todos los visitantes.\n• sub incluye la base y todos sus descendientes. El ámbito base es el que examina solamente la entrada base.\n\nProceso: Apache localiza la entrada mediante la cuenta de consulta y después comprueba con LDAP la contraseña introducida por el usuario que solicita acceso.",
    "options": [
      "La cuenta apache-reader representa necesariamente a todos los usuarios que inician sesión.",
      "El parámetro sub significa que se consulta exclusivamente la entrada base.",
      "AuthLDAPURL indica dónde y cómo localizar los usuarios.",
      "AuthLDAPBindPassword debe protegerse porque contiene la contraseña de dicha cuenta.",
      "AuthLDAPBindDN identifica la cuenta de consulta de Apache."
    ],
    "correct": [
      2,
      3,
      4
    ],
    "code": "",
    "check": "",
    "section": "2.15. Configuración do LDAP na Tarefa02.3 — Resumo da configuración",
    "reference": "PDF original UD2, págs. 39-42",
    "sourcePage": 42,
    "conceptGroup": "U2-ldap-full",
    "optionFeedback": [
      "apache-reader es la cuenta de consulta; no representa la identidad de todos los visitantes.",
      "sub abarca la base y sus descendientes; base consulta solo la entrada inicial.",
      "AuthLDAPURL contiene los parámetros para localizar usuarios.",
      "La contraseña de la cuenta de consulta es un secreto que debe protegerse.",
      "AuthLDAPBindDN identifica la cuenta que Apache usa para consultar el directorio."
    ]
  },
  {
    "id": "DES-R19-U2-145",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Completa el nombre de la directiva: ______ index.html index.php. Debe buscar primero index.html al solicitar un directorio.",
    "solution": "DirectoryIndex. Esta directiva establece los nombres y el orden de búsqueda de los recursos de inicio. Si no existe index.html, Apache intenta localizar index.php.\n\nEjemplo: DirectoryIndex index.html index.php no configura permisos. Si no existe ninguno de esos archivos, Options Indexes y otras reglas determinarán si se genera un listado o se deniega la solicitud.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "La directiva es **DirectoryIndex**.\nEl orden `index.html index.php` hace probar primero HTML y después PHP si no está el primero; no modifica los permisos.",
    "section": "2.4. Directivas de configuración básicas — Localización e presentación do contido",
    "reference": "PDF original UD2, pág. 8",
    "sourcePage": 8,
    "conceptGroup": "U2-index",
    "format": "fill"
  },
  {
    "id": "DES-R19-U2-146",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Completa la ruta del fichero de Ubuntu que contiene habitualmente las directivas Listen: /etc/apache2/________.",
    "solution": "ports.conf. El fichero /etc/apache2/ports.conf contiene la configuración de los puertos en los que Apache escucha. No es el archivo del sitio virtual por defecto.\n\nEjemplo: Listen 8080 indica el puerto de escucha. El archivo 000-default.conf configura el sitio virtual predeterminado; apache2.conf incorpora la configuración general y otros ficheros.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "El archivo es **ports.conf**, ruta `/etc/apache2/ports.conf`.\nContiene las escuchas definidas con Listen; el sitio predeterminado se configura en otro archivo.",
    "section": "2.2. Ficheiros de configuración de Apache — Directorio de configuración",
    "reference": "PDF original UD2, pág. 6",
    "sourcePage": 6,
    "conceptGroup": "U2-configfiles",
    "format": "fill"
  },
  {
    "id": "DES-R19-U2-147",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "En un LogFormat de Apache, ¿qué especificador registra el código de estado HTTP final enviado al cliente?",
    "solution": "%>s. Este especificador registra el estado final de la respuesta, por ejemplo 200, 401 o 404. Se diferencia de %r, que contiene la línea de petición HTTP.\n\nEn un registro combined, LogFormat define los campos y CustomLog selecciona el formato para un archivo de accesos. %>s permite distinguir resultados como 200 OK, 401 Unauthorized y 404 Not Found.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "El especificador es **%>s**.\nRegistra el estado HTTP **final** de la respuesta, no la línea de petición que representa %r.",
    "section": "2.12. Xestión de rexistros (logs) — Campos do formato combined",
    "reference": "PDF original UD2, pág. 30",
    "sourcePage": 30,
    "conceptGroup": "U2-log-fields",
    "format": "fill"
  },
  {
    "id": "DES-R19-U2-148",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "short",
    "level": "medio",
    "origin": "temario",
    "prompt": "Completa la directiva de Prefork que establece el mínimo de procesos libres que se intenta mantener: ______ 5.",
    "solution": "MinSpareServers. Establece el mínimo de procesos libres que Apache intenta mantener disponibles para nuevas peticiones; no determina el número de procesos iniciales ni la capacidad máxima.\n\nPrefork utiliza procesos independientes para atender peticiones. MinSpareServers mantiene una reserva de procesos libres; StartServers regula los iniciales y MaxRequestWorkers limita la concurrencia.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "La directiva es **MinSpareServers**.\nRegula el mínimo de procesos **libres**, no los iniciales ni el máximo de peticiones simultáneas.",
    "section": "2.13. Módulo de monitorización: mod_status — Configuración dos workers",
    "reference": "PDF original UD2, pág. 32",
    "sourcePage": 32,
    "conceptGroup": "U2-prefork-config",
    "format": "fill"
  },
  {
    "id": "DES-R19-U2-149",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "En /var/www/html/ciclos existe index.html y está incluido en DirectoryIndex. Con los permisos adecuados, ¿mostrará Apache un 403 por tener desactivado Indexes al acceder a /ciclos/?",
    "solution": "DirectoryIndex selecciona un fichero de inicio cuando se solicita la URL de un directorio. Options Indexes controla la generación automática de listados cuando no existe tal fichero.\n\nNo por el mero hecho de desactivar Indexes. Apache encuentra index.html y puede entregarlo porque no necesita generar un listado automático.\n\nOptions -Indexes solo impide ese listado; DirectoryIndex indica el fichero de inicio. Si se eliminase el índice y no existiese otro, el listado no estaría disponible y se podría obtener un 403.\n\nSiempre que index.html figure entre los índices configurados y se pueda servir, no hace falta mostrar el listado del directorio.",
    "options": [],
    "correct": [],
    "code": "<Directory /var/www/html/ciclos>\n    Options -Indexes\n    DirectoryIndex index.html\n    Require all granted\n</Directory>",
    "check": "Apache puede entregar **index.html**; no genera un 403 por el mero hecho de desactivar Indexes.\nDirectoryIndex encuentra un documento de inicio y no necesita crear un listado.",
    "section": "2.5. Directivas de bloque — Directory",
    "reference": "PDF original UD2, págs. 8–10",
    "sourcePage": 10,
    "conceptGroup": "U2-directory-noindex",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-150",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "El directorio no tiene fichero de índice y el módulo encargado del listado está disponible. ¿Qué se obtiene al acceder a él con esta configuración? Supón que los permisos del sistema de archivos son suficientes.",
    "solution": "Options +Indexes habilita la generación automática de listados cuando no hay un archivo de inicio seleccionado por DirectoryIndex.\n\nSe puede generar y mostrar el listado automático de archivos porque Indexes está habilitado y la regla de autorización permite el acceso.\n\nSi se sustituyera +Indexes por -Indexes, no se generaría el listado.\n\nLa disponibilidad del listado y la autorización son condiciones distintas.\n\nRequire all granted es la autorización del ejemplo. Si se cambiara por Require all denied, habilitar Indexes no permitiría acceder al listado.",
    "options": [],
    "correct": [],
    "code": "<Directory /var/www/html/ciclos>\n    Options +Indexes\n    Require all granted\n</Directory>",
    "check": "Se puede generar el **listado automático**, porque no hay índice y se cumplen módulo, opciones y permisos.\n**+Indexes** habilita la función y **Require all granted** autoriza el acceso; ambas condiciones cumplen papeles distintos.",
    "section": "2.5. Directivas de bloque — Directory",
    "reference": "PDF original UD2, pág. 10",
    "sourcePage": 10,
    "conceptGroup": "U2-directory-noindex",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-151",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "Se habilita Indexes, pero se deniega el acceso al directorio. Si no intervienen reglas adicionales, ¿puede un cliente listar el contenido o descargar directamente un archivo?",
    "solution": "Un directorio puede tener habilitada una funcionalidad y, al mismo tiempo, estar protegido mediante una regla de autorización.\n\nNo.\n\nRequire all denied deniega el acceso a los recursos seleccionados.\n\nAunque Indexes esté habilitado, la autorización impide obtener tanto el listado como los archivos individuales.\n\nOptions regula una funcionalidad del directorio, no concede permisos de acceso.\n\nEl código 403 Forbidden es la respuesta habitual si se deniega el acceso. No es lo mismo que el 404, que señala que el recurso solicitado no se ha encontrado.",
    "options": [],
    "correct": [],
    "code": "<Directory /var/www/html/ciclos>\n    Options +Indexes\n    Require all denied\n</Directory>",
    "check": "**No puede obtener ni el listado ni los archivos**: Require all denied deniega el acceso.\nHabilitar Indexes no concede autorización; normalmente se obtiene 403.",
    "section": "2.5. Directivas de bloque — Directory",
    "reference": "PDF original UD2, pág. 10",
    "sourcePage": 10,
    "conceptGroup": "U2-directory-noindex",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-152",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "Se quiere impedir la descarga de copias .bak y .old, pero no bloquear un archivo manual.old.pdf. ¿Cumple el patrón ese objetivo?",
    "solution": "FilesMatch selecciona nombres mediante expresiones regulares; en este ejemplo se aplica una regla para proteger copias de seguridad.\n\nSí, porque el símbolo $ exige que .bak o .old estén al final del nombre. manual.old.pdf acaba en .pdf y no coincide. manual.old sí coincide y queda denegado por la regla.\n\nEl criterio es el nombre del archivo dentro del ámbito configurado.\n\nEl punto escapado representa un punto literal; la alternativa bak|old selecciona una de esas extensiones y $ exige el final del nombre. Así no se bloquea manual.old.pdf solo por contener .old.",
    "options": [],
    "correct": [],
    "code": "<FilesMatch \"\\.(bak|old)$\">\n    Require all denied\n</FilesMatch>",
    "check": "**Sí cumple** el objetivo: selecciona archivos terminados en .bak o .old.\n`$` exige el final: manual.old.pdf termina en .pdf y no coincide, mientras manual.old sí queda denegado.",
    "section": "2.5. Directivas de bloque — FilesMatch",
    "reference": "PDF original UD2, pág. 11",
    "sourcePage": 11,
    "conceptGroup": "U2-filesmatch",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-153",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "develop",
    "level": "alto",
    "origin": "temario",
    "prompt": "Web1 y web2 apuntan al mismo directorio compartido. Con el módulo de listado disponible, sin índices ni otras reglas aplicables, y con permisos suficientes, ¿qué ve el cliente en cada sitio?",
    "solution": "VirtualHost permite configurar sitios diferentes dentro del mismo Apache. Directory selecciona una ruta física y Options controla funcionalidades de esa ruta.\n\nweb1.test: puede mostrar el listado porque Options +Indexes lo permite y Require all granted autoriza el acceso.\n\nweb2.test: no genera el listado debido a Options -Indexes; sin índice, puede devolver 403.\n\nLos bloques son específicos de sus respectivos VirtualHosts aunque compartan ruta física. Los archivos individuales siguen siendo accesibles si los permisos lo permiten.\n\nLa misma ubicación física no obliga a ambos sitios a mostrar el mismo contenido de listado: sus configuraciones específicas pueden ser diferentes.",
    "options": [],
    "correct": [],
    "code": "<VirtualHost *:80>\n    ServerName web1.test\n    Alias /compartido/ /var/www/compartido/\n    <Directory /var/www/compartido>\n        Options +Indexes\n        Require all granted\n    </Directory>\n</VirtualHost>\n<VirtualHost *:80>\n    ServerName web2.test\n    Alias /compartido/ /var/www/compartido/\n    <Directory /var/www/compartido>\n        Options -Indexes\n        Require all granted\n    </Directory>\n</VirtualHost>",
    "check": "**web1** puede mostrar el listado porque tiene +Indexes y acceso permitido.\n**web2** no lo muestra por -Indexes; sin índice puede responder 403.\nLas reglas están dentro de cada VirtualHost y pueden diferir aunque compartan ruta física.",
    "section": "2.7. Exemplo de contexto da directiva",
    "reference": "PDF original UD2, págs. 13-17",
    "sourcePage": 17,
    "conceptGroup": "U2-vhost-dir"
  },
  {
    "id": "DES-R19-U2-154",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "match",
    "level": "medio",
    "origin": "temario",
    "prompt": "Apache utiliza HTTP Basic para solicitar credenciales al navegador y puede verificarlas en un fichero local o en LDAP (Lightweight Directory Access Protocol). Relaciona cada fuente de verificación con los dos módulos que utiliza.",
    "solution": "Contexto: HTTP Basic es el mecanismo mediante el cual el navegador entrega usuario y contraseña a Apache. La fuente de autenticación determina dónde se verifican esos datos.\n\nRelaciones correctas\n• Fichero local: mod_auth_basic implementa Basic y mod_authn_file verifica las credenciales en un fichero, por ejemplo .htpasswd.\n• LDAP: mod_auth_basic mantiene el intercambio Basic y mod_authnz_ldap integra la comprobación de credenciales con el directorio LDAP (Lightweight Directory Access Protocol).\n\nEn ambos casos, el navegador recibe WWW-Authenticate cuando se le solicitan credenciales y envía Authorization con datos codificados en Base64. HTTPS protege el transporte.\n\nLa diferencia está en la fuente que consulta Apache, no en cómo el navegador presenta las credenciales.",
    "options": [],
    "correct": [],
    "code": "",
    "check": "",
    "section": "2.11. Autenticación e control de acceso — HTTP Basic",
    "reference": "PDF original UD2, pág. 25",
    "sourcePage": 25,
    "conceptGroup": "U2-auth-provider-modules",
    "pairs": [
      {
        "left": "Fichero local",
        "right": "mod_auth_basic y mod_authn_file"
      },
      {
        "left": "LDAP",
        "right": "mod_auth_basic y mod_authnz_ldap"
      }
    ]
  },
  {
    "id": "DES-R19-U2-155",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "single",
    "level": "medio",
    "origin": "temario",
    "prompt": "En una zona protegida por HTTP Basic, Apache verifica las credenciales en un fichero local. Un administrador cambia Require valid-user por Require user ana y mantiene AuthBasicProvider file. ¿Qué cambia en el acceso?",
    "solution": "Respuesta correcta: ahora solo ana satisface la regla de autorización; la comprobación de credenciales sigue utilizando el fichero.\n\nAntes: Require valid-user permitía el acceso a cualquier usuario que se autenticara correctamente. Si Ana y Luis tienen credenciales válidas, ambos satisfacen esa regla.\n\nDespués: Require user ana exige que la identidad autenticada sea ana. Luis puede tener una contraseña correcta y aun así no estar autorizado.\n\nAuthBasicProvider file selecciona la fuente de verificación de las credenciales (un fichero local como .htpasswd). Se conserva, por tanto no cambia la fuente ni desaparece la comprobación de contraseñas.\n\nPor qué no las demás: el nombre de la zona se establece con AuthName, no con Require. Tampoco se cambia automáticamente a LDAP ni se elimina la autenticación. Autenticar es comprobar identidad; autorizar es decidir acceso.",
    "options": [
      "Todos los usuarios válidos conservan acceso, pero cambia el nombre de la zona.",
      "La autorización pasa a exigir la identidad ana; la verificación de las credenciales sigue utilizando el fichero.",
      "Apache deja de comprobar contraseñas porque conoce el nombre de Ana.",
      "El servidor deja de usar HTTP Basic y pasa automáticamente a LDAP."
    ],
    "correct": [
      1
    ],
    "code": "",
    "check": "",
    "section": "2.11. Autenticación e control de acceso — Directivas de autorización: Require",
    "reference": "PDF original UD2, pág. 27",
    "sourcePage": 27,
    "conceptGroup": "U2-require-user",
    "optionFeedback": [
      "El nombre de la zona corresponde a AuthName; la regla de autorización sí ha cambiado.",
      "Se mantiene el proveedor file y la autorización pasa de cualquier usuario válido a ana.",
      "Sigue siendo necesario verificar que las credenciales pertenecen a Ana.",
      "Require no cambia automáticamente el mecanismo Basic ni el proveedor a LDAP."
    ]
  },
  {
    "id": "DES-R19-U2-156",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "El registro siguiente está en formato combined. ¿Qué significan los dos guiones después de la IP y qué indica 404?",
    "solution": "El formato combined es un formato de access log que registra cliente, identidad, solicitud y estado, entre otros datos.\n\nPrimer guion (%l): no consta identidad obtenida mediante identd.\n\nSegundo guion (%u): no consta un usuario autenticado en el registro.\n\n404: el servidor no ha encontrado el recurso solicitado.\n\nLos guiones no prueban que se haya producido un intento de autenticación.\n\nUn código 404 indica recurso no encontrado; no equivale a un fallo de autenticación 401. El primer guion y el segundo corresponden a campos distintos, aunque se representen igual cuando no hay información.",
    "options": [],
    "correct": [],
    "code": "192.168.1.30 - - [28/Nov/2026:13:00:00 +0100] \"GET /noexiste.html HTTP/1.1\" 404 560 \"-\" \"Mozilla/5.0\"",
    "check": "El primer guion corresponde a **%l**, identidad identd no disponible.\nEl segundo corresponde a **%u**, usuario autenticado no registrado.\n**404** significa recurso no encontrado; los guiones no prueban por sí solos un intento fallido de autenticación.",
    "section": "2.12. Xestión de rexistros (logs) — Campos do formato combined",
    "reference": "PDF original UD2, pág. 30",
    "sourcePage": 30,
    "conceptGroup": "U2-log-identd",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-157",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "Apache usa Prefork y muestra dos procesos libres. ¿Qué directiva del ejemplo indica que se intentará aumentar esa reserva? ¿Qué diferencia hay con el máximo de procesos libres?",
    "solution": "Prefork utiliza procesos independientes. Los spare servers son procesos libres que pueden atender nuevas peticiones.\n\nMinSpareServers 5: intenta mantener al menos cinco procesos libres. Si hay dos, la reserva es inferior al mínimo.\n\nMaxSpareServers 10: indica el máximo de procesos libres que se intenta mantener, no la capacidad total simultánea.\n\nLa creación de procesos también depende de los límites de configuración y de los recursos disponibles.\n\nMinSpareServers y MaxSpareServers regulan la reserva libre; MaxRequestWorkers limita la capacidad simultánea. No deben confundirse trabajadores disponibles con el total de trabajadores.",
    "options": [],
    "correct": [],
    "code": "MinSpareServers 5\nMaxSpareServers 10",
    "check": "**MinSpareServers 5** indica que se intenta aumentar la reserva si solo hay dos libres.\n**MaxSpareServers 10** regula el máximo de libres, no la concurrencia total.\nEl ajuste sigue limitado por recursos y otras directivas.",
    "section": "2.13. Módulo de monitorización: mod_status — Configuración dos workers",
    "reference": "PDF original UD2, pág. 32",
    "sourcePage": 32,
    "conceptGroup": "U2-prefork-config",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-158",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "Suponiendo que mod_expires está cargado y no hay otras reglas de expiración, ¿recibe una respuesta JSON el mismo tiempo de validez que una imagen PNG con esta configuración?",
    "solution": "mod_expires puede establecer tiempos de validez distintos para los recursos dependiendo de su tipo MIME (tipo de contenido HTTP).\n\nPNG: vigencia de un mes desde el acceso.\n\nJSON: vigencia de un día desde el acceso.\n\nExpiresByType aplica políticas distintas según el tipo MIME; no fija el mismo plazo para todos los recursos.\n\nEjemplo: un documento JSON que cambia con frecuencia puede tener una validez menor que una imagen que cambia poco. El plazo no implica que el cliente conserve físicamente el recurso durante todo ese tiempo.",
    "options": [],
    "correct": [],
    "code": "<IfModule mod_expires.c>\n    ExpiresActive On\n    ExpiresByType image/png \"access plus 1 month\"\n    ExpiresByType application/json \"access plus 1 day\"\n</IfModule>",
    "check": "La respuesta **PNG** tiene un mes de validez y la **JSON**, un día.\nLos plazos se cuentan desde el acceso y se seleccionan por tipo MIME; no son iguales.",
    "section": "2.14. Directivas de seguridade e optimización de Apache — Caché HTTP",
    "reference": "PDF original UD2, pág. 38",
    "sourcePage": 38,
    "conceptGroup": "U2-expires",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-159",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "El cuerpo de una petición mide 1200000 bytes y el de otra mide 800000 bytes. ¿Cuál supera el límite de la configuración? ¿Significa que la otra se aceptará necesariamente?",
    "solution": "LimitRequestBody regula el tamaño permitido del cuerpo de una solicitud, expresado en bytes. Un MiB equivale a 1024 × 1024 bytes.\n\n1200000 bytes: supera el límite de 1048576 bytes (1 MiB).\n\n800000 bytes: no lo supera.\n\nLa segunda solicitud cumple esta restricción, pero puede incumplir otras condiciones de acceso o validación. LimitRequestBody se aplica al cuerpo completo de la petición.\n\nCumplir el límite es solo una condición: una petición todavía puede ser rechazada por autenticación, autorización o validaciones de la aplicación.",
    "options": [],
    "correct": [],
    "code": "LimitRequestBody 1048576",
    "check": "**1200000 bytes** supera 1048576; **800000 bytes** no lo supera.\nCumplir este límite del cuerpo no garantiza aceptación: otras reglas o validaciones pueden rechazar la petición.",
    "section": "2.14. Directivas de seguridade e optimización de Apache — LimitRequestBody",
    "reference": "PDF original UD2, pág. 38",
    "sourcePage": 38,
    "conceptGroup": "U2-body",
    "codeTask": "interpret"
  },
  {
    "id": "DES-R19-U2-160",
    "subjectId": "despregamento",
    "unit": 2,
    "kind": "code",
    "level": "alto",
    "origin": "temario",
    "prompt": "La base de búsqueda es una unidad organizativa y los usuarios están en entradas hijas. Si se sustituye sub por base, ¿se buscarán todavía esos usuarios?",
    "solution": "LDAP permite consultar un árbol jerárquico de entradas. El ámbito de búsqueda indica qué parte del árbol se inspecciona desde la base elegida.\n\nbase: limita la búsqueda a la entrada ou=usuarios,dc=empresa,dc=test. No incluye a los usuarios situados en entradas hijas.\n\none: busca solo en el nivel inmediatamente inferior a la base.\n\nsub: busca en la base y todos sus descendientes.\n\nCon base no se encontrarán los usuarios de las entradas hijas.\n\nAuthLDAPURL combina el ámbito con un atributo y un filtro. Un usuario con uid correcto no se encontrará si queda fuera del ámbito configurado.",
    "options": [],
    "correct": [],
    "code": "AuthLDAPURL \"ldap://127.0.0.1:389/ou=usuarios,dc=empresa,dc=test?uid?base?(objectClass=inetOrgPerson)\"",
    "check": "**No se buscarán los usuarios hijos**: base examina únicamente la entrada inicial ou=usuarios.\n**one** cubriría los hijos directos y **sub** todos los descendientes; también deben cumplirse atributo y filtro.",
    "section": "2.15. Configuración do LDAP na Tarefa02.3 — Ámbito da busca e filtro",
    "reference": "PDF original UD2, pág. 40",
    "sourcePage": 40,
    "conceptGroup": "U2-ldap-scope",
    "codeTask": "interpret"
  }
];
