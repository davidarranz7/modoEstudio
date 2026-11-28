# ESTUDIO 19 — Banco nuevo de Despregamento

Los casos de configuración y registro son variantes didácticas de los dos PDF, no preguntas oficiales.

## UD1

### DES-R19-U1-001 · short
¿Qué responsabilidades tienen el cliente y el servidor en una arquitectura web cliente-servidor?

**Solución:** El cliente inicia la comunicación enviando una petición HTTP o HTTPS. El servidor recibe y procesa la petición y devuelve una respuesta al cliente.

El navegador, por ejemplo, puede pedir un documento HTML que el servidor entrega como respuesta. No es necesario que los dos componentes ejecuten la misma lógica.

**Referencia:** 1. Arquitecturas web — Cliente-servidor · PDF original UD1, pág. 1

---

### DES-R19-U1-002 · single
Al abrir una página web, ¿qué secuencia representa correctamente el modelo cliente-servidor?

A. El cliente solicita un recurso; el servidor procesa la petición y responde al cliente.
B. El servidor envía una respuesta HTTP antes de recibir la petición correspondiente.
C. El servidor solicita un recurso al navegador, que genera la respuesta HTTP.
D. El cliente escribe directamente en la base de datos y el servidor se limita a mostrar la interfaz.

Respuesta correcta: A

**Solución:** La comunicación comienza con la petición del cliente. El servidor la procesa y devuelve una respuesta. La separación de responsabilidades no exige que el cliente tenga acceso directo a la base de datos.

**Referencia:** 1. Arquitecturas web — Cliente-servidor · PDF original UD1, pág. 1

---

### DES-R19-U1-003 · match
Relaciona cada capa de una aplicación web con su responsabilidad principal.

Relaciones correctas:
- Presentación → Interfaz con la que interactúa el usuario
- Lógica de negocio → Validaciones, reglas y procesamiento
- Datos → Almacenamiento y recuperación de información

**Solución:** La presentación muestra la interfaz; la lógica de negocio decide cómo procesar los datos y aplicar las reglas; la capa de datos conserva y recupera la información. Una interfaz Angular, una lógica PHP y una base de datos relacional son un ejemplo de esa separación.

**Referencia:** 1. Arquitecturas web — Arquitectura en tres capas · PDF original UD1, pág. 1

---

### DES-R19-U1-004 · develop
Una tienda web tiene una interfaz Angular, un servicio Java que valida los pedidos y una base de datos relacional. Identifica las tres capas y explica qué responsabilidad cumple cada una.

**Solución:** Angular pertenece a la capa de presentación: recibe las acciones del usuario y muestra los resultados. El servicio Java pertenece a la lógica de negocio: valida los pedidos y aplica las reglas.

La base de datos corresponde a la capa de datos: almacena y recupera información. La arquitectura separa responsabilidades, no obliga a desplegar cada capa en una máquina distinta.

**Referencia:** 1. Arquitecturas web — Arquitectura en tres capas · PDF original UD1, pág. 1

---

### DES-R19-U1-005 · single
¿En qué capa debe situarse principalmente la regla que impide aceptar un pedido si no hay existencias?

A. Presentación, por ser la capa que contiene el formulario.
B. Datos, por ser la capa que muestra el resultado al cliente.
C. Lógica de negocio.
D. Presentación, porque toda validación debe ejecutarse en JavaScript.

Respuesta correcta: C

**Solución:** Comprobar el stock antes de aceptar el pedido es una regla de negocio. La capa de datos proporciona la información de existencias y la presentación muestra el resultado, pero la decisión pertenece a la lógica de la aplicación.

**Referencia:** 1. Arquitecturas web — Arquitectura en tres capas · PDF original UD1, pág. 1

---

### DES-R19-U1-006 · short
Describe cómo se genera y entrega una página en una aplicación web dinámica convencional.

**Solución:** El navegador envía una petición al servidor. Allí se ejecuta la lógica de la aplicación y se consultan los datos necesarios.

El servidor genera el HTML de la respuesta y lo envía al navegador, que lo representa. PHP y gestores de contenido como WordPress son ejemplos habituales de este modelo.

**Referencia:** 1. Arquitecturas web — Aplicacións web dinámicas convencionais · PDF original UD1, pág. 2

---

### DES-R19-U1-007 · single
Una aplicación PHP genera un documento HTML diferente cada vez que el usuario solicita un producto. ¿Qué caracteriza este modelo?

A. El servidor entrega siempre el mismo documento estático sin ejecutar lógica.
B. Un Service Worker sustituye necesariamente a la lógica del servidor.
C. El navegador recibe únicamente datos y siempre genera todo el HTML con JavaScript.
D. El servidor procesa la petición y genera el HTML que recibe el navegador.

Respuesta correcta: D

**Solución:** En el modelo dinámico convencional el servidor genera la respuesta HTML a partir de la petición, la lógica y los datos. No se exige una SPA ni un Service Worker.

**Referencia:** 1. Arquitecturas web — Aplicacións web dinámicas convencionais · PDF original UD1, pág. 2

---

### DES-R19-U1-008 · short
¿Qué es una SPA y cómo puede cambiar de vista sin recargar completamente el documento?

**Solución:** Una SPA carga inicialmente un documento HTML y los recursos de la aplicación. Después, JavaScript modifica el DOM y actualiza la interfaz; puede solicitar datos al backend mediante peticiones asíncronas. Así cambia de vista sin necesitar una recarga completa del documento en cada navegación.

**Referencia:** 1. Arquitecturas web — SPA — Single Page Application · PDF original UD1, pág. 2

---

### DES-R19-U1-009 · multi
¿Qué afirmaciones describen una SPA según los apuntes?

A. JavaScript puede modificar el DOM tras la carga inicial.
B. Puede separar frontend y backend.
C. Puede obtener datos de una API mediante peticiones asíncronas.
D. Elimina la necesidad de considerar la seguridad del frontend.
E. Necesita generar un documento HTML completo en el servidor en cada cambio de vista.

Respuesta correcta: A, B, C

**Solución:** La actualización del DOM y las peticiones asíncronas permiten una navegación fluida. La separación entre frontend y backend es habitual, aunque la aplicación todavía requiere seguridad y puede tener retos de SEO.

**Referencia:** 1. Arquitecturas web — SPA — Single Page Application · PDF original UD1, pág. 2

---

### DES-R19-U1-010 · develop
Compara una aplicación web dinámica convencional y una SPA indicando dónde se genera o actualiza la interfaz, cómo se obtienen los datos y una ventaja y un inconveniente de cada modelo.

**Solución:** En el modelo convencional, el servidor procesa las peticiones y genera el HTML de respuesta; su arquitectura suele ser más sencilla y rápida de desplegar, pero depende de generar nuevas respuestas para distintas peticiones. En una SPA, tras la carga inicial, JavaScript actualiza el DOM y solicita datos a una API cuando es necesario. Ofrece interacción fluida sin recargas completas, a costa de mayor complejidad del frontend y posibles dificultades de SEO si no se aplican técnicas complementarias.

**Referencia:** 1. Arquitecturas web — SPA — Single Page Application · PDF original UD1, pág. 2

---

### DES-R19-U1-011 · single
Una aplicación entrega el HTML inicial ya generado en el servidor y después continúa la interacción con JavaScript. ¿Qué técnica utiliza?

A. Un proxy inverso que sustituye toda la lógica de presentación.
B. Una SPA exclusivamente renderizada en el cliente desde el inicio.
C. SSR (Server-Side Rendering).
D. Una caché del navegador, necesariamente.

Respuesta correcta: C

**Solución:** El SSR genera el HTML inicial en el servidor. Esto no impide que JavaScript continúe ejecutándose en el cliente después de cargar la página. No se debe confundir el lugar del renderizado inicial con la ubicación de la lógica de negocio.

**Referencia:** 1. Arquitecturas web — SSR — Server-Side Rendering · PDF original UD1, pág. 3

---

### DES-R19-U1-012 · short
¿Qué ventajas y qué coste puede introducir el SSR en comparación con generar inicialmente la interfaz en el cliente?

**Solución:** El SSR puede favorecer el tiempo de carga inicial y la indexación en buscadores porque el navegador recibe HTML ya generado. Su coste es una arquitectura más compleja y parte del procesamiento adicional en el servidor. No garantiza por sí mismo que toda carga sea más rápida.

**Referencia:** 1. Arquitecturas web — SSR — Server-Side Rendering · PDF original UD1, pág. 3

---

### DES-R19-U1-013 · short
Define qué es una PWA y explica por qué sigue siendo una aplicación web aunque pueda instalarse.

**Solución:** Una PWA incorpora capacidades próximas a las aplicaciones instalables, pero sigue siendo una aplicación web accesible mediante una URL. Puede usar recursos como un Service Worker y un Web App Manifest para ofrecer determinadas funciones offline y una experiencia de instalación. No necesita convertirse en una aplicación nativa.

**Referencia:** 1. Arquitecturas web — PWA — Progressive Web App · PDF original UD1, pág. 3

---

### DES-R19-U1-014 · short
¿Qué es un Service Worker y qué papel desempeña entre la aplicación web y la red?

**Solución:** Es un script JavaScript que se ejecuta de manera independiente del código principal de la página, en el entorno del navegador. Puede interceptar peticiones y elegir cómo responder, por ejemplo recurriendo a recursos almacenados en caché o a la red. No es el servidor que ejecuta la lógica de negocio.

**Referencia:** 1. Arquitecturas web — PWA — Service Worker · PDF original UD1, pág. 3

---

### DES-R19-U1-015 · multi
Selecciona las funciones que los apuntes atribuyen habitualmente a un Service Worker.

A. Definir el nombre y los iconos de instalación de la aplicación como función propia del script.
B. Ejecutar en el servidor todas las consultas de la base de datos.
C. Interceptar peticiones y aplicar una estrategia de caché.
D. Permitir que ciertos recursos sigan disponibles sin conexión.
E. Gestionar determinadas tareas de sincronización en segundo plano y notificaciones push.

Respuesta correcta: C, D, E

**Solución:** El Service Worker interviene en las peticiones, la caché, la disponibilidad offline, la sincronización en segundo plano y las notificaciones push, según las capacidades disponibles. El nombre y los iconos se describen en el Web App Manifest; la lógica de negocio del backend no se traslada al Service Worker.

**Referencia:** 1. Arquitecturas web — PWA — Service Worker · PDF original UD1, pág. 3

---

### DES-R19-U1-016 · develop
Una PWA necesita seguir mostrando recursos cuando se pierde la conexión y realizar determinadas tareas pendientes al recuperarla. Explica qué funciones del Service Worker intervienen y qué límites tiene este funcionamiento.

**Solución:** La caché conserva determinados recursos descargados. El Service Worker puede interceptar peticiones y responder con esos recursos si la estrategia lo permite.

La sincronización en segundo plano puede gestionar ciertas tareas cuando se recupera la conexión, dependiendo del soporte del navegador. Esto no significa que todos los recursos estén disponibles offline ni que el backend pueda procesar peticiones sin red.

**Referencia:** 1. Arquitecturas web — PWA — Service Worker · PDF original UD1, pág. 3

---

### DES-R19-U1-017 · single
¿Qué componente describe el nombre, los iconos, el color y el modo de apertura de una PWA instalada?

A. Web App Manifest.
B. Service Worker.
C. API REST.
D. DOM de la página.

Respuesta correcta: A

**Solución:** El manifiesto describe metadatos de instalación y presentación. El Service Worker, en cambio, es un script que interviene en peticiones, caché y otras capacidades de la aplicación. Son componentes complementarios.

**Referencia:** 1. Arquitecturas web — PWA — Web App Manifest · PDF original UD1, pág. 4

---

### DES-R19-U1-018 · short
Distingue las responsabilidades del Web App Manifest y del Service Worker.

**Solución:** El manifiesto describe cómo se presenta e instala la aplicación (nombre, iconos, color y forma de apertura). El Service Worker ejecuta lógica en el navegador, como interceptar peticiones, usar caché o gestionar determinadas tareas offline. Un manifiesto por sí solo no proporciona caché ni sustituye al Service Worker.

**Referencia:** 1. Arquitecturas web — PWA — Web App Manifest · PDF original UD1, pág. 4

---

### DES-R19-U1-019 · short
En el esquema, ¿qué decide el componente situado entre la aplicación web y las dos posibles fuentes de recursos? Explica qué ocurre si un recurso está en caché y no hay conexión.

![Recorte del PDF](public/temario/r19-u1-sw.png)

**Solución:** El Service Worker puede decidir, según su estrategia, si responde con la caché local o solicita el recurso a la red. Si existe una copia válida y la estrategia admite utilizarla, puede entregar esa copia aunque no haya conexión. Un recurso no almacenado no queda automáticamente disponible.

**Referencia:** 1. Arquitecturas web — PWA — Service Worker · PDF original UD1, pág. 4

---

### DES-R19-U1-020 · match
Relaciona cada técnica con su característica principal.

Relaciones correctas:
- SPA → Actualización de la interfaz sin recargar completamente el documento
- SSR → Generación del HTML inicial en el servidor
- PWA → Capacidades web próximas a las de una aplicación instalable

**Solución:** SPA describe principalmente la navegación y actualización de la interfaz; SSR, el lugar donde se genera el HTML inicial; PWA, capacidades como instalación o funcionamiento offline parcial. Estas técnicas no son necesariamente excluyentes.

**Referencia:** 1. Arquitecturas web — Comparativa · PDF original UD1, pág. 4

---

### DES-R19-U1-021 · single
Una aplicación que utiliza SSR no puede continuar ejecutando JavaScript en el navegador.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución:** El SSR genera el HTML inicial en el servidor, pero la aplicación puede continuar interactuando mediante JavaScript tras la carga. El renderizado inicial no impide la ejecución posterior en el cliente.

**Referencia:** 1. Arquitecturas web — Comparativa · PDF original UD1, pág. 4

---

### DES-R19-U1-022 · short
¿Qué caracteriza a una arquitectura de microservicios y por qué pueden utilizarse tecnologías distintas en sus servicios?

**Solución:** La aplicación se divide en servicios independientes, cada uno centrado en una funcionalidad o dominio. Cada servicio puede implementar su propia lógica y gestionar sus datos. Pueden desarrollarse con tecnologías diferentes siempre que dispongan de interfaces que permitan comunicarse con los demás.

**Referencia:** 1. Arquitecturas web — Microservizos · PDF original UD1, pág. 5

---

### DES-R19-U1-023 · single
¿Cuál de las siguientes divisiones se corresponde mejor con el ejemplo de microservicios de comercio electrónico?

A. Un servicio de usuarios, otro de almacén y otro de pedidos, cada uno con sus responsabilidades.
B. Una máquina virtual por cada usuario del comercio, sin separar funcionalidades.
C. Un servicio para todas las páginas HTML, otro para todos los archivos CSS y otro para todos los JavaScript, sin dividir la lógica de negocio.
D. Un único servicio que ejecuta todas las funciones y comparte una sola interfaz interna sin servicios independientes.

Respuesta correcta: A

**Solución:** El ejemplo divide la aplicación por dominios funcionales: usuarios, almacén y pedidos. Separar simplemente los tipos de archivos de presentación no equivale a dividir la lógica de la aplicación en microservicios.

**Referencia:** 1. Arquitecturas web — Microservizos · PDF original UD1, pág. 5

---

### DES-R19-U1-024 · single
¿Qué conjunto de operaciones corresponde a CRUD en un servicio que gestiona usuarios?

A. Crear, consultar, actualizar y eliminar usuarios.
B. Crear conexiones, reutilizarlas, cerrarlas y registrar errores.
C. Cifrar, redirigir, autenticar y descargar usuarios.
D. Compilar, ejecutar, reiniciar y desplegar el servidor.

Respuesta correcta: A

**Solución:** CRUD representa las operaciones básicas de creación, lectura, actualización y eliminación de datos. Un microservicio puede implementar estas operaciones para las entidades de su propio dominio.

**Referencia:** 1. Arquitecturas web — Microservizos · PDF original UD1, pág. 5

---

### DES-R19-U1-025 · develop
En el esquema de comercio electrónico, el servicio de pedidos necesita comprobar el stock y recuperar información del cliente. Explica cómo puede obtener esos datos sin asumir la lógica interna de los otros servicios.

![Recorte del PDF](public/temario/r19-u1-micro.png)

**Solución:** El servicio de pedidos puede enviar peticiones a las interfaces del servicio de almacén para consultar existencias y al servicio de usuarios para obtener datos del cliente. Los apuntes presentan API REST sobre HTTP como una forma habitual de comunicación.

Cada servicio conserva su propia responsabilidad y puede estar desarrollado con una tecnología diferente. No es necesario que pedidos ejecute directamente la lógica interna de almacén o usuarios.

**Referencia:** 1. Arquitecturas web — Comunicación entre microservizos · PDF original UD1, pág. 6

---

### DES-R19-U1-026 · single
Para comunicarse mediante una API REST sobre HTTP, todos los microservicios deben estar programados en el mismo lenguaje.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución:** La comunicación se basa en una interfaz definida. Un servicio Java puede comunicarse con otro PHP o Python mediante HTTP si ambos respetan el contrato de la interfaz.

**Referencia:** 1. Arquitecturas web — Comunicación entre microservizos · PDF original UD1, pág. 6

---

### DES-R19-U1-027 · short
¿Qué es un hipervisor y qué recursos virtuales puede proporcionar a una máquina virtual?

**Solución:** Es una capa de software que gestiona los recursos físicos del anfitrión y permite crear máquinas virtuales independientes. Cada máquina puede disponer de CPU, memoria, almacenamiento y una interfaz de red virtuales, además de ejecutar su propio sistema operativo.

**Referencia:** 2. Virtualización, nube y contenedores — Virtualización · PDF original UD1, pág. 7

---

### DES-R19-U1-028 · single
Dos máquinas virtuales Ubuntu funcionan en un equipo físico. ¿Cuál es la función del hipervisor?

A. Atender exclusivamente las peticiones HTTP de las aplicaciones.
B. Compartir obligatoriamente un único kernel Ubuntu entre las dos máquinas.
C. Sustituir las bibliotecas de espacio de usuario de cada sistema invitado.
D. Gestionar los recursos físicos y proporcionar los entornos virtuales para ambos sistemas.

Respuesta correcta: D

**Solución:** El hipervisor permite ejecutar sistemas operativos independientes sobre el mismo hardware y gestionar sus recursos virtuales. Cada máquina virtual mantiene su propio sistema operativo y kernel.

**Referencia:** 2. Virtualización, nube y contenedores — Virtualización · PDF original UD1, pág. 7

---

### DES-R19-U1-029 · short
Distingue el kernel del espacio de usuario y explica qué componente gestiona la memoria y las comunicaciones de red.

**Solución:** El kernel es el núcleo del sistema operativo y gestiona CPU, memoria, dispositivos, ficheros y comunicaciones de red. El espacio de usuario contiene las aplicaciones, bibliotecas y herramientas que se ejecutan sobre él. Las aplicaciones solicitan servicios al kernel en lugar de acceder normalmente al hardware de forma directa.

**Referencia:** 2. Virtualización, nube y contenedores — O kernel e o espazo de usuario · PDF original UD1, pág. 7

---

### DES-R19-U1-030 · single
Una aplicación necesita abrir un archivo y reservar memoria. ¿Qué componente del sistema operativo gestiona esos recursos?

A. El navegador como parte de la capa de presentación.
B. Las bibliotecas de usuario, sin intervención del kernel.
C. El gestor de contenidos web.
D. El kernel.

Respuesta correcta: D

**Solución:** El kernel proporciona los servicios de acceso a archivos y gestión de memoria. Las aplicaciones del espacio de usuario pueden solicitar esos servicios a través de las interfaces del sistema operativo.

**Referencia:** 2. Virtualización, nube y contenedores — O kernel e o espazo de usuario · PDF original UD1, pág. 7

---

### DES-R19-U1-031 · develop
Compara una máquina virtual y un contenedor Linux respecto al sistema operativo, el kernel, el consumo de recursos y el tiempo de inicio.

**Solución:** Una máquina virtual ejecuta un sistema operativo completo con su propio kernel y recursos virtualizados. Un contenedor Linux proporciona un entorno aislado para los procesos de la aplicación, incluye el espacio de usuario necesario y comparte el kernel del sistema anfitrión de esos contenedores.

Por ello suele consumir menos recursos e iniciarse más rápidamente. Ambos ofrecen aislamiento, pero por mecanismos diferentes.

**Referencia:** 2. Virtualización, nube y contenedores — Máquinas virtuais e contedores · PDF original UD1, pág. 8

---

### DES-R19-U1-032 · single
¿Por qué un contenedor Linux suele iniciarse más rápidamente que una máquina virtual?

A. Porque incorpora un hipervisor independiente para cada proceso.
B. Porque sus procesos no necesitan memoria ni CPU.
C. Porque no necesita arrancar un sistema operativo completo con un kernel propio.
D. Porque siempre se ejecuta directamente en el navegador.

Respuesta correcta: C

**Solución:** El contenedor usa el kernel del entorno anfitrión y arranca sus procesos y dependencias. Una máquina virtual debe iniciar su propio sistema operativo. Esta diferencia explica la ligereza habitual de los contenedores.

**Referencia:** 2. Virtualización, nube y contenedores — Máquinas virtuais e contedores · PDF original UD1, pág. 8

---

### DES-R19-U1-033 · single
Aunque un contenedor se cree a partir de una imagen Ubuntu, cada contenedor Linux arranca necesariamente un kernel Ubuntu independiente.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución:** La imagen aporta programas, bibliotecas y configuración de espacio de usuario. Los procesos de los contenedores Linux utilizan el kernel del sistema anfitrión de los contenedores, (matiz técnico: en Docker Desktop ese kernel puede estar en una máquina virtual).

**Referencia:** 2. Virtualización, nube y contenedores — Máquinas virtuais e contedores · PDF original UD1, pág. 8

---

### DES-R19-U1-034 · short
En Docker, ¿qué diferencia hay entre una imagen y un contenedor creado a partir de ella?

**Solución:** Una imagen es un paquete con los archivos, programas, bibliotecas y configuración necesarios para crear un contenedor. El contenedor es una instancia que utiliza esa imagen para proporcionar un entorno de ejecución aislado. A partir de una misma imagen pueden crearse varios contenedores.

**Referencia:** 2. Virtualización, nube y contenedores — Imaxes e contedores · PDF original UD1, pág. 8

---

### DES-R19-U1-035 · single
Un equipo crea tres contenedores a partir de ubuntu:24.04. ¿Qué conclusión es correcta?

A. Cada contenedor debe tener una imagen completamente diferente.
B. La imagen pasa a ser tres máquinas virtuales con tres kernels propios.
C. Una misma imagen puede servir como base para varios contenedores independientes.
D. Los tres contenedores son el mismo entorno de ejecución porque usan la misma etiqueta.

Respuesta correcta: C

**Solución:** La imagen es una plantilla reutilizable, mientras que los contenedores son instancias distintas. Compartir una imagen de partida no convierte los contenedores en una única instancia.

**Referencia:** 2. Virtualización, nube y contenedores — Imaxes e contedores · PDF original UD1, pág. 8

---

### DES-R19-U1-036 · match
Relaciona cada servicio de AWS con el recurso que proporciona según el temario.

Relaciones correctas:
- EC2 → Capacidad de cálculo
- S3 → Almacenamiento
- RDS → Bases de datos

**Solución:** EC2 ofrece capacidad de cálculo; S3 se utiliza para almacenamiento de objetos; RDS proporciona servicios de bases de datos relacionales gestionadas. Son ejemplos de recursos accesibles mediante la red.

**Referencia:** 2. Virtualización, nube y contenedores — Computación na nube · PDF original UD1, pág. 8

---

### DES-R19-U1-037 · short
Una aplicación necesita ejecutar su servidor, almacenar archivos y utilizar una base de datos gestionada. ¿Qué servicios de AWS de los apuntes se corresponden con esas necesidades?

**Solución:** EC2 proporciona capacidad de cálculo para ejecutar el servidor. S3 se utiliza para almacenar archivos como objetos y RDS para disponer de una base de datos relacional gestionada. Son servicios distintos que pueden combinarse dentro de una infraestructura en la nube.

**Referencia:** 2. Virtualización, nube y contenedores — Computación na nube · PDF original UD1, pág. 8

---

### DES-R19-U1-038 · short
Define qué es un servidor web e indica qué tipos de recursos puede entregar al cliente.

**Solución:** Es software que recibe peticiones HTTP o HTTPS y devuelve recursos o respuestas. Puede servir HTML, CSS, JavaScript, imágenes y otros recursos estáticos, o proporcionar respuestas dinámicas generadas por otros componentes. También puede actuar como intermediario entre el cliente y la aplicación.

**Referencia:** 3. Servidores web — Que é un servidor web? · PDF original UD1, pág. 9

---

### DES-R19-U1-039 · match
Relaciona cada servidor web con la característica que destacan los apuntes.

Relaciones correctas:
- Apache HTTP Server → Altamente configurable y ampliamente utilizado
- Nginx → Servidor web y proxy inverso para numerosas conexiones simultáneas
- Microsoft IIS → Integrado en el ecosistema Windows Server

**Solución:** Apache HTTP Server es configurable y multiplataforma; Nginx se utiliza también como proxy inverso y destaca en entornos con muchas conexiones; IIS pertenece al ecosistema de servidores de Microsoft.

**Referencia:** 3. Servidores web — Que é un servidor web? · PDF original UD1, pág. 9

---

### DES-R19-U1-040 · short
En una arquitectura Navegador → Apache/Nginx → PHP → Base de datos, ¿qué responsabilidad corresponde a cada uno de los tres componentes del servidor?

**Solución:** Apache o Nginx atiende las peticiones HTTP y entrega las respuestas. PHP ejecuta el código de la aplicación que genera el contenido dinámico.

La base de datos almacena y recupera la información. PHP es un lenguaje y entorno de ejecución, no el servidor web que cumple el papel de Apache en este esquema.

**Referencia:** 3. Servidores web — Servidor web e aplicación web · PDF original UD1, pág. 10

---

### DES-R19-U1-041 · single
En el esquema de despliegue del temario, PHP sustituye a Apache como servidor web porque puede generar HTML.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución:** Generar HTML mediante PHP no equivale a asumir el papel del servidor web en esa arquitectura. Apache atiende HTTP y PHP ejecuta código de la aplicación. Los productos pueden integrar funciones, pero sus responsabilidades conceptuales son distintas.

**Referencia:** 3. Servidores web — Servidor web e aplicación web · PDF original UD1, pág. 10

---

### DES-R19-U1-042 · single
¿Cuál es la diferencia principal entre un servidor web y uno de aplicaciones?

A. El servidor web no puede devolver respuestas dinámicas en ninguna arquitectura.
B. El servidor de aplicaciones se ocupa únicamente de almacenar datos.
C. El primero atiende principalmente HTTP y sirve recursos; el segundo ofrece un entorno para ejecutar la lógica y los servicios de la aplicación.
D. El primero solo funciona en Linux y el segundo solo en Windows.

Respuesta correcta: C

**Solución:** La diferencia es la responsabilidad principal. El servidor web atiende HTTP/HTTPS y puede delegar el procesamiento dinámico; el servidor de aplicaciones proporciona un entorno para la lógica y los servicios. Algunos productos integran ambas funciones.

**Referencia:** 3. Servidores web — Servidor web e servidor de aplicacións · PDF original UD1, págs. 10–12

---

### DES-R19-U1-043 · develop
Explica cómo se reparten las responsabilidades en una arquitectura formada por navegador, servidor web, servidor de aplicaciones y base de datos. Indica si las funciones tienen que estar siempre en productos separados.

**Solución:** El navegador envía peticiones y presenta la respuesta. El servidor web recibe las peticiones HTTP/HTTPS y puede servir los recursos estáticos o reenviar peticiones al servidor de aplicaciones.

Este ejecuta la lógica de negocio y sus servicios, y consulta la base de datos para almacenar o recuperar información. Las responsabilidades pueden distribuirse entre distintos productos o integrarse en un mismo producto según la tecnología.

**Referencia:** 3. Servidores web — Servidor web e servidor de aplicacións · PDF original UD1, págs. 10–12

---

### DES-R19-U1-044 · multi
¿Qué capacidades puede proporcionar un servidor de aplicaciones según los apuntes?

A. Sustitución necesaria del navegador para presentar la interfaz al usuario.
B. Acceso a bases de datos y otros recursos.
C. Virtualización obligatoria de todo el hardware mediante un hipervisor.
D. Gestión de sesiones y mecanismos de seguridad y autenticación.
E. Ejecución de la lógica y gestión de componentes de la aplicación.

Respuesta correcta: B, D, E

**Solución:** El servidor de aplicaciones proporciona un entorno de ejecución para los servicios de la aplicación, incluidas sesiones, seguridad y acceso a recursos. No necesita virtualizar el hardware ni sustituir al cliente.

**Referencia:** 4. Servidores de aplicacións · PDF original UD1, pág. 11

---

### DES-R19-U1-045 · match
Relaciona los productos con el ámbito indicado en los apuntes.

Relaciones correctas:
- Apache Tomcat → Aplicaciones Java basadas en servlets
- WildFly → Ecosistema Jakarta EE
- WebLogic → Servidor empresarial de Oracle
- WebSphere → Plataforma empresarial de IBM

**Solución:** Tomcat está orientado a servlets y tecnologías relacionadas. WildFly y Payara pertenecen al ámbito Jakarta EE; WebLogic es de Oracle y WebSphere de IBM.

**Referencia:** 4. Servidores de aplicacións · PDF original UD1, pág. 11

---

### DES-R19-U1-046 · single
¿Qué producto de la lista está orientado a ejecutar aplicaciones Java basadas en servlets?

A. Apache HTTP Server.
B. Microsoft IIS.
C. Nginx.
D. Apache Tomcat.

Respuesta correcta: D

**Solución:** Tomcat proporciona un entorno para aplicaciones Java basadas en servlets. Los otros tres se presentan en el apartado de servidores web y tienen como responsabilidad principal atender peticiones HTTP y servir recursos.

**Referencia:** 4. Servidores de aplicacións · PDF original UD1, pág. 11

---

### DES-R19-U1-047 · short
Cita dos servidores de aplicaciones del ecosistema Jakarta EE que aparecen en los apuntes.

**Solución:** WildFly y Payara. Ambos se presentan como plataformas orientadas a aplicaciones Jakarta EE. Tomcat aparece por su soporte de servlets; no se debe confundir con Apache HTTP Server.

**Referencia:** 4. Servidores de aplicacións · PDF original UD1, pág. 11

---

## UD2

### DES-R19-U2-001 · order
Ordena las operaciones del ciclo básico de atención de una petición HTTP según los apuntes.

Orden correcto:
1. Escuchar en el puerto TCP configurado
2. Recibir la petición del cliente
3. Buscar el recurso solicitado
4. Enviar el recurso o devolver un error 404 si no se encuentra

**Solución:** El servidor escucha primero en el puerto configurado, recibe la petición, busca el recurso y responde por la conexión correspondiente. Si no encuentra el recurso, el ejemplo básico devuelve 404 Not Found.

**Referencia:** 1. Introdución aos servidores web — Funcionamento básico · PDF original UD2, pág. 1

---

### DES-R19-U2-002 · single
Un cliente se conecta al puerto HTTP correcto y Apache responde 404. ¿Qué indica ese código en el funcionamiento básico descrito?

A. El servidor no está escuchando en ese puerto.
B. El cliente no ha superado la autenticación.
C. El recurso existe pero se ha prohibido necesariamente el acceso.
D. El servidor no ha encontrado el recurso solicitado.

Respuesta correcta: D

**Solución:** 404 Not Found indica que el recurso solicitado no se ha encontrado. El servidor sí ha podido responder a la petición. No equivale a 401 Unauthorized ni a 403 Forbidden.

**Referencia:** 1. Introdución aos servidores web — Funcionamento básico · PDF original UD2, pág. 1

---

### DES-R19-U2-003 · multi
¿Qué afirmaciones sobre Apache HTTP Server, IIS y Nginx coinciden con los apuntes?

A. Apache es de código abierto y dispone de versiones para Windows y Linux.
B. Nginx es un servidor de aplicaciones Java basado en servlets.
C. IIS es software propietario de Microsoft integrado en Windows Server.
D. Nginx es de código abierto y resulta adecuado para numerosos accesos.
E. IIS es un módulo de Apache disponible solo en Linux.

Respuesta correcta: A, C, D

**Solución:** Apache y Nginx son servidores web de código abierto. IIS es el servidor web propietario de Microsoft. Los tres se utilizan para atender peticiones web; Tomcat, no Nginx, es el ejemplo de entorno Java basado en servlets del tema anterior.

**Referencia:** 1. Introdución aos servidores web — Software de servidor web · PDF original UD2, pág. 1

---

### DES-R19-U2-004 · short
¿Qué diferencia existe entre Cloudflare y un servidor web como Apache o Nginx instalado en nuestro servidor?

**Solución:** Cloudflare es una plataforma externa de servicios en la nube que complementa la infraestructura web. Puede distribuir contenidos mediante CDN, actuar como proxy inverso y proporcionar protección frente a ciertos ataques. Apache y Nginx son software que puede instalarse en nuestro propio servidor para atender peticiones.

**Referencia:** 1. Introdución aos servidores web — Cloudflare · PDF original UD2, pág. 2

---

### DES-R19-U2-005 · develop
Un sitio recibe visitantes de varios países y su servidor de origen sufre picos de tráfico. Explica cómo pueden ayudar las funciones de CDN, proxy inverso y seguridad de Cloudflare.

**Solución:** Una CDN almacena copias de determinados contenidos en servidores distribuidos geográficamente para entregarlos desde ubicaciones próximas al visitante. Un proxy inverso recibe las peticiones por delante del servidor de origen y las reenvía cuando es necesario.

Las funciones de seguridad ayudan a proteger el sitio frente a ataques como DDoS. Son capacidades complementarias; no implican que el servidor de origen deje de ser necesario.

**Referencia:** 1. Introdución aos servidores web — Cloudflare · PDF original UD2, pág. 2

---

### DES-R19-U2-006 · develop
Interpreta estos comandos en una máquina virtual Ubuntu. Distingue iniciar el servicio ahora de configurar su inicio automático.

```text
sudo apt update
sudo apt install apache2 -y
sudo systemctl start apache2
sudo systemctl enable apache2
sudo systemctl status apache2
```

**Solución:** apt update actualiza la información de los repositorios; apt install instala Apache y -y confirma automáticamente la instalación. start inicia el servicio en ese momento; enable configura su inicio automático; status consulta su estado. En los apuntes, active (running) indica que está en ejecución. enable no significa necesariamente que el servicio se haya iniciado en ese instante.

**Referencia:** 2. Servidor web Apache — Instalación de Apache · PDF original UD2, pág. 3

---

### DES-R19-U2-007 · short
¿Por qué en el contenedor Docker de clase se utiliza service apache2 start, mientras que en la máquina virtual se utiliza systemctl?

**Solución:** Los apuntes indican systemctl para la máquina virtual Ubuntu y service para el contenedor de clase. Aclaración técnica: la máquina virtual utiliza systemd; el contenedor de la práctica no lo ejecuta como sistema de inicio por defecto, de modo que se usa service. La diferencia se debe al entorno de ejecución, no a que Apache sea un servidor distinto.

**Referencia:** 2. Servidor web Apache — Instalación de Apache · PDF original UD2, pág. 3

---

### DES-R19-U2-008 · match
Relaciona las operaciones de gestión de Apache con su efecto.

Relaciones correctas:
- start → Inicia el servicio
- stop → Detiene el servicio
- restart → Detiene e inicia de nuevo el servicio
- reload → Vuelve a cargar la configuración sin detener completamente el servicio
- status → Consulta el estado del servicio

**Solución:** start y stop cambian el estado del servicio. restart lo reinicia completamente, mientras que reload vuelve a cargar la configuración sin detenerlo por completo. status solo consulta información; no aplica cambios.

**Referencia:** 2.1. Iniciar, parar e reiniciar Apache · PDF original UD2, pág. 4

---

### DES-R19-U2-009 · short
Has modificado un fichero de Apache y el servicio está funcionando. ¿Qué diferencia hay entre recargarlo y reiniciarlo?

**Solución:** reload vuelve a cargar la configuración sin detener completamente Apache. restart detiene el servicio y lo inicia de nuevo. Ambos pueden aplicar cambios de configuración; antes conviene comprobar su sintaxis para no introducir una configuración inválida.

**Referencia:** 2.1. Iniciar, parar e reiniciar Apache · PDF original UD2, pág. 4

---

### DES-R19-U2-010 · code
¿Qué comprueba el siguiente comando? Explica qué significa Syntax OK y si confirma por sí solo que una página es accesible.

```text
apache2ctl configtest
```

**Solución:** Comprueba la sintaxis de los archivos de configuración de Apache; apache2ctl -t realiza la misma comprobación. Syntax OK significa que no se han encontrado errores sintácticos en la configuración.

No demuestra que el servicio esté iniciado ni que DNS, permisos o acceso a una página funcionen. Es recomendable ejecutarlo antes de recargar o reiniciar.

**Referencia:** 2.1. Iniciar, parar e reiniciar Apache — Comprobar a configuración · PDF original UD2, pág. 5

---

### DES-R19-U2-011 · single
Quieres consultar los sitios virtuales configurados en Apache, no sus módulos. ¿Qué comando es el adecuado?

A. apache2ctl -t
B. apache2ctl -M
C. apache2ctl -S
D. service apache2 status

Respuesta correcta: C

**Solución:** La opción -S muestra información de los VirtualHosts. -M muestra módulos cargados; -t comprueba la sintaxis y status informa del estado del servicio.

**Referencia:** 2.1. Iniciar, parar e reiniciar Apache — Comprobar a configuración · PDF original UD2, pág. 5

---

### DES-R19-U2-012 · order
Ordena las acciones para aplicar de forma prudente un cambio en la configuración de Apache que está en ejecución.

Orden correcto:
1. Editar y guardar el fichero de configuración
2. Comprobar la sintaxis con apache2ctl configtest
3. Si la comprobación es correcta, recargar el servicio Apache
4. Comprobar el funcionamiento del sitio afectado

**Solución:** Primero se guarda el cambio, después se valida la sintaxis y solo si es correcta se aplica la configuración. Verificar el sitio permite distinguir una configuración sintácticamente válida de un funcionamiento correcto.

**Referencia:** 2.1. Iniciar, parar e reiniciar Apache — Comprobar a configuración · PDF original UD2, pág. 5

---

### DES-R19-U2-013 · multi
Selecciona las reglas de escritura de directivas de Apache que figuran en los apuntes.

A. Los nombres de las directivas no distinguen mayúsculas y minúsculas.
B. Se pueden añadir comentarios con # al final de cualquier directiva.
C. Una barra invertida al final de la línea puede continuar una directiva en la siguiente.
D. Los argumentos que contienen espacios se escriben entre comillas.
E. Todos los argumentos de las directivas son siempre insensibles a mayúsculas y minúsculas.

Respuesta correcta: A, C, D

**Solución:** Apache separa los argumentos por espacios; las comillas permiten agrupar un argumento. Una barra invertida final, sin espacios posteriores, permite continuar una línea. Los nombres de directivas no distinguen mayúsculas de minúsculas, pero algunos argumentos sí. Los comentarios deben ocupar líneas independientes.

**Referencia:** 2.2. Ficheiros de configuración de Apache — Regras de sintaxe · PDF original UD2, pág. 5

---

### DES-R19-U2-014 · code
Se quiere configurar una ruta física que contiene espacios y añadir un comentario. Localiza los dos problemas de escritura del ejemplo.

```text
DocumentRoot /var/www/mi sitio # contenido principal
```

**Solución:** La ruta /var/www/mi sitio contiene un espacio y debe ir entre comillas para que se interprete como un argumento. El comentario no puede ir al final de la directiva: debe escribirse en su propia línea. Una forma correcta es:

# contenido principal
DocumentRoot "/var/www/mi sitio"

**Referencia:** 2.2. Ficheiros de configuración de Apache — Regras de sintaxe · PDF original UD2, pág. 5

---

### DES-R19-U2-015 · match
Relaciona los elementos de /etc/apache2 con su función.

Relaciones correctas:
- apache2.conf → Configuración principal que incorpora otros ficheros
- ports.conf → Configuración de los puertos de escucha
- sites-available → Ficheros disponibles de sitios virtuales
- mods-available → Configuración disponible de módulos
- conf-available → Configuraciones adicionales disponibles

**Solución:** apache2.conf organiza la configuración general y las inclusiones. ports.conf establece las escuchas. Los tres directorios available contienen configuraciones disponibles de sitios, módulos y opciones adicionales; no todas tienen que estar habilitadas.

**Referencia:** 2.2. Ficheiros de configuración de Apache — Directorio de configuración · PDF original UD2, pág. 6

---

### DES-R19-U2-016 · short
Explica la diferencia entre los directorios available y enabled de Apache en Ubuntu.

**Solución:** Los directorios available contienen ficheros de configuración disponibles. Los directorios enabled contienen enlaces simbólicos hacia los ficheros de available que se han habilitado.

Esta separación se utiliza en sites, mods y conf. Crear un fichero en available no significa que Apache lo cargue automáticamente.

**Referencia:** 2.2. Ficheiros de configuración de Apache — Directorio de configuración · PDF original UD2, pág. 6

---

### DES-R19-U2-017 · code
Se ha creado este archivo de sitio, pero no existe el enlace correspondiente en sites-enabled. ¿Está habilitado el sitio por el mero hecho de existir el fichero?

```text
/etc/apache2/sites-available/web1.conf
```

**Solución:** No. En la organización de Ubuntu que describen los apuntes, sites-available contiene configuraciones disponibles y sites-enabled contiene los enlaces de las habilitadas.

Se puede habilitar mediante a2ensite web1.conf y, tras validar la configuración, aplicarla al servicio. Se presupone la configuración estándar de inclusiones.

**Referencia:** 2.2. Ficheiros de configuración de Apache — Directorio de configuración · PDF original UD2, pág. 6

---

### DES-R19-U2-018 · single
¿Cuál es el fichero de configuración del sitio virtual por defecto en Ubuntu según los apuntes?

A. /var/www/html/index.html
B. /etc/apache2/sites-available/000-default.conf
C. /etc/apache2/ports.conf
D. /etc/apache2/mods-enabled/mpm_prefork.conf

Respuesta correcta: B

**Solución:** 000-default.conf contiene la configuración del sitio virtual por defecto. /var/www/html es su directorio raíz habitual, no el fichero de configuración. ports.conf controla escuchas y mpm_prefork.conf configura el módulo de procesamiento.

**Referencia:** 2.2. Ficheiros de configuración de Apache — Directorio de configuración · PDF original UD2, pág. 6

---

### DES-R19-U2-019 · match
Relaciona cada comando con el elemento de configuración que habilita o deshabilita.

Relaciones correctas:
- a2ensite / a2dissite → Sitios virtuales
- a2enmod / a2dismod → Módulos
- a2enconf / a2disconf → Configuraciones adicionales

**Solución:** Los tres pares gestionan enlaces simbólicos de los directorios enabled correspondientes. No deben confundirse con los comandos start, stop o reload, que gestionan el servicio Apache.

**Referencia:** 2.2. Ficheiros de configuración de Apache — envvars e habilitación · PDF original UD2, pág. 7

---

### DES-R19-U2-020 · short
¿Qué tipo de información contiene envvars y cómo se diferencia de ports.conf?

**Solución:** envvars contiene variables de entorno utilizadas por los scripts de Apache, como el usuario, grupo o directorio de registros. ports.conf contiene directivas de escucha como Listen. El primero configura parámetros del entorno de ejecución; el segundo define dónde escucha Apache.

**Referencia:** 2.2. Ficheiros de configuración de Apache — envvars e habilitación · PDF original UD2, pág. 7

---

### DES-R19-U2-021 · short
¿Qué es un VirtualHost y cómo puede Apache alojar varios dominios en una sola dirección IP?

**Solución:** Un VirtualHost permite configurar varios sitios web dentro de una misma instancia de Apache, cada uno con su propia configuración y directorio raíz. En sitios virtuales basados en nombre, Apache utiliza el nombre solicitado por el cliente para seleccionar el sitio entre los que corresponden a la IP y puerto.

**Referencia:** 2.3. Sitios virtuais · PDF original UD2, pág. 7

---

### DES-R19-U2-022 · single
www.tenda.com y www.blog.com resuelven a la misma IP y se sirven desde directorios distintos. ¿Qué mecanismo permite a Apache distinguir los dos sitios?

A. Un fichero de certificados que selecciona por sí solo el DocumentRoot.
B. Un único Alias que convierte automáticamente cada dominio en un directorio.
C. Dos valores distintos de DirectoryIndex en un único sitio sin distinguir nombres.
D. Sitios virtuales basados en el nombre solicitado.

Respuesta correcta: D

**Solución:** Los VirtualHosts pueden compartir IP y puerto y tener diferentes ServerName y DocumentRoot. DirectoryIndex elige un archivo de inicio, Alias asocia una ruta URL y un certificado no sustituye la configuración del sitio virtual.

**Referencia:** 2.3. Sitios virtuais · PDF original UD2, pág. 7

---

### DES-R19-U2-023 · develop
Analiza las directivas. ¿En qué puertos escucha Apache y qué responsabilidad tiene ServerName? ¿Se crea automáticamente un registro DNS?

```text
ServerName servidorweb.daw.lan
Listen 80
Listen 8080
```

**Solución:** Apache queda configurado para escuchar en los puertos 80 y 8080 de todas las interfaces, si puede abrirlos. ServerName indica el nombre con el que se identifica el servidor.

No crea registros DNS: ese nombre debe resolverse por DNS u otro mecanismo. Escuchar en un puerto tampoco garantiza que el firewall permita el acceso.

**Referencia:** 2.4. Directivas de configuración básicas — Identificación e escoita · PDF original UD2, pág. 8

---

### DES-R19-U2-024 · single
Apache tiene únicamente Listen 8080, sin dirección IP explícita. ¿Qué describe esa directiva?

A. Redirige las peticiones del puerto 80 al 8080.
B. Crea un sitio virtual de nombre 8080.
C. Escucha en el puerto 8080 en todas las interfaces disponibles.
D. Permite automáticamente el tráfico 8080 en el firewall.

Respuesta correcta: C

**Solución:** Listen indica en qué dirección y puerto Apache acepta conexiones. Si solo se especifica el puerto, se aplica a todas las interfaces. No configura dominios, redirecciones ni reglas del firewall.

**Referencia:** 2.4. Directivas de configuración básicas — Identificación e escoita · PDF original UD2, pág. 8

---

### DES-R19-U2-025 · develop
Con esta configuración, ¿qué ruta física corresponde a /exemplo.html y desde dónde se resuelve el Include relativo?

```text
ServerRoot "/etc/apache2"
Include ports.conf
DocumentRoot "/var/www/html"
```

**Solución:** La URL /exemplo.html se asocia, en ausencia de reglas especiales, a /var/www/html/exemplo.html. DocumentRoot es la raíz del contenido web.

ServerRoot establece la base de configuración, por lo que Include ports.conf incorpora /etc/apache2/ports.conf. No deben confundirse la raíz de configuración y la raíz del contenido.

**Referencia:** 2.4. Directivas de configuración básicas — Localización dos ficheiros · PDF original UD2, pág. 8

---

### DES-R19-U2-026 · short
Diferencia ServerRoot y DocumentRoot en Apache. Indica un ejemplo de ruta para cada una en Ubuntu.

**Solución:** ServerRoot establece el directorio base de la configuración, habitualmente /etc/apache2. DocumentRoot indica dónde están los documentos que se sirven a los clientes, por ejemplo /var/www/html. Cambiar DocumentRoot cambia la raíz del contenido web, no la ubicación de los ficheros principales de configuración.

**Referencia:** 2.4. Directivas de configuración básicas — Localización dos ficheiros · PDF original UD2, pág. 8

---

### DES-R19-U2-027 · code
En un directorio existen inicio.php e index.html, pero no portada.html. ¿Qué archivo entrega Apache cuando se solicita la URL del directorio sin indicar un archivo?

```text
DirectoryIndex portada.html inicio.php index.html
```

**Solución:** Entrega inicio.php, siempre que sea accesible y no intervenga otra regla. Apache busca los nombres en el orden indicado: portada.html no existe, inicio.php sí y por ello no necesita probar index.html. El orden de DirectoryIndex, no el alfabético, determina la prioridad.

**Referencia:** 2.4. Directivas de configuración básicas — DirectoryIndex · PDF original UD2, pág. 8

---

### DES-R19-U2-028 · code
En el directorio existen index.html e index.php. ¿Qué recurso se selecciona al solicitar /? ¿Qué cambiaría si se intercambiase el orden de los dos nombres?

```text
DirectoryIndex index.php index.html
```

**Solución:** Se selecciona index.php, suponiendo que ambos archivos son accesibles. Si se configura DirectoryIndex index.html index.php, se seleccionará index.html. DirectoryIndex determina el orden en que Apache prueba los recursos de inicio; no controla el acceso directo a los demás archivos.

**Referencia:** 2.4. Directivas de configuración básicas — DirectoryIndex · PDF original UD2, pág. 8

---

### DES-R19-U2-029 · code
¿Qué diferencia existe entre las dos directivas del ejemplo? ¿Qué recibe el cliente al pedir un recurso que no existe?

```text
ErrorLog "/var/log/apache2/error.log"
ErrorDocument 404 /erros/error404.html
```

**Solución:** ErrorLog establece dónde guardar los errores del servidor. ErrorDocument 404 indica el documento personalizado que se utiliza como respuesta al producirse un error 404.

El cliente recibe ese contenido si está disponible, manteniéndose el código 404 en este caso de una ruta local. La directiva no convierte el recurso inexistente en existente.

**Referencia:** 2.4. Directivas de configuración básicas — Rexistro e tratamento de erros · PDF original UD2, pág. 9

---

### DES-R19-U2-030 · single
Se quiere mostrar un mensaje personalizado cuando se deniega el acceso a un recurso, sin cambiar quién tiene permiso para acceder. ¿Qué directiva corresponde?

A. ErrorLog "Acceso non permitido"
B. Require all granted
C. Redirect /privado /erros/403
D. ErrorDocument 403 "Acceso non permitido"

Respuesta correcta: D

**Solución:** ErrorDocument personaliza el contenido asociado a un estado de error. Require cambia la autorización; ErrorLog determina el archivo de registro; Redirect envía al navegador hacia otra URL. Personalizar un 403 no concede acceso.

**Referencia:** 2.4. Directivas de configuración básicas — Rexistro e tratamento de erros · PDF original UD2, pág. 9

---

### DES-R19-U2-031 · code
Suponiendo que los permisos permiten el acceso, ¿qué archivo físico se solicita al abrir /ciclos/daw/guia.pdf? ¿El navegador necesita cambiar de URL?

```text
DocumentRoot /var/www/html
Alias /ciclos/daw /home/usuario/daw
```

**Solución:** La petición se asocia a /home/usuario/daw/guia.pdf. Alias cambia la correspondencia entre la URL y el sistema de archivos, permitiendo servir contenido fuera de DocumentRoot. No necesita redirigir al navegador a una nueva URL.

**Referencia:** 2.4. Directivas de configuración básicas — Alias e Redirect · PDF original UD2, pág. 9

---

### DES-R19-U2-032 · code
¿Qué sucede cuando un cliente solicita /antigo con esta configuración? Distingue el efecto de Redirect del de Alias.

```text
Redirect /antigo https://servidor/novo
```

**Solución:** Apache devuelve una respuesta de redirección que indica al navegador el nuevo destino https://servidor/novo. El navegador realiza una nueva petición a ese destino. Alias, en cambio, asigna una ruta URL a otra ubicación física del servidor sin que el cliente tenga que solicitar una URL distinta.

**Referencia:** 2.4. Directivas de configuración básicas — Alias e Redirect · PDF original UD2, pág. 9

---

### DES-R19-U2-033 · short
Un administrador quiere publicar documentos que están fuera del DocumentRoot manteniendo una ruta URL del mismo sitio. ¿Qué directiva debe elegir y por qué no le sirve Redirect para ese objetivo?

**Solución:** Debe utilizar Alias para asociar una ruta URL a la ubicación física de los documentos, y configurar los permisos correspondientes. Redirect comunica al navegador que debe solicitar otro destino; no establece por sí mismo una correspondencia entre una URL y un directorio físico.

**Referencia:** 2.4. Directivas de configuración básicas — Alias e Redirect · PDF original UD2, pág. 9

---

### DES-R19-U2-034 · code
¿Qué dos funcionalidades modifica esta directiva? Explica la diferencia entre los signos + y -.

```text
Options +Indexes -FollowSymLinks
```

**Solución:** Activa Indexes, que permite generar un listado cuando no existe un fichero de índice, y desactiva FollowSymLinks, que permite seguir enlaces simbólicos. Con los signos + y - se modifican las opciones heredadas en lugar de reemplazar necesariamente el conjunto entero. El listado sigue dependiendo de los permisos y del módulo correspondiente.

**Referencia:** 2.4. Directivas de configuración básicas — Options · PDF original UD2, pág. 9

---

### DES-R19-U2-035 · single
Desactivar Indexes impide siempre acceder a los archivos individuales de un directorio.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución:** Options -Indexes solo impide el listado automático del directorio cuando no se encuentra un fichero de índice. Si se conoce la URL de un archivo y los permisos lo permiten, puede accederse directamente a él.

**Referencia:** 2.4. Directivas de configuración básicas — Options · PDF original UD2, pág. 9

---

### DES-R19-U2-036 · match
Relaciona cada bloque de Apache con el criterio que utiliza para seleccionar recursos.

Relaciones correctas:
- Directory → Ruta física absoluta de un directorio
- Files → Nombre de archivo dentro del ámbito del bloque
- Location → Ruta URL solicitada

**Solución:** Directory se aplica a una ruta del sistema de archivos y sus descendientes; Files selecciona por nombre de archivo; Location selecciona por URL, independientemente de la ubicación física. Los tres delimitan el ámbito de las directivas que contienen.

**Referencia:** 2.5. Directivas de bloque — Directory, Files e Location · PDF original UD2, págs. 10–12

---

### DES-R19-U2-037 · develop
Explica las diferencias entre Directory, Files y Location indicando qué selecciona cada bloque y cómo utilizarías cada uno para restringir el acceso.

**Solución:** Directory selecciona una ruta física absoluta, sus subdirectorios y archivos; por ejemplo, /var/www/html/privado. Files selecciona los archivos cuyo nombre coincide, dentro del ámbito correspondiente; por ejemplo, privado.html.

Location selecciona una ruta URL, como /privado, sin depender de su ubicación física. Dentro de cualquiera de esos bloques puede utilizarse Require all denied para denegar el acceso a los recursos seleccionados. La diferencia principal es el criterio de selección, no la acción de denegación.

**Referencia:** 2.5. Directivas de bloque — Directory, Files e Location · PDF original UD2, págs. 10–12

---

### DES-R19-U2-038 · develop
Un usuario solicita /ciclos/ y después /ciclos/daw/guia.pdf. No hay fichero de índice y guia.pdf existe. Si el DocumentRoot es /var/www/html y todos los permisos permiten el acceso, ¿qué efecto tiene este bloque sobre cada petición?

```text
<Directory /var/www/html/ciclos>
    Options -Indexes
    Require all granted
</Directory>
```

**Solución:** Si las URL se corresponden con el directorio indicado, la primera petición no obtiene el listado automático y puede recibir un 403 al no haber índice. La segunda puede entregar guia.pdf porque -Indexes no prohíbe el acceso directo. Require all granted permite el acceso en el ámbito, sujeto a los demás requisitos.

**Referencia:** 2.5. Directivas de bloque — Directory, Files e Location · PDF original UD2, págs. 10–12

---

### DES-R19-U2-039 · code
¿Qué directorios selecciona el siguiente patrón? Distingue /var/www/html/ciclos, /var/www/html/cursos y /var/www/html/imagenes.

```text
<DirectoryMatch "^/var/www/html/(ciclos|cursos)">
    Options -Indexes
</DirectoryMatch>
```

**Solución:** El patrón coincide con rutas que empiezan por /var/www/html/ciclos o /var/www/html/cursos, incluidos sus descendientes. No coincide con /var/www/html/imagenes.

El bloque desactiva el listado en las rutas seleccionadas. Matiz técnico sobre la expresión regular: como el patrón no exige un separador final, también podría coincidir con nombres que comiencen por esos textos.

**Referencia:** 2.5. Directivas de bloque — Directory, Files e Location · PDF original UD2, págs. 10–12

---

### DES-R19-U2-040 · code
Este bloque está en la configuración global. Existen /privado.html, /ciclos/privado.html y /ciclos/daw/privado.html bajo el DocumentRoot. ¿A cuáles afecta la regla y por qué?

```text
<Files "privado.html">
    Require all denied
</Files>
```

**Solución:** Afecta a los tres archivos porque Files selecciona por nombre, independientemente del directorio dentro del ámbito de configuración. Require all denied deniega el acceso. No afecta por el mero nombre a otros archivos, como /imagenes/logo.png.

**Referencia:** 2.5. Directivas de bloque — Files e FilesMatch · PDF original UD2, pág. 11

---

### DES-R19-U2-041 · code
¿Cuáles de estos nombres quedan seleccionados por el patrón: config.bak, web.old, copia.bak.txt e index.html? Explica la función del símbolo $.

```text
<FilesMatch "\.(bak|old)$">
    Require all denied
</FilesMatch>
```

**Solución:** config.bak y web.old coinciden porque sus nombres terminan en .bak o .old. copia.bak.txt e index.html no coinciden. La expresión \. representa un punto literal y $ exige el final del nombre. La regla deniega el acceso a los archivos seleccionados.

**Referencia:** 2.5. Directivas de bloque — Files e FilesMatch · PDF original UD2, pág. 11

---

### DES-R19-U2-042 · code
El administrador coloca el siguiente bloque dentro de Directory. ¿Se deniega también /var/www/html/publico/privado.html?

```text
<Directory /var/www/html/ciclos>
    <Files "privado.html">
        Require all denied
    </Files>
</Directory>
```

**Solución:** No por este bloque. Files está limitado por el Directory exterior, de modo que afecta a los archivos llamados privado.html situados en ciclos y sus descendientes. El archivo de publico queda fuera de ese ámbito. Puede haber otras reglas que lo afecten, pero no esta.

**Referencia:** 2.5. Directivas de bloque — Files e FilesMatch · PDF original UD2, pág. 11

---

### DES-R19-U2-043 · code
¿Afecta este bloque a /privado1/documentos.html? ¿Importa que el archivo físico se encuentre fuera del DocumentRoot mediante Alias?

```text
<Location /privado1>
    Require all denied
</Location>
```

**Solución:** Sí. Location selecciona la ruta de la URL, por lo que /privado1/documentos.html queda dentro del ámbito. Require all denied deniega el acceso aunque el recurso físico se encuentre en otra ubicación gracias a Alias. Directory, por el contrario, selecciona rutas físicas.

**Referencia:** 2.5. Directivas de bloque — Location · PDF original UD2, pág. 11

---

### DES-R19-U2-044 · single
Quieres restringir las solicitudes a una ruta URL que puede corresponder a recursos dinámicos o a archivos situados en directorios diferentes. ¿Qué bloque es más adecuado?

A. Directory.
B. FilesMatch aplicado únicamente a la extensión .html.
C. Files.
D. Location.

Respuesta correcta: D

**Solución:** Location actúa sobre rutas URL. Directory necesita una ruta física y Files selecciona por nombre de archivo. Un recurso dinámico puede no corresponder directamente a un archivo físico del nombre solicitado.

**Referencia:** 2.5. Directivas de bloque — Location · PDF original UD2, pág. 11

---

### DES-R19-U2-045 · code
¿Qué ocurre al solicitar directamente un archivo existente en el directorio protegido por este bloque? Compara el resultado con Options -Indexes.

```text
<Directory /var/www/html/privado>
    Require all denied
</Directory>
```

**Solución:** Require all denied deniega el acceso al archivo y al resto de recursos seleccionados, normalmente con 403. Options -Indexes, en cambio, solo deshabilita el listado automático cuando no existe un índice; no prohíbe la descarga directa de un archivo autorizado.

**Referencia:** 2.5. Directivas de bloque — Control básico de acceso · PDF original UD2, pág. 12

---

### DES-R19-U2-046 · short
¿Qué significa el contexto de una directiva de Apache? ¿Por qué no es correcto colocar cualquier directiva dentro de cualquier bloque?

**Solución:** El contexto indica en qué lugares de la configuración está permitido utilizar una directiva: configuración global, VirtualHost o determinados bloques de recursos, entre otros. No todas admiten los mismos contextos. Colocarla en uno no permitido puede producir un error de configuración; debe comprobarse la documentación y validar la sintaxis.

**Referencia:** 2.6. Contexto das directivas · PDF original UD2, pág. 12

---

### DES-R19-U2-047 · code
Compara el ámbito de estas dos declaraciones de Alias. ¿Cuál puede afectar a todos los sitios y cuál es específica de web1.test?

```text
Alias /recursos/ /var/www/recursos/

<VirtualHost *:80>
    ServerName web1.test
    Alias /imagenes/ /var/www/imagenes/
</VirtualHost>
```

**Solución:** El Alias /recursos/ está en el ámbito global y puede aplicarse a los sitios virtuales que lo hereden. El Alias /imagenes/ se define dentro del VirtualHost de web1.test y es específico de ese sitio. El ámbito depende de la posición de la directiva, no del nombre del archivo que la contiene.

**Referencia:** 2.6. Contexto das directivas · PDF original UD2, pág. 12

---

### DES-R19-U2-048 · develop
Web1 y web2 tienen el mismo Alias hacia /var/www/compartido. El bloque solo aparece en web1. Si no existe índice, el listado está habilitado globalmente y los permisos permiten el acceso, ¿qué se verá al solicitar /compartido/ en cada sitio?

```text
<VirtualHost *:80>
    ServerName web1.test
    DocumentRoot /var/www/web1
    Alias /compartido/ /var/www/compartido/
    <Directory /var/www/compartido>
        Options -Indexes
        Require all granted
    </Directory>
</VirtualHost>
```

**Solución:** En web1 no se genera el listado y se obtiene un 403 en las condiciones dadas. En web2 puede mostrarse el listado porque hereda Indexes y el bloque de web1 no se aplica allí.

Los sitios comparten la ubicación física, pero la configuración específica queda limitada al VirtualHost. El acceso directo a un archivo conocido puede seguir funcionando. Nota de lectura: la frase de la página 15 sobre Indexes es contradictoria con la tabla de la página 17. Aquí el enunciado especifica que está habilitado globalmente para que el resultado sea inequívoco.

**Referencia:** 2.7. Exemplo de contexto da directiva · PDF original UD2, págs. 13–17

---

### DES-R19-U2-049 · develop
Ambos sitios tienen el Alias /compartido/. Ahora se coloca Directory después de cerrar VirtualHost, en web1.conf. Con permisos suficientes, sin índices ni reglas específicas que lo sustituyan, ¿cómo cambia el resultado en web1 y web2?

```text
<VirtualHost *:80>
    ServerName web1.test
    DocumentRoot /var/www/web1
    Alias /compartido/ /var/www/compartido/
</VirtualHost>

<Directory /var/www/compartido>
    Options -Indexes
    Require all granted
</Directory>
```

**Solución:** El bloque pasa a tener ámbito global, aunque siga escrito en web1.conf. Por tanto, afecta a los dos sitios que acceden al directorio compartido: ninguno muestra el listado automático. Los archivos pueden seguir siendo accesibles mediante su URL si se cumplen los permisos.

**Referencia:** 2.7. Exemplo de contexto da directiva · PDF original UD2, págs. 13–17

---

### DES-R19-U2-050 · short
La captura muestra un 403 al solicitar /compartido/ después de mover el bloque Directory fuera de VirtualHost. ¿Demuestra por sí sola que se ha prohibido descargar todos los archivos del directorio?

![Recorte del PDF](public/temario/r19-u2-403.png)

**Solución:** No. El 403 indica que esa petición al directorio no se ha autorizado.

En el ejemplo de los apuntes, Options -Indexes impide generar un listado si no existe índice, mientras Require all granted permite el acceso a archivos individuales sujetos a permisos. Una petición a /compartido/ficheiro1.txt puede funcionar.

**Referencia:** 2.7. Exemplo de contexto da directiva · PDF original UD2, pág. 16

---

### DES-R19-U2-051 · single
Una directiva Directory escrita en web1.conf siempre afecta exclusivamente a web1.test, aunque aparezca fuera del bloque VirtualHost.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución:** El ámbito depende de la posición respecto a VirtualHost, no del nombre del fichero. Fuera de VirtualHost, el bloque puede aplicarse globalmente a varios sitios que utilicen esa ruta física.

**Referencia:** 2.7. Exemplo de contexto da directiva · PDF original UD2, pág. 17

---

### DES-R19-U2-052 · match
Relaciona cada módulo con su función principal.

Relaciones correctas:
- mod_ssl → Comunicación HTTPS mediante TLS
- mod_rewrite → Reescritura o redirección de URL mediante reglas
- mod_headers → Configuración de cabeceras HTTP
- mod_status → Información de actividad y estado del servidor
- mod_proxy → Intermediación con otros servidores

**Solución:** Los módulos amplían Apache con funcionalidades específicas. mod_ssl se ocupa de HTTPS, mod_rewrite de reglas de URL, mod_headers de cabeceras, mod_status de monitorización y mod_proxy de intermediación entre clientes y otros servicios.

**Referencia:** 2.8. Módulos de Apache · PDF original UD2, pág. 18

---

### DES-R19-U2-053 · single
Un usuario llamado maria quiere publicar archivos de /home/maria/public_html mediante una URL del tipo /~maria. ¿Qué módulo corresponde a este mecanismo?

A. mod_userdir.
B. mod_status.
C. mod_proxy.
D. mod_headers.

Respuesta correcta: A

**Solución:** mod_userdir permite publicar contenido asociado a las cuentas de usuario mediante URL del tipo /~usuario. En el ejemplo de los apuntes el directorio habitual es public_html bajo su carpeta personal. Los demás módulos tienen otras finalidades.

**Referencia:** 2.8. Módulos de Apache · PDF original UD2, pág. 18

---

### DES-R19-U2-054 · short
¿Qué función cumple el módulo php8.3 en el Apache de las prácticas y cómo se diferencia de mod_ssl?

**Solución:** php8.3 permite integrar el intérprete PHP con Apache para ejecutar archivos PHP. mod_ssl proporciona soporte de conexiones seguras HTTPS mediante TLS. Uno se ocupa de ejecutar código de la aplicación y el otro de proteger la comunicación.

**Referencia:** 2.8. Módulos de Apache · PDF original UD2, pág. 18

---

### DES-R19-U2-055 · develop
Explica qué comprueba cada comando y cuál utilizarías para saber si un módulo está cargado por Apache.

```text
ls /etc/apache2/mods-available/
ls /etc/apache2/mods-enabled/
apache2ctl -M
```

**Solución:** mods-available muestra los módulos disponibles para habilitar; mods-enabled muestra las configuraciones habilitadas mediante enlaces. apache2ctl -M muestra los módulos que carga Apache al procesar la configuración. Es el comando adecuado para consultar la lista de módulos cargados, teniendo en cuenta que el proceso en ejecución necesita aplicar los cambios.

**Referencia:** 2.8. Módulos de Apache — Consultar e habilitar módulos · PDF original UD2, pág. 19

---

### DES-R19-U2-056 · order
Ordena los pasos para habilitar el módulo SSL en el contenedor de las prácticas y aplicar el cambio.

Orden correcto:
1. Habilitar el módulo con a2enmod ssl
2. Validar la configuración con apache2ctl configtest
3. Si no hay errores, ejecutar service apache2 reload
4. Comprobar el funcionamiento de la configuración HTTPS

**Solución:** Se habilita primero el módulo, se comprueba que la configuración es válida y se recarga Apache para aplicar los cambios. Habilitar un módulo por sí solo no configura un sitio HTTPS ni su certificado; la comprobación final debe tener en cuenta el resto de la configuración.

**Referencia:** 2.8. Módulos de Apache — Consultar e habilitar módulos · PDF original UD2, pág. 19

---

### DES-R19-U2-057 · short
Define confidencialidad, integridad y autenticidad en el contexto de una comunicación. Distingue claramente qué protege cada propiedad.

**Solución:** La confidencialidad limita la lectura de la información a las personas autorizadas. La integridad permite detectar si los datos se han modificado.

La autenticidad permite comprobar la identidad de quien participa en la comunicación. Son objetivos diferentes: unos datos pueden ser públicos y, aun así, disponer de mecanismos que permitan comprobar su integridad y autenticidad.

**Referencia:** 2.9. Fundamentos de criptografía — Propiedades · PDF original UD2, pág. 20

---

### DES-R19-U2-058 · single
Un archivo se descarga públicamente y se verifica que no ha sido alterado desde que fue publicado. ¿Qué propiedad se está comprobando principalmente?

A. Confidencialidad.
B. Disponibilidad del servidor.
C. Autenticación del usuario que descarga.
D. Integridad.

Respuesta correcta: D

**Solución:** Se está comprobando que el contenido no se ha modificado: esa es la integridad. La confidencialidad se refiere a quién puede leer los datos, que en este caso son públicos. La verificación de la identidad es un objetivo diferente.

**Referencia:** 2.9. Fundamentos de criptografía — Propiedades · PDF original UD2, pág. 20

---

### DES-R19-U2-059 · develop
Compara criptografía simétrica y asimétrica indicando cuántas claves utilizan, cómo deben protegerse y qué problema plantea cada esquema al comunicar información de forma segura.

**Solución:** La criptografía simétrica emplea una misma clave secreta para cifrar y descifrar. Es rápida, pero las partes deben compartir esa clave de manera segura.

La criptografía asimétrica utiliza un par de claves relacionadas: la pública puede distribuirse y la privada debe mantenerse en secreto. Permite mecanismos de cifrado y firma digital; la clave pública debe vincularse de forma fiable con la identidad correspondiente. En HTTPS pueden combinarse mecanismos asimétricos de autenticación con cifrado simétrico de la sesión.

**Referencia:** 2.9. Fundamentos de criptografía — Criptografía simétrica e asimétrica · PDF original UD2, pág. 20

---

### DES-R19-U2-060 · single
¿Qué afirmación describe correctamente la gestión de claves en la criptografía asimétrica?

A. La clave privada se publica en el certificado y la clave pública debe guardarse en secreto.
B. La misma clave secreta debe compartirse entre todos los usuarios para cifrar y descifrar.
C. La clave pública puede distribuirse y la clave privada debe mantenerse secreta.
D. Ambas claves deben enviarse al destinatario para que pueda verificar una firma.

Respuesta correcta: C

**Solución:** La criptografía asimétrica utiliza claves relacionadas, una pública y una privada. Compartir la privada comprometería la seguridad. Un certificado incluye la clave pública, nunca la privada. La misma clave para cifrar y descifrar caracteriza la criptografía simétrica.

**Referencia:** 2.9. Fundamentos de criptografía — Criptografía simétrica e asimétrica · PDF original UD2, pág. 20

---

### DES-R19-U2-061 · order
Ordena las fases de generación y verificación de una firma digital según el esquema simplificado de los apuntes.

Orden correcto:
1. El emisor calcula el hash del documento
2. El emisor genera la firma utilizando su clave privada
3. El receptor verifica la firma con la clave pública del emisor

**Solución:** Primero se obtiene una huella del documento. La firma se genera con la clave privada y se verifica con la clave pública correspondiente. Esto permite detectar modificaciones y verificar que la firma corresponde al poseedor de la clave privada; la asociación de esa clave con la identidad debe ser fiable.

**Referencia:** 2.9. Fundamentos de criptografía — Sinatura dixital · PDF original UD2, pág. 20

---

### DES-R19-U2-062 · short
¿Qué claves intervienen en la creación y verificación de una firma digital? ¿Qué propiedades permite comprobar?

**Solución:** El emisor firma utilizando su clave privada y el receptor verifica la firma con la clave pública del emisor. La firma permite comprobar la integridad del documento y su autenticidad respecto a la clave utilizada. No cifra el documento para impedir que otras personas lo lean.

**Referencia:** 2.9. Fundamentos de criptografía — Sinatura dixital · PDF original UD2, pág. 20

---

### DES-R19-U2-063 · single
Una firma digital proporciona por sí sola confidencialidad: nadie que no posea la clave privada puede leer el documento firmado.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución:** Firmar y cifrar son operaciones distintas. Una firma permite verificar integridad y autenticidad, pero el documento puede seguir siendo legible públicamente. La confidencialidad necesita un mecanismo de cifrado adecuado.

**Referencia:** 2.9. Fundamentos de criptografía — Sinatura dixital · PDF original UD2, pág. 20

---

### DES-R19-U2-064 · short
¿Qué vincula un certificado digital y qué información contiene habitualmente el certificado de un servidor web?

**Solución:** Vincula una identidad con una clave pública. En el caso de un servidor web, contiene datos como el dominio, la clave pública del servidor, la entidad emisora, el período de validez y la firma digital de la autoridad emisora. La clave privada se conserva por separado y no se entrega al navegador.

**Referencia:** 2.9. Fundamentos de criptografía — Certificado dixital · PDF original UD2, pág. 21

---

### DES-R19-U2-065 · multi
¿Qué comprobaciones realiza el navegador al validar el certificado del servidor según los apuntes?

A. Obtener la clave privada del servidor desde el certificado.
B. Comprobar que se encuentra dentro de su período de validez.
C. Verificar la firma del certificado mediante una autoridad de confianza.
D. Comprobar que corresponde al dominio solicitado.
E. Comprobar que el certificado contiene necesariamente una dirección IP privada.

Respuesta correcta: B, C, D

**Solución:** El navegador verifica la confianza de la firma y comprueba la identidad del dominio y la vigencia del certificado. No necesita recibir la clave privada: el servidor demuestra que posee la correspondiente durante el establecimiento de la conexión.

**Referencia:** 2.9. Fundamentos de criptografía — Certificado dixital · PDF original UD2, pág. 21

---

### DES-R19-U2-066 · short
¿Cuál es la función de una autoridad de certificación (CA) y con qué clave firma el certificado?

**Solución:** La CA verifica la identidad del solicitante o el control del dominio según el procedimiento aplicable y firma digitalmente el certificado con su clave privada. El navegador utiliza una cadena de confianza y las claves públicas correspondientes para verificar la firma. La CA no necesita recibir la clave privada del servidor.

**Referencia:** 2.9. Fundamentos de criptografía — Certificado dixital · PDF original UD2, pág. 21

---

### DES-R19-U2-067 · develop
Describe el establecimiento simplificado de una comunicación HTTPS: qué envía el servidor, qué verifica el navegador, cómo se demuestra la posesión de la clave y cómo se protege el tráfico posterior.

**Solución:** El servidor presenta su certificado digital. El navegador verifica la confianza, vigencia y correspondencia con el dominio solicitado.

El servidor demuestra que posee la clave privada asociada al certificado, sin entregarla. A continuación se establecen claves de sesión que permiten proteger el tráfico mediante criptografía simétrica. HTTPS utiliza TLS para proteger la comunicación; HTTP sin TLS no ofrece esas mismas garantías.

**Referencia:** 2.9. Fundamentos de criptografía — HTTPS e TLS · PDF original UD2, pág. 21

---

### DES-R19-U2-068 · single
En el esquema de HTTPS del temario, ¿para qué se emplean las claves de sesión establecidas tras la autenticación del servidor?

A. Para reemplazar la validación del nombre de dominio por una dirección IP.
B. Para cifrar la comunicación mediante criptografía simétrica.
C. Para publicar la clave privada del servidor en el navegador.
D. Para firmar todos los certificados emitidos por la CA.

Respuesta correcta: B

**Solución:** Las claves de sesión permiten proteger el tráfico de la conexión mediante cifrado simétrico eficiente. El certificado y la demostración de posesión de la clave privada intervienen en la autenticación del servidor; no se publica la clave privada.

**Referencia:** 2.9. Fundamentos de criptografía — HTTPS e TLS · PDF original UD2, pág. 21

---

### DES-R19-U2-069 · match
Relaciona los protocolos con sus puertos habituales en los apuntes.

Relaciones correctas:
- HTTP → 80
- HTTPS → 443

**Solución:** HTTP utiliza por defecto el puerto 80 y HTTPS el 443. Son puertos convencionales: Apache puede configurarse para escuchar en otros. HTTPS utiliza TLS para proteger la comunicación.

**Referencia:** 2.9. Fundamentos de criptografía — HTTPS e TLS · PDF original UD2, pág. 21

---

### DES-R19-U2-070 · single
El nombre mod_ssl implica que HTTPS utiliza necesariamente las antiguas versiones del protocolo SSL.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución:** TLS es el sucesor de SSL y se utiliza actualmente para proteger HTTPS. Las versiones antiguas de SSL están obsoletas. El nombre histórico del módulo mod_ssl no significa que deba emplearse un protocolo SSL antiguo.

**Referencia:** 2.9. Fundamentos de criptografía — SSL e TLS · PDF original UD2, pág. 22

---

### DES-R19-U2-071 · order
Ordena los pasos habituales para conseguir e instalar un certificado emitido por una CA.

Orden correcto:
1. Generar una clave privada en el servidor
2. Crear una CSR con la clave pública y los datos del dominio
3. Enviar la CSR a una CA para que verifique y firme
4. Instalar el certificado emitido en el servidor

**Solución:** La clave privada se genera y protege en el servidor. La CSR solicita la emisión e incluye información pública. La CA realiza la verificación correspondiente y firma el certificado, que después se instala. No se entrega la clave privada en la CSR.

**Referencia:** 2.10. Creación dun certificado dixital — Certificados autofirmados e emitidos por unha CA · PDF original UD2, pág. 22

---

### DES-R19-U2-072 · short
¿Por qué un navegador puede advertir de un problema de confianza al abrir una web con certificado autofirmado aunque la comunicación esté cifrada?

**Solución:** Un certificado autofirmado está firmado por el propio titular y no por una CA en la que el navegador confíe automáticamente. TLS puede cifrar el tráfico, pero el navegador no puede establecer por defecto la confianza en la identidad del servidor mediante esa autoridad. El aviso se refiere a la validación de identidad, no necesariamente a la ausencia de cifrado.

**Referencia:** 2.10. Creación dun certificado dixital — Certificados autofirmados e emitidos por unha CA · PDF original UD2, pág. 22

---

### DES-R19-U2-073 · single
¿Qué contiene la solicitud de firma de certificado (CSR) que se envía a la CA?

A. Únicamente la configuración de puertos de Apache.
B. La clave privada del servidor y su contraseña de desbloqueo.
C. Las claves simétricas de todas las futuras conexiones TLS.
D. La clave pública y los datos del solicitante o dominio necesarios para la solicitud.

Respuesta correcta: D

**Solución:** La CSR incluye la clave pública y datos de identificación; se firma con la clave privada correspondiente, pero no la contiene. La clave privada debe permanecer protegida en el servidor.

**Referencia:** 2.10. Creación dun certificado dixital — Certificados autofirmados e emitidos por unha CA · PDF original UD2, pág. 22

---

### DES-R19-U2-074 · develop
¿Qué genera este comando? Explica las opciones -x509, -nodes, -days y -newkey, y distingue los dos archivos de salida.

```text
openssl req -x509 -nodes -days 365 \
    -newkey rsa:2048 \
    -keyout /etc/ssl/private/apache-https.key \
    -out /etc/ssl/certs/apache-https.crt \
    -subj "/CN=web1.test" \
    -addext "subjectAltName=DNS:web1.test,DNS:web2.test"
```

**Solución:** Genera una nueva clave RSA de 2048 bits y un certificado autofirmado válido durante 365 días. -x509 genera el certificado en lugar de una CSR; -nodes guarda la clave privada sin cifrarla con contraseña; -days fija la vigencia; -newkey especifica el tipo y tamaño de la clave. -keyout guarda la clave privada en el .key y -out el certificado en el .crt. El SAN identifica ambos dominios. La clave privada requiere permisos de protección adecuados.

**Referencia:** 2.10. Creación dun certificado dixital — OpenSSL · PDF original UD2, págs. 22–24

---

### DES-R19-U2-075 · match
Relaciona los argumentos de openssl req con su función en el comando del temario.

Relaciones correctas:
- -x509 → Generar directamente un certificado autofirmado
- -nodes → Guardar la clave privada sin contraseña de cifrado
- -days 365 → Establecer la validez durante 365 días
- -newkey rsa:2048 → Generar una nueva clave RSA de 2048 bits
- -keyout → Ruta de salida de la clave privada
- -out → Ruta de salida del certificado

**Solución:** Cada opción configura un aspecto distinto de la generación. -x509 selecciona el tipo de salida; -nodes afecta a la protección de la clave; -days fija la vigencia; -newkey genera la clave; -keyout y -out eligen las rutas de los dos archivos.

**Referencia:** 2.10. Creación dun certificado dixital — OpenSSL · PDF original UD2, pág. 23

---

### DES-R19-U2-076 · code
Un administrador encuentra estas dos opciones. ¿Qué riesgo debe tener en cuenta al almacenar el archivo indicado por -keyout?

```text
-nodes -keyout /etc/ssl/private/apache-https.key
```

**Solución:** -nodes hace que la clave privada se guarde sin protección por contraseña. Apache puede utilizarla sin pedir una contraseña al arrancar, pero quien obtenga acceso al archivo podría utilizarla. Por tanto, debe restringirse su acceso y evitar publicarlo. -keyout señala el archivo de la clave privada, no el certificado público.

**Referencia:** 2.10. Creación dun certificado dixital — OpenSSL · PDF original UD2, pág. 23

---

### DES-R19-U2-077 · code
El certificado contiene estas identidades y se utiliza para web1.test y web2.test. ¿Qué extensión permite incluir ambos nombres? ¿Qué ocurriría al solicitar web3.test si no existe ninguna otra identidad válida para él?

```text
-subj "/CN=web1.test"
-addext "subjectAltName=DNS:web1.test,DNS:web2.test"
```

**Solución:** La extensión subjectAltName (SAN) identifica los nombres web1.test y web2.test. web3.test no está incluido, de modo que la comprobación de identidad del dominio fallaría. El CN por sí solo ya no es suficiente según los apuntes. La coincidencia de nombres no elimina un posible aviso por falta de confianza en un certificado autofirmado.

**Referencia:** 2.10. Creación dun certificado dixital — CN, SAN e ficheiros · PDF original UD2, pág. 24

---

### DES-R19-U2-078 · short
¿Qué diferencia existe entre el archivo apache-https.key y apache-https.crt? ¿Cuál puede presentar Apache a los navegadores?

**Solución:** El .key contiene la clave privada del servidor y debe conservarse en secreto. El .crt es el certificado digital, que contiene la clave pública y los datos de identidad; Apache lo presenta a los navegadores. El navegador no necesita recibir el archivo .key para establecer HTTPS.

**Referencia:** 2.10. Creación dun certificado dixital — CN, SAN e ficheiros · PDF original UD2, pág. 24

---

### DES-R19-U2-079 · order
Ordena el intercambio simplificado de HTTP Basic cuando el cliente aún no ha enviado credenciales.

Orden correcto:
1. El navegador solicita el recurso protegido
2. Apache responde 401 con la cabecera WWW-Authenticate
3. El navegador obtiene las credenciales y envía Authorization con el esquema Basic
4. Apache verifica las credenciales con el proveedor configurado

**Solución:** La respuesta 401 plantea el desafío de autenticación mediante WWW-Authenticate. El navegador responde enviando Authorization con las credenciales codificadas. El servidor verifica los datos mediante el proveedor configurado y aplica las reglas de acceso.

**Referencia:** 2.11. Autenticación e control de acceso — HTTP Basic · PDF original UD2, pág. 25

---

### DES-R19-U2-080 · short
¿Qué papel cumplen WWW-Authenticate y Authorization en HTTP Basic? Indica cuál envía el servidor y cuál el cliente.

**Solución:** WWW-Authenticate se envía en la respuesta del servidor, normalmente con estado 401, para indicar el esquema de autenticación solicitado. Authorization se envía en la petición del cliente e incluye las credenciales con el esquema Basic. No son cabeceras intercambiables.

**Referencia:** 2.11. Autenticación e control de acceso — HTTP Basic · PDF original UD2, pág. 25

---

### DES-R19-U2-081 · single
HTTP Basic protege las credenciales porque Base64 las cifra antes de enviarlas al servidor.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución:** Base64 es una codificación reversible, no cifrado. Cualquiera que obtenga el valor puede decodificarlo. Por eso se utiliza HTTPS para proteger las credenciales y el resto de los datos durante el transporte.

**Referencia:** 2.11. Autenticación e control de acceso — HTTP Basic · PDF original UD2, pág. 25

---

### DES-R19-U2-082 · single
Apache cambia su proveedor de autenticación Basic de un fichero local a LDAP. ¿Qué cambia desde el punto de vista del mecanismo descrito?

A. La fuente de verificación de las credenciales; el intercambio HTTP Basic con el navegador sigue siendo el mismo.
B. Authorization deja de utilizarse y se sustituye por el certificado del servidor LDAP.
C. El navegador debe conectarse directamente al puerto LDAP.
D. Base64 pasa automáticamente a cifrar la contraseña.

Respuesta correcta: A

**Solución:** HTTP Basic define el intercambio con el navegador. El proveedor indica cómo Apache verifica los datos recibidos: puede consultar un fichero o LDAP. El navegador no necesita conocer esa fuente ni conectarse directamente a LDAP.

**Referencia:** 2.11. Autenticación e control de acceso — HTTP Basic · PDF original UD2, pág. 25

---

### DES-R19-U2-083 · short
¿Qué es LDAP y qué ventaja ofrece utilizarlo para autenticar usuarios de varias aplicaciones?

**Solución:** LDAP es un protocolo de acceso a un directorio que permite almacenar, organizar y consultar información jerárquica y centralizada. Un servicio de directorio puede gestionar usuarios, grupos y otros datos de acceso.

Distintas aplicaciones pueden consultar la misma fuente de identidad en vez de mantener cada una una lista independiente. OpenLDAP y Active Directory son ejemplos del temario.

**Referencia:** 2.11. Autenticación e control de acceso — LDAP · PDF original UD2, pág. 26

---

### DES-R19-U2-084 · develop
Explica la diferencia entre autenticación y autorización en Apache. Describe un caso en el que un usuario se autentique correctamente pero no obtenga acceso al recurso.

**Solución:** La autenticación comprueba la identidad del usuario, por ejemplo verificando su contraseña en un fichero o en LDAP. La autorización decide si esa identidad o esa petición cumple las condiciones de acceso al recurso.

Si un bloque exige Require user ana, un usuario llamado pedro puede presentar credenciales válidas y quedar autenticado, pero no satisfacer la condición de autorización. La autenticación correcta no concede acceso a todos los recursos.

**Referencia:** 2.11. Autenticación e control de acceso — Directivas de autorización: Require · PDF original UD2, pág. 27

---

### DES-R19-U2-085 · develop
¿Qué usuarios pueden satisfacer esta configuración y dónde se verifican sus credenciales? Explica el papel de AuthType, AuthName y Require.

```text
<Directory /var/www/html/privado>
    AuthType Basic
    AuthName "Zona privada"
    AuthBasicProvider file
    AuthUserFile /etc/apache2/.htpasswd
    Require valid-user
</Directory>
```

**Solución:** AuthType Basic selecciona el mecanismo HTTP Basic. AuthName identifica el ámbito de autenticación, mostrado normalmente como nombre de la zona.

AuthBasicProvider file selecciona el proveedor basado en fichero, cuya ruta fija AuthUserFile. Require valid-user autoriza a cualquier usuario que se autentique correctamente mediante ese proveedor, si las demás condiciones lo permiten. No exige pertenecer a un grupo concreto.

**Referencia:** 2.11. Autenticación e control de acceso — Directivas de autorización: Require · PDF original UD2, pág. 27

---

### DES-R19-U2-086 · code
Ana y Luis tienen credenciales válidas en el proveedor configurado. ¿Cuál de los dos cumple la regla de autorización? ¿Cambiaría si se usase Require valid-user?

```text
Require user ana
```

**Solución:** Solo Ana satisface Require user ana. Luis puede estar autenticado correctamente pero no autorizado por esta regla.

Require valid-user permitiría a los dos usuarios autenticados correctamente. La diferencia está en la condición de autorización, no en cómo se comprueban las contraseñas.

**Referencia:** 2.11. Autenticación e control de acceso — Directivas de autorización: Require · PDF original UD2, pág. 27

---

### DES-R19-U2-087 · code
Se ha configurado este requisito. Suponiendo que el proveedor de grupos está correctamente configurado, ¿basta con tener una contraseña válida para acceder?

```text
Require group administradores
```

**Solución:** No. El usuario debe estar autenticado y pertenecer al grupo administradores que consulta la configuración de autorización. Tener credenciales válidas no garantiza la pertenencia al grupo. Require valid-user sería una condición menos específica.

**Referencia:** 2.11. Autenticación e control de acceso — Directivas de autorización: Require · PDF original UD2, pág. 27

---

### DES-R19-U2-088 · code
¿Qué clientes cumplen esta condición? Compara 192.168.1.35 y 192.168.2.35 y explica si la regla exige un nombre de usuario.

```text
Require ip 192.168.1.0/24
```

**Solución:** 192.168.1.35 pertenece a la red 192.168.1.0/24 y cumple esta condición; 192.168.2.35 pertenece a otra red y no la cumple. Require ip autoriza por dirección IP, no exige por sí mismo introducir credenciales. Otros requisitos podrían restringir el acceso.

**Referencia:** 2.11. Autenticación e control de acceso — Directivas de autorización: Require · PDF original UD2, pág. 27

---

### DES-R19-U2-089 · match
Relaciona cada directiva Require con la condición que impone.

Relaciones correctas:
- Require all granted → Permitir el acceso a cualquier cliente
- Require all denied → Denegar el acceso a todos
- Require valid-user → Usuario autenticado correctamente
- Require user ana → Identidad concreta ana
- Require group administradores → Pertenencia al grupo indicado
- Require ip 192.168.1.0/24 → Dirección IP de la red indicada

**Solución:** Require es una directiva de autorización. Puede permitir o denegar universalmente o comprobar condiciones relacionadas con la identidad, el grupo o la red. No selecciona el proveedor que verifica las credenciales.

**Referencia:** 2.11. Autenticación e control de acceso — Directivas de autorización: Require · PDF original UD2, pág. 27

---

### DES-R19-U2-090 · code
¿A qué métodos se aplica la denegación de este bloque? Explica qué puede deducirse sobre POST y DELETE sin conocer las demás reglas.

```text
<Directory /var/www/html>
    <Limit GET POST>
        Require all denied
    </Limit>
</Directory>
```

**Solución:** La regla de denegación se aplica a GET y POST. POST queda denegado por este bloque.

DELETE no está incluido, por lo que no queda denegado por esta regla en particular; su acceso efectivo depende de otras reglas y de que el servidor admita el método. Limit delimita métodos, no solicita credenciales. Matiz técnico adicional: Apache trata HEAD junto a GET en este contexto.

**Referencia:** 2.11. Autenticación e control de acceso — Control segundo o método HTTP · PDF original UD2, pág. 28

---

### DES-R19-U2-091 · code
¿Qué diferencia introduce LimitExcept respecto al bloque Limit? Indica si esta regla deniega POST y PUT.

```text
<Directory /var/www/html>
    <LimitExcept GET POST>
        Require all denied
    </LimitExcept>
</Directory>
```

**Solución:** LimitExcept aplica la regla a todos los métodos excepto los indicados. POST queda fuera de esta denegación y PUT queda incluido, por lo que se deniega.

Que POST esté fuera de esta regla no garantiza por sí solo que otras directivas permitan acceder al recurso. Limit aplica la regla a los métodos enumerados; LimitExcept a los restantes.

**Referencia:** 2.11. Autenticación e control de acceso — Control segundo o método HTTP · PDF original UD2, pág. 28

---

### DES-R19-U2-092 · short
¿Qué diferencia existe entre Limit y LimitExcept? ¿Son por sí mismas mecanismos de autenticación?

**Solución:** Limit delimita las directivas de autorización a los métodos HTTP enumerados; LimitExcept aplica las directivas a los métodos que no están enumerados. Por sí mismas no verifican identidades ni piden credenciales: determinan a qué métodos se aplican las reglas contenidas.

**Referencia:** 2.11. Autenticación e control de acceso — Control segundo o método HTTP · PDF original UD2, pág. 28

---

### DES-R19-U2-093 · short
Diferencia el access log y el error log de Apache. Indica qué directiva permite configurar cada uno.

**Solución:** El access log registra solicitudes HTTP y las respuestas enviadas, incluyendo datos como el cliente, el recurso y el estado. Se configura con CustomLog, que indica el archivo y el formato.

El error log registra errores y avisos del servidor y se configura mediante ErrorLog. Ambos permiten investigar problemas desde perspectivas distintas.

**Referencia:** 2.12. Xestión de rexistros (logs) — Configuración dos rexistros · PDF original UD2, pág. 29

---

### DES-R19-U2-094 · code
¿Dónde quedan registradas las solicitudes de este sitio y qué función desempeña combined? ¿Qué información guarda ErrorLog?

```text
ErrorLog ${APACHE_LOG_DIR}/web1-error.log
CustomLog ${APACHE_LOG_DIR}/web1-access.log combined
```

**Solución:** Las solicitudes quedan registradas en web1-access.log dentro del directorio indicado por APACHE_LOG_DIR. combined identifica el formato definido con LogFormat, que determina los campos del registro. web1-error.log recibe errores y avisos del sitio. ErrorLog no define los campos del registro de accesos.

**Referencia:** 2.12. Xestión de rexistros (logs) — Configuración dos rexistros · PDF original UD2, pág. 29

---

### DES-R19-U2-095 · single
¿Qué relación existe entre LogFormat y CustomLog?

A. LogFormat activa el registro de errores y CustomLog cambia el código HTTP.
B. LogFormat define los campos y puede asignar un nombre al formato; CustomLog selecciona el archivo de acceso y el formato que se utiliza.
C. CustomLog define únicamente los campos y LogFormat selecciona el sitio virtual.
D. Las dos directivas son equivalentes y solo cambian el nombre del fichero.

Respuesta correcta: B

**Solución:** LogFormat describe qué datos se anotarán; CustomLog indica dónde guardar el registro de accesos y qué formato usar. ErrorLog establece la ubicación del registro de errores.

**Referencia:** 2.12. Xestión de rexistros (logs) — Configuración dos rexistros · PDF original UD2, pág. 29

---

### DES-R19-U2-096 · match
Relaciona los campos del formato combined con su significado.

Relaciones correctas:
- %h → Dirección IP o nombre del cliente
- %u → Usuario autenticado, si existe
- %r → Método, recurso y versión HTTP de la solicitud
- %>s → Código HTTP final enviado al cliente
- %O → Bytes enviados, incluidas las cabeceras HTTP

**Solución:** Estos campos identifican el cliente, el usuario autenticado, la petición, el resultado final y el tamaño enviado. %h y %u no son equivalentes: una dirección de red no identifica necesariamente a una cuenta de usuario.

**Referencia:** 2.12. Xestión de rexistros (logs) — Campos do formato combined · PDF original UD2, pág. 30

---

### DES-R19-U2-097 · develop
Interpreta esta línea de access log en formato combined: identifica cliente, usuario autenticado, método, recurso, versión HTTP, estado y bytes enviados.

```text
192.168.1.25 - ana [28/Nov/2026:12:30:00 +0100] "GET /privado/index.html HTTP/1.1" 200 1240 "-" "Mozilla/5.0"
```

**Solución:** El cliente es 192.168.1.25; el campo identd aparece como guion y el usuario autenticado es ana. Se solicitó /privado/index.html mediante GET y HTTP/1.1.

El estado final fue 200 y se enviaron 1240 bytes según %O, incluidas las cabeceras. Referer no está disponible y User-Agent contiene Mozilla/5.0. La línea indica una petición atendida con éxito.

**Referencia:** 2.12. Xestión de rexistros (logs) — Campos do formato combined · PDF original UD2, pág. 30

---

### DES-R19-U2-098 · develop
Compara las dos líneas de registro. ¿Qué diferencia indican los estados HTTP y el campo de usuario?

```text
192.168.1.25 - - [28/Nov/2026:12:30:00 +0100] "GET /privado/ HTTP/1.1" 401 430 "-" "Mozilla/5.0"
192.168.1.25 - ana [28/Nov/2026:12:30:05 +0100] "GET /privado/ HTTP/1.1" 200 1240 "-" "Mozilla/5.0"
```

**Solución:** La primera petición recibió 401, estado asociado a la necesidad o fallo de autenticación; no consta usuario autenticado en %u. La segunda recibió 200 y registra a ana como usuario autenticado. Es compatible con un desafío HTTP Basic seguido de una autenticación correcta, aunque una línea aislada no permite reconstruir toda la causa del 401.

**Referencia:** 2.12. Xestión de rexistros (logs) — Campos do formato combined · PDF original UD2, pág. 30

---

### DES-R19-U2-099 · short
¿Qué información aportan Referer y User-Agent al analizar un registro de accesos? ¿Qué significa un guion si no hay información?

**Solución:** Referer indica la página desde la que se llegó al recurso cuando el cliente proporciona esa cabecera. User-Agent contiene información declarada por el navegador u otro cliente.

Un guion suele representar un campo sin información disponible. Estas cabeceras no constituyen por sí solas una identificación fiable del usuario.

**Referencia:** 2.12. Xestión de rexistros (logs) — Campos do formato combined · PDF original UD2, pág. 30

---

### DES-R19-U2-100 · match
Relaciona las herramientas con su finalidad principal según los apuntes.

Relaciones correctas:
- mod_status → Consultar el estado de Apache en un instante
- GoAccess → Analizar registros de acceso y generar informes
- Prometheus → Recoger y almacenar métricas
- Grafana → Visualizar métricas mediante paneles y gráficos

**Solución:** mod_status muestra actividad del servidor, GoAccess analiza logs, Prometheus recopila métricas y Grafana permite construir visualizaciones. Grafana puede utilizar Prometheus como fuente de datos.

**Referencia:** 2.12. Xestión de rexistros (logs) — Ferramentas de monitorización e análise · PDF original UD2, pág. 31

---

### DES-R19-U2-101 · single
Se quiere analizar un access log ya existente y generar un informe estadístico de las solicitudes recibidas. ¿Qué herramienta se ajusta mejor a ese objetivo?

A. mod_status.
B. Grafana sin una fuente de datos.
C. GoAccess.
D. mod_ssl.

Respuesta correcta: C

**Solución:** GoAccess está orientado al análisis de ficheros de acceso y a generar informes estadísticos. mod_status muestra el estado del servidor; mod_ssl habilita TLS y Grafana visualiza datos procedentes de fuentes de métricas.

**Referencia:** 2.12. Xestión de rexistros (logs) — Ferramentas de monitorización e análise · PDF original UD2, pág. 31

---

### DES-R19-U2-102 · develop
Compara Prefork, Worker y Event indicando cómo organizan los procesos y los hilos y qué diferencia introduce Event en las conexiones persistentes.

**Solución:** Prefork utiliza varios procesos independientes, cada uno atendiendo una petición a la vez. Worker combina procesos con varios hilos, de modo que varios hilos pueden atender peticiones simultáneamente.

Event también utiliza procesos e hilos, pero mejora la gestión de conexiones persistentes para evitar que los hilos de trabajo permanezcan ocupados innecesariamente mientras esperan la siguiente petición. El MPM determina cómo Apache organiza los recursos de procesamiento.

**Referencia:** 2.13. Módulo de monitorización: mod_status — MPM · PDF original UD2, pág. 31

---

### DES-R19-U2-103 · single
¿Qué MPM está diseñado para gestionar más eficientemente las conexiones Keep-Alive sin ocupar innecesariamente los hilos de trabajo?

A. mod_status, que sustituye a los MPM.
B. Prefork.
C. Worker sin las mejoras específicas de Event.
D. Event.

Respuesta correcta: D

**Solución:** Event se basa en procesos e hilos y mejora la gestión de las conexiones persistentes. Worker también utiliza hilos, pero Event optimiza la espera entre peticiones; Prefork utiliza procesos independientes. mod_status es un módulo de monitorización, no un MPM.

**Referencia:** 2.13. Módulo de monitorización: mod_status — MPM · PDF original UD2, pág. 31

---

### DES-R19-U2-104 · short
¿Qué diferencia existe entre Busy workers e Idle workers? Explica qué significa que haya muchos ocupados y pocos libres en una captura.

**Solución:** Los Busy workers están atendiendo peticiones; los Idle workers están libres y disponibles. Muchos ocupados y pocos libres indican que, en ese instante, una proporción alta de la capacidad está en uso. No bastan para demostrar una saturación permanente: conviene observar la evolución y compararla con la configuración y el límite de workers.

**Referencia:** 2.13. Módulo de monitorización: mod_status — MPM · PDF original UD2, pág. 31

---

### DES-R19-U2-105 · develop
Interpreta los cinco parámetros de este ejemplo de MPM Prefork. Distingue los procesos iniciales, los libres, el máximo simultáneo y el límite de vida de un proceso.

```text
StartServers 5
MinSpareServers 5
MaxSpareServers 10
MaxRequestWorkers 150
MaxConnectionsPerChild 1000
```

**Solución:** StartServers fija cinco procesos iniciales. MinSpareServers y MaxSpareServers indican que se intenta mantener entre cinco y diez procesos libres.

MaxRequestWorkers limita a 150 los procesos que pueden atender peticiones simultáneamente en Prefork. MaxConnectionsPerChild hace que cada proceso sea sustituido después de atender 1000 conexiones, limitando la acumulación de recursos a lo largo de su vida. No son cinco límites equivalentes.

**Referencia:** 2.13. Módulo de monitorización: mod_status — Configuración dos workers · PDF original UD2, pág. 32

---

### DES-R19-U2-106 · code
¿Qué significa el valor 0 de MaxConnectionsPerChild? ¿Se deshabilita el procesamiento de solicitudes?

```text
MaxConnectionsPerChild 0
```

**Solución:** No se establece un límite de conexiones atendidas antes de sustituir el proceso por ese motivo. El proceso puede seguir atendiendo conexiones. El valor no desactiva el servidor, no fija el número de workers simultáneos y no significa que se permitan cero peticiones.

**Referencia:** 2.13. Módulo de monitorización: mod_status — Configuración dos workers · PDF original UD2, pág. 32

---

### DES-R19-U2-107 · match
Relaciona las directivas de Prefork con los parámetros que regulan.

Relaciones correctas:
- StartServers → Procesos creados inicialmente
- MinSpareServers → Mínimo de procesos libres que se intenta mantener
- MaxSpareServers → Máximo de procesos libres que se intenta mantener
- MaxRequestWorkers → Máximo de procesos que atienden peticiones simultáneas
- MaxConnectionsPerChild → Conexiones atendidas por un proceso antes de ser sustituido

**Solución:** Las directivas regulan momentos y límites distintos: arranque, procesos en reserva, capacidad simultánea y renovación de procesos. El estado real en un instante se observa mediante mod_status.

**Referencia:** 2.13. Módulo de monitorización: mod_status — Configuración dos workers · PDF original UD2, pág. 32

---

### DES-R19-U2-108 · short
¿En qué se diferencian Total accesses y Requests currently being processed en mod_status?

**Solución:** Total accesses es el acumulado de peticiones atendidas desde el arranque. Requests currently being processed es el número de peticiones que se están atendiendo en el instante mostrado. El primero es una medida acumulativa y el segundo una medida instantánea de actividad.

**Referencia:** 2.13. Módulo de monitorización: mod_status — Información relevante · PDF original UD2, pág. 32

---

### DES-R19-U2-109 · single
En el indicador M de mod_status, ¿qué representan W y _ según los apuntes?

A. W indica la cantidad de bytes; _ indica el número de conexiones máximas.
B. W indica que está esperando una conexión; _ indica que envía una respuesta.
C. W indica un error HTTP 404; _ indica un error 403.
D. W indica que se está enviando una respuesta; _ indica que el worker espera una conexión.

Respuesta correcta: D

**Solución:** El campo M refleja el estado de cada worker. W corresponde al envío de una respuesta y _ a la espera de una conexión. No son códigos HTTP ni valores de configuración.

**Referencia:** 2.13. Módulo de monitorización: mod_status — Información relevante · PDF original UD2, pág. 32

---

### DES-R19-U2-110 · short
Observa la captura de mod_status. ¿Qué información permiten identificar las columnas Client, VHost y Request? Explica por qué no representan lo mismo.

![Recorte del PDF](public/temario/r19-u2-status.png)

**Solución:** Client identifica la dirección del cliente que realiza la petición. VHost señala el sitio virtual al que se dirige.

Request contiene el método HTTP y el recurso solicitado (y puede mostrar la versión HTTP). Estos campos permiten relacionar un cliente con la petición y el sitio que la atiende. En el contenedor de clase, 172.17.0.1 puede representar al anfitrión visto desde el contenedor.

**Referencia:** 2.13. Módulo de monitorización: mod_status — Información das peticións · PDF original UD2, pág. 33

---

### DES-R19-U2-111 · code
¿Qué indica cada argumento de esta directiva y por qué se recomienda cargar únicamente los módulos necesarios?

```text
LoadModule deflate_module /usr/lib/apache2/modules/mod_deflate.so
```

**Solución:** LoadModule carga un módulo dinámico. deflate_module identifica el módulo y la ruta señala el archivo que contiene su implementación. Mantener solo los módulos necesarios reduce funcionalidades innecesarias, puede ahorrar recursos y limita la superficie de ataque. El módulo deflate permite comprimir determinadas respuestas.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Carga de módulos · PDF original UD2, pág. 34

---

### DES-R19-U2-112 · code
En /var/www/html existe un .htaccess que contiene una regla de autenticación. ¿Puede modificar la configuración efectiva de Apache en el directorio con este bloque? Justifica.

```text
<Directory /var/www/html>
    AllowOverride None
    Require all granted
</Directory>
```

**Solución:** No, suponiendo que no se haya configurado AllowOverrideList u otra excepción. AllowOverride None impide que .htaccess aporte directivas en ese ámbito.

Require all granted autoriza el acceso según esa regla. Deshabilitar .htaccess evita comprobaciones innecesarias y modificaciones locales de las reglas principales. No se está deshabilitando el fichero apache2.conf.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — AllowOverride · PDF original UD2, pág. 34

---

### DES-R19-U2-113 · short
¿Para qué sirve un fichero .htaccess y qué determina si Apache permite utilizarlo?

**Solución:** Es un fichero de configuración local colocado en el directorio donde se desean aplicar reglas, que pueden afectar también a sus descendientes. AllowOverride determina qué categorías de directivas se permiten; con None no se autorizan esas categorías. El administrador controla el alcance de las modificaciones locales.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — AllowOverride · PDF original UD2, pág. 34

---

### DES-R19-U2-114 · develop
En esta estructura, ¿a qué archivos o directorios pueden afectar las reglas de cada .htaccess, suponiendo que están permitidas?

```text
/var/www/html/
├── .htaccess
├── index.php
├── privada/
│   ├── .htaccess
│   └── documentos.php
└── imaxes/
    └── foto.jpg
```

**Solución:** El .htaccess de /var/www/html establece reglas para el directorio principal y sus descendientes, incluidos privada e imaxes. El de privada define reglas específicas para ese directorio y sus descendientes, no para imaxes ni el index.php situado en el directorio padre. Las reglas concretas pueden combinarse o sustituirse según las directivas y permisos configurados.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Ficheiros .htaccess · PDF original UD2, pág. 35

---

### DES-R19-U2-115 · match
Relaciona cada categoría de AllowOverride con la finalidad de las directivas que permite según los apuntes.

Relaciones correctas:
- AuthConfig → Autenticación y autorización
- FileInfo → Redirecciones y documentos de error
- Indexes → Configuración del listado y archivos de inicio de directorios
- Options → Opciones de funcionamiento del directorio

**Solución:** Las categorías permiten delegar distintos tipos de configuración a .htaccess. AuthConfig se refiere al acceso; FileInfo incluye redirecciones y documentos de error; Indexes incluye aspectos de índices; Options autoriza la directiva Options. No todas las directivas de Apache son válidas en .htaccess.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Ficheiros .htaccess · PDF original UD2, pág. 35

---

### DES-R19-U2-116 · code
Solo se desea permitir que .htaccess configure autenticación y autorización. ¿Qué categoría del bloque sobra si no se necesitan redirecciones ni documentos de error?

```text
<Directory /var/www/html>
    AllowOverride AuthConfig FileInfo
</Directory>
```

**Solución:** FileInfo sobra para ese objetivo, porque permite, entre otras, directivas relacionadas con redirecciones y documentos de error. AuthConfig es la categoría relacionada con autenticación y autorización. Limitar las categorías reduce las modificaciones que puede introducir un fichero local.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — AllowOverride · PDF original UD2, pág. 36

---

### DES-R19-U2-117 · single
AllowOverride All permite colocar cualquier directiva de Apache dentro de un fichero .htaccess, incluso si solo se admite en contexto global.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución:** All permite las categorías de directivas admitidas en .htaccess. No convierte todas las directivas globales en directivas válidas en ese contexto. Deben respetarse tanto el contexto de la directiva como la autorización del administrador.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — AllowOverride · PDF original UD2, pág. 36

---

### DES-R19-U2-118 · develop
El servidor llega al límite indicado. ¿Qué ocurre con nuevas peticiones y por qué aumentar el límite sin tener en cuenta la memoria podría empeorar el rendimiento?

```text
MaxRequestWorkers 150
```

**Solución:** La directiva limita a 150 las peticiones que pueden atenderse simultáneamente en la configuración descrita. Cuando se alcanza la capacidad, las nuevas peticiones deben esperar si es posible.

Un valor muy alto puede provocar un consumo excesivo de memoria y degradar el rendimiento; uno demasiado bajo puede limitar la capacidad de respuesta. Hay que considerar el MPM y el consumo de cada proceso o hilo.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — MaxRequestWorkers · PDF original UD2, pág. 36

---

### DES-R19-U2-119 · short
¿Por qué no existe un valor universalmente óptimo para MaxRequestWorkers? ¿Qué antigua directiva sustituye en Apache 2.4?

**Solución:** El valor adecuado depende de la memoria disponible, del consumo de procesos o hilos, del MPM y de la carga. Un valor insuficiente limita la concurrencia; uno excesivo puede agotar recursos. En Apache 2.4 sustituye a la antigua directiva MaxClients.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — MaxRequestWorkers · PDF original UD2, pág. 36

---

### DES-R19-U2-120 · code
Explica qué efecto tiene esta configuración cuando un navegador solicita varios recursos y qué representa exactamente el número 5.

```text
KeepAlive On
KeepAliveTimeout 5
```

**Solución:** KeepAlive On permite reutilizar una conexión TCP para varias peticiones HTTP. KeepAliveTimeout 5 indica que Apache espera hasta cinco segundos la siguiente petición en una conexión persistente antes de cerrarla.

No es el tiempo máximo de ejecución de una petición. Reutilizar conexiones reduce el coste de establecer una conexión nueva para cada recurso.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Conexións persistentes · PDF original UD2, pág. 37

---

### DES-R19-U2-121 · code
¿Qué cambia al pasar de KeepAlive On a Off? ¿Tiene sentido interpretar KeepAliveTimeout como el tiempo máximo de respuesta?

```text
KeepAlive Off
KeepAliveTimeout 20
```

**Solución:** Con KeepAlive Off se deshabilita la reutilización persistente de las conexiones HTTP en el modelo del temario. KeepAliveTimeout regula la espera de la siguiente petición cuando se permiten conexiones persistentes; no es el tiempo máximo para generar una respuesta. En este ejemplo no se aprovecha esa espera persistente.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Conexións persistentes · PDF original UD2, pág. 37

---

### DES-R19-U2-122 · short
¿Qué ventaja tienen las conexiones persistentes y qué inconveniente puede producir un KeepAliveTimeout excesivamente alto?

**Solución:** Permiten realizar varias peticiones sobre una misma conexión TCP, evitando establecer una conexión nueva para cada imagen, hoja de estilo u otro recurso. Un tiempo de espera excesivo puede mantener recursos del servidor ocupados cuando no hay peticiones activas, especialmente según el MPM empleado.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Conexións persistentes · PDF original UD2, pág. 37

---

### DES-R19-U2-123 · develop
¿Qué tipos de contenido selecciona esta configuración para comprimir? ¿Qué módulo y qué condición aparecen en el bloque?

```text
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/plain text/css
    AddOutputFilterByType DEFLATE application/javascript application/json
</IfModule>
```

**Solución:** El bloque aplica el filtro DEFLATE a los tipos MIME HTML, texto plano, CSS, JavaScript y JSON, cuando mod_deflate está cargado. La compresión se utiliza cuando corresponde según la negociación HTTP.

IfModule condiciona la aplicación de las directivas a la disponibilidad del módulo. El bloque no incluye JPEG o PNG, que ya suelen estar comprimidos.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Compresión · PDF original UD2, pág. 37

---

### DES-R19-U2-124 · short
Explica la negociación de compresión HTTP indicando qué cabecera envía el navegador y cuál utiliza Apache para identificar una respuesta comprimida.

**Solución:** El navegador indica los formatos de compresión que admite mediante Accept-Encoding. Si Apache selecciona una codificación compatible, por ejemplo gzip mediante mod_deflate, identifica la respuesta comprimida con Content-Encoding. El objetivo es transmitir menos datos; no se trata de cifrar el contenido.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Compresión · PDF original UD2, pág. 37

---

### DES-R19-U2-125 · single
¿Qué grupo de recursos suele beneficiarse especialmente de la compresión Gzip descrita en los apuntes?

A. JPEG, PNG y ZIP en todos los casos.
B. Solo certificados digitales y claves privadas.
C. HTML, CSS, texto plano y JSON.
D. Únicamente recursos que el navegador ya tiene almacenados en caché.

Respuesta correcta: C

**Solución:** Los recursos de texto suelen ofrecer buenas posibilidades de compresión. JPEG, PNG y ZIP normalmente ya están comprimidos, por lo que recomprimirlos no suele aportar la misma ventaja. La compresión es diferente de la caché.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Compresión · PDF original UD2, pág. 37

---

### DES-R19-U2-126 · short
¿Qué objetivo tiene la caché HTTP y en qué lugares pueden almacenarse las copias de los recursos?

**Solución:** La caché conserva temporalmente copias de recursos para evitar descargarlos de nuevo en cada petición cuando se pueden reutilizar. Puede existir en el navegador, en un proxy intermediario o en el propio servidor.

Así se reducen solicitudes y transferencia de datos. La duración debe ajustarse a la frecuencia con la que cambia cada recurso.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Caché HTTP · PDF original UD2, pág. 38

---

### DES-R19-U2-127 · match
Relaciona los módulos con su función respecto a la caché y las cabeceras HTTP.

Relaciones correctas:
- mod_expires → Establecer el tiempo durante el que los recursos pueden conservarse en caché
- mod_headers → Añadir o modificar cabeceras HTTP
- mod_cache → Proporcionar mecanismos de caché en el servidor

**Solución:** mod_expires permite configurar tiempos de validez; mod_headers permite modificar cabeceras, incluidas las de caché; mod_cache implementa mecanismos de almacenamiento de respuestas en el servidor. No son tres nombres para la misma funcionalidad.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Caché HTTP · PDF original UD2, pág. 38

---

### DES-R19-U2-128 · code
Interpreta el bloque: ¿qué recursos reciben esta política, durante cuánto tiempo y desde qué momento se calcula la vigencia?

```text
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType image/jpeg "access plus 1 month"
    ExpiresByType image/png "access plus 1 month"
</IfModule>
```

**Solución:** Si mod_expires está cargado, ExpiresActive On activa la generación de información de expiración. Los recursos de tipo image/jpeg e image/png pueden considerarse válidos durante un mes contado desde el acceso.

La política no se aplica automáticamente a todos los demás tipos MIME. No garantiza que cada imagen quede almacenada durante todo ese mes.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Caché HTTP · PDF original UD2, pág. 38

---

### DES-R19-U2-129 · single
¿Por qué no conviene utilizar indiscriminadamente un tiempo de caché de un mes para recursos que se modifican varias veces al día?

A. Porque establecer un tiempo de validez impide configurar HTTPS.
B. Porque la caché fuerza a descargar los recursos en cada petición.
C. Porque la caché solo admite recursos que nunca se modifican.
D. Porque el cliente podría seguir utilizando una copia válida en caché aunque el recurso del servidor haya cambiado.

Respuesta correcta: D

**Solución:** Una política de caché muy larga puede provocar que se reutilice contenido desactualizado. El tiempo debe adaptarse al ritmo de cambios y a las necesidades del recurso. La caché no impide configurar HTTPS.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Caché HTTP · PDF original UD2, pág. 38

---

### DES-R19-U2-130 · code
Una aplicación recibe formularios con archivos. ¿Qué parte de la petición limita este bloque, en qué unidad y a qué tamaño equivale el valor?

```text
<Directory /var/www/html>
    LimitRequestBody 1048576
</Directory>
```

**Solución:** Limita el tamaño del cuerpo de la petición HTTP en el ámbito indicado. El valor está expresado en bytes: 1048576 bytes equivalen a 1 MiB (1024 × 1024).

No limita el número de peticiones simultáneas ni el tamaño de la respuesta. El cuerpo incluye el contenido del formulario y su codificación, no únicamente los bytes del archivo.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — LimitRequestBody · PDF original UD2, pág. 38

---

### DES-R19-U2-131 · single
¿Qué directiva utilizarías para limitar el tamaño del cuerpo de una petición, sin modificar el número de peticiones simultáneas?

A. MaxRequestWorkers.
B. KeepAliveTimeout.
C. ExpiresByType.
D. LimitRequestBody.

Respuesta correcta: D

**Solución:** LimitRequestBody establece un límite en bytes para el cuerpo de la petición. MaxRequestWorkers controla la concurrencia; KeepAliveTimeout regula la espera de la siguiente petición persistente; ExpiresByType configura tiempos de caché.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — LimitRequestBody · PDF original UD2, pág. 38

---

### DES-R19-U2-132 · develop
Un administrador quiere proteger un servidor Apache que recibe credenciales de usuarios. Explica cuatro medidas complementarias de los apuntes, indicando qué riesgo reduce cada una.

**Solución:** HTTPS cifra la comunicación y protege las credenciales en tránsito. Un firewall restringe las conexiones y deja accesibles solo los puertos necesarios.

Las actualizaciones corrigen vulnerabilidades del servidor, los módulos y el sistema operativo. Los registros y la monitorización ayudan a detectar errores y comportamientos sospechosos. Estas medidas deben combinarse con permisos y reglas de autenticación y autorización; ninguna sustituye a las demás.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Outras medidas · PDF original UD2, pág. 39

---

### DES-R19-U2-133 · multi
Selecciona las medidas que mejoran la seguridad del servidor de acuerdo con los apuntes.

A. Supervisar registros y actividad para detectar problemas.
B. Permitir acceso a todos los directorios para evitar errores 403.
C. Utilizar HTTPS para las comunicaciones que contienen credenciales.
D. Habilitar todos los módulos disponibles aunque no se necesiten.
E. Restringir los puertos expuestos mediante un firewall.
F. Mantener Apache, sus módulos y el sistema operativo actualizados.

Respuesta correcta: A, C, E, F

**Solución:** Actualizaciones, firewall, HTTPS y supervisión cubren riesgos diferentes. Los módulos innecesarios aumentan la superficie de ataque y las reglas de acceso deben conceder únicamente los permisos que sean necesarios.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Outras medidas · PDF original UD2, pág. 39

---

### DES-R19-U2-134 · develop
Interpreta el protocolo, la dirección y el puerto de esta parte de AuthLDAPURL. ¿Por qué se utiliza 127.0.0.1 en el ejemplo de las prácticas?

```text
AuthLDAPURL "ldap://127.0.0.1:389/ou=usuarios,dc=empresa,dc=test?uid?sub?(objectClass=inetOrgPerson)"
```

**Solución:** ldap:// selecciona el protocolo LDAP; 127.0.0.1 es la dirección de loopback del propio entorno donde se ejecuta Apache; 389 es el puerto convencional LDAP. En el ejemplo Apache y LDAP están en el mismo contenedor, por lo que se utiliza esa dirección.

LDAPS con TLS implícito emplea habitualmente el puerto 636. El prefijo ldap:// no garantiza por sí solo una conexión cifrada.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — AuthLDAPURL e enderezo · PDF original UD2, pág. 39

---

### DES-R19-U2-135 · short
Diferencia el puerto habitual de LDAP del de LDAPS e indica a qué componente se refiere el puerto de AuthLDAPURL.

**Solución:** LDAP utiliza habitualmente el puerto 389; LDAPS con TLS implícito, el 636. En AuthLDAPURL el puerto corresponde al servicio de directorio al que se conecta Apache, no al puerto HTTP o HTTPS que utiliza el navegador para acceder a la página web.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — AuthLDAPURL e enderezo · PDF original UD2, pág. 39

---

### DES-R19-U2-136 · develop
Identifica la unidad organizativa, los componentes del dominio y la base de búsqueda de esta configuración. Escribe el DN de alumno2 si su entrada está directamente bajo esa unidad.

```text
ou=usuarios,dc=empresa,dc=test
```

**Solución:** ou=usuarios identifica la unidad organizativa usuarios. dc=empresa y dc=test identifican los componentes del dominio empresa.test. La cadena completa es la base desde la que se busca en el directorio.

El DN de la entrada indicada es uid=alumno2,ou=usuarios,dc=empresa,dc=test. El DN identifica la posición de una entrada en la jerarquía.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Localización dos usuarios · PDF original UD2, pág. 40

---

### DES-R19-U2-137 · match
Relaciona los componentes de una entrada LDAP con su significado en el ejemplo del temario.

Relaciones correctas:
- ou → Unidad organizativa
- dc → Componente del dominio
- uid → Atributo que identifica el nombre de usuario en el ejemplo
- DN → Nombre distinguido que identifica una entrada

**Solución:** ou y dc forman parte de la jerarquía del directorio. uid se utiliza en este ejemplo para buscar el nombre de usuario. El DN identifica una entrada por su nombre completo dentro de la estructura jerárquica.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Localización dos usuarios · PDF original UD2, pág. 40

---

### DES-R19-U2-138 · develop
El usuario alumno1 está directamente bajo ou=usuarios y alumno2 bajo una unidad organizativa hija de usuarios. Si ambos cumplen el filtro y sus uid coinciden con los respectivos nombres buscados, ¿cuál puede localizarse con one y cuál con sub?

```text
AuthLDAPURL "ldap://127.0.0.1:389/ou=usuarios,dc=empresa,dc=test?uid?one?(objectClass=inetOrgPerson)"
```

**Solución:** one busca solo en el nivel inmediatamente inferior a la base, por lo que puede localizar alumno1 pero no alumno2 si está en un subnivel más profundo. sub incluye la base y todos sus descendientes, por lo que puede localizar ambos. La coincidencia del atributo uid y del filtro sigue siendo necesaria.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Ámbito da busca e filtro · PDF original UD2, pág. 40

---

### DES-R19-U2-139 · single
¿Qué ámbito de búsqueda LDAP limita la consulta exclusivamente a la propia entrada que constituye la base?

A. sub.
B. uid.
C. one.
D. base.

Respuesta correcta: D

**Solución:** base solo incluye la entrada base. one incluye las entradas inmediatamente inferiores y sub abarca la base y todos sus descendientes. uid es el atributo empleado para buscar el nombre de usuario en el ejemplo, no un ámbito de búsqueda.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Ámbito da busca e filtro · PDF original UD2, pág. 40

---

### DES-R19-U2-140 · develop
En el fragmento siguiente, ¿qué función desempeñan uid y (objectClass=inetOrgPerson)? ¿Qué ocurre si una entrada coincide con el nombre de usuario, pero no pertenece a esa clase?

```text
?uid?sub?(objectClass=inetOrgPerson)
```

**Solución:** uid indica el atributo que Apache utiliza para localizar el nombre de usuario. sub define una búsqueda sobre la base y sus descendientes. El filtro exige que las entradas pertenezcan a la clase inetOrgPerson. Una entrada que coincida con el nombre pero no cumpla el filtro no se incluye entre los resultados de esta búsqueda.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Ámbito da busca e filtro · PDF original UD2, pág. 40

---

### DES-R19-U2-141 · develop
¿Qué identidad describe AuthLDAPBindDN y a quién corresponde AuthLDAPBindPassword? ¿Son necesariamente las credenciales del usuario que abre la web?

```text
AuthLDAPBindDN "cn=apache-reader,ou=usuarios,dc=empresa,dc=test"
AuthLDAPBindPassword "<contraseña de la cuenta de consulta>"
```

**Solución:** AuthLDAPBindDN identifica la cuenta apache-reader utilizada por Apache para realizar consultas al directorio LDAP. AuthLDAPBindPassword contiene la contraseña de esa cuenta de consulta.

No son necesariamente las credenciales del usuario que entra en la web. Apache localiza la entrada del usuario y comprueba posteriormente la contraseña que este ha proporcionado mediante LDAP.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Conta de consulta · PDF original UD2, pág. 41

---

### DES-R19-U2-142 · short
Explica por qué se debe distinguir entre apache-reader y alumno1 en la autenticación LDAP del ejemplo.

**Solución:** apache-reader es la cuenta con la que Apache consulta el directorio y localiza la entrada correspondiente. alumno1 es el usuario que introduce sus credenciales en el navegador para acceder al sitio. La contraseña de consulta no sustituye a la contraseña de alumno1: ambas cumplen funciones distintas.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Conta de consulta · PDF original UD2, pág. 41

---

### DES-R19-U2-143 · develop
Describe el proceso desde que el navegador envía credenciales HTTP Basic hasta que Apache consulta LDAP y verifica al usuario. Explica el papel de AuthLDAPURL, AuthLDAPBindDN y AuthLDAPBindPassword.

**Solución:** El navegador envía las credenciales HTTP Basic a Apache (protegidas durante el transporte si se utiliza HTTPS). AuthLDAPURL indica a Apache dónde está el directorio y cómo localizar la entrada: dirección, base, atributo, ámbito y filtro.

AuthLDAPBindDN y AuthLDAPBindPassword identifican la cuenta de consulta que Apache utiliza para buscar la entrada. Una vez localizada, Apache verifica mediante LDAP las credenciales del usuario que quiere acceder. La autorización determina posteriormente si esa identidad cumple las reglas del recurso. El navegador no tiene que conectarse directamente al servidor LDAP.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Resumo da configuración · PDF original UD2, pág. 42

---

### DES-R19-U2-144 · multi
Selecciona las afirmaciones correctas sobre la configuración LDAP del temario.

A. La cuenta apache-reader representa necesariamente a todos los usuarios que inician sesión.
B. El parámetro sub significa que se consulta exclusivamente la entrada base.
C. AuthLDAPURL indica dónde y cómo localizar los usuarios.
D. AuthLDAPBindPassword debe protegerse porque contiene la contraseña de dicha cuenta.
E. AuthLDAPBindDN identifica la cuenta de consulta de Apache.

Respuesta correcta: C, D, E

**Solución:** La URL define la búsqueda; las directivas Bind identifican la cuenta que realiza esa búsqueda. El usuario que intenta entrar tiene su propia identidad. sub incluye la base y sus descendientes, y la contraseña de consulta debe mantenerse protegida.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Resumo da configuración · PDF original UD2, pág. 42

---

### DES-R19-U2-145 · short
Completa el nombre de la directiva: ______ index.html index.php. Debe buscar primero index.html al solicitar un directorio.

**Solución:** DirectoryIndex. Esta directiva establece los nombres y el orden de búsqueda de los recursos de inicio. Si no existe index.html, Apache intenta localizar index.php.

**Referencia:** 2.4. Directivas de configuración básicas — Localización e presentación do contido · PDF original UD2, pág. 8

---

### DES-R19-U2-146 · short
Completa la ruta del fichero de Ubuntu que contiene habitualmente las directivas Listen: /etc/apache2/________.

**Solución:** ports.conf. El fichero /etc/apache2/ports.conf contiene la configuración de los puertos en los que Apache escucha. No es el archivo del sitio virtual por defecto.

**Referencia:** 2.2. Ficheiros de configuración de Apache — Directorio de configuración · PDF original UD2, pág. 6

---

### DES-R19-U2-147 · short
En un LogFormat de Apache, ¿qué especificador registra el código de estado HTTP final enviado al cliente?

**Solución:** %>s. Este especificador registra el estado final de la respuesta, por ejemplo 200, 401 o 404. Se diferencia de %r, que contiene la línea de petición HTTP.

**Referencia:** 2.12. Xestión de rexistros (logs) — Campos do formato combined · PDF original UD2, pág. 30

---

### DES-R19-U2-148 · short
Completa la directiva de Prefork que establece el mínimo de procesos libres que se intenta mantener: ______ 5.

**Solución:** MinSpareServers. Establece el mínimo de procesos libres que Apache intenta mantener disponibles para nuevas peticiones; no determina el número de procesos iniciales ni la capacidad máxima.

**Referencia:** 2.13. Módulo de monitorización: mod_status — Configuración dos workers · PDF original UD2, pág. 32

---

### DES-R19-U2-149 · code
En /var/www/html/ciclos existe index.html. Con los permisos adecuados, ¿mostrará Apache un 403 por tener desactivado Indexes al acceder a /ciclos/?

```text
<Directory /var/www/html/ciclos>
    Options -Indexes
    DirectoryIndex index.html
    Require all granted
</Directory>
```

**Solución:** No por el mero hecho de desactivar Indexes. Apache encuentra index.html y puede entregarlo porque no necesita generar un listado automático.

Options -Indexes solo impide ese listado; DirectoryIndex indica el fichero de inicio. Si se eliminase el índice y no existiese otro, el listado no estaría disponible y se podría obtener un 403.

**Referencia:** 2.5. Directivas de bloque — Directory · PDF original UD2, págs. 8–10

---

### DES-R19-U2-150 · code
El directorio no tiene fichero de índice y el módulo encargado del listado está disponible. ¿Qué se obtiene al acceder a él con esta configuración? Supón que los permisos del sistema de archivos son suficientes.

```text
<Directory /var/www/html/ciclos>
    Options +Indexes
    Require all granted
</Directory>
```

**Solución:** Se puede generar y mostrar el listado automático de archivos porque Indexes está habilitado y la regla de autorización permite el acceso. Si se sustituyera +Indexes por -Indexes, no se generaría el listado. La disponibilidad del listado y la autorización son condiciones distintas.

**Referencia:** 2.5. Directivas de bloque — Directory · PDF original UD2, pág. 10

---

### DES-R19-U2-151 · code
Se habilita Indexes, pero se deniega el acceso al directorio. Si no intervienen reglas adicionales, ¿puede un cliente listar el contenido o descargar directamente un archivo?

```text
<Directory /var/www/html/ciclos>
    Options +Indexes
    Require all denied
</Directory>
```

**Solución:** No. Require all denied deniega el acceso a los recursos seleccionados. Aunque Indexes esté habilitado, la autorización impide obtener tanto el listado como los archivos individuales. Options regula una funcionalidad del directorio, no concede permisos de acceso.

**Referencia:** 2.5. Directivas de bloque — Directory · PDF original UD2, pág. 10

---

### DES-R19-U2-152 · code
Se quiere impedir la descarga de copias .bak y .old, pero no bloquear un archivo manual.old.pdf. ¿Cumple el patrón ese objetivo?

```text
<FilesMatch "\.(bak|old)$">
    Require all denied
</FilesMatch>
```

**Solución:** Sí, porque el símbolo $ exige que .bak o .old estén al final del nombre. manual.old.pdf acaba en .pdf y no coincide. manual.old sí coincide y queda denegado por la regla. El criterio es el nombre del archivo dentro del ámbito configurado.

**Referencia:** 2.5. Directivas de bloque — FilesMatch · PDF original UD2, pág. 11

---

### DES-R19-U2-153 · develop
Web1 y web2 apuntan al mismo directorio compartido. Con el módulo de listado disponible, sin índices ni otras reglas aplicables, y con permisos suficientes, ¿qué ve el cliente en cada sitio?

```text
<VirtualHost *:80>
    ServerName web1.test
    Alias /compartido/ /var/www/compartido/
    <Directory /var/www/compartido>
        Options +Indexes
        Require all granted
    </Directory>
</VirtualHost>
<VirtualHost *:80>
    ServerName web2.test
    Alias /compartido/ /var/www/compartido/
    <Directory /var/www/compartido>
        Options -Indexes
        Require all granted
    </Directory>
</VirtualHost>
```

**Solución:** En web1 puede generarse un listado si el módulo correspondiente está disponible; en web2 no se genera y, al no existir fichero de índice, la petición al directorio puede recibir 403. Los dos bloques son específicos de sus VirtualHosts aunque apunten al mismo directorio físico. Los archivos individuales siguen siendo accesibles si se cumplen los permisos.

**Referencia:** 2.7. Exemplo de contexto da directiva · PDF original UD2, págs. 13–17

---

### DES-R19-U2-154 · match
Relaciona cada proveedor de autenticación HTTP Basic con los módulos principales que aparecen en los apuntes.

Relaciones correctas:
- Fichero local → mod_auth_basic y mod_authn_file
- LDAP → mod_auth_basic y mod_authnz_ldap

**Solución:** Ambos utilizan el mismo mecanismo HTTP Basic mediante mod_auth_basic. El proveedor cambia: mod_authn_file permite verificar en un fichero y mod_authnz_ldap integra el acceso a LDAP. El navegador sigue enviando las credenciales mediante Authorization.

**Referencia:** 2.11. Autenticación e control de acceso — HTTP Basic · PDF original UD2, pág. 25

---

### DES-R19-U2-155 · single
Un administrador cambia Require valid-user por Require user ana pero conserva AuthBasicProvider file. ¿Qué cambia?

A. Todos los usuarios válidos conservan acceso, pero cambia el nombre de la zona.
B. La autorización pasa a exigir la identidad ana; la verificación de las credenciales sigue utilizando el fichero.
C. Apache deja de comprobar contraseñas porque conoce el nombre de Ana.
D. El servidor deja de usar HTTP Basic y pasa automáticamente a LDAP.

Respuesta correcta: B

**Solución:** Require establece quién satisface el acceso y AuthBasicProvider selecciona la fuente de autenticación. Cambiar la condición de autorización no cambia el proveedor de credenciales.

**Referencia:** 2.11. Autenticación e control de acceso — Directivas de autorización: Require · PDF original UD2, pág. 27

---

### DES-R19-U2-156 · code
El registro siguiente está en formato combined. ¿Qué significan los dos guiones después de la IP y qué indica 404?

```text
192.168.1.30 - - [28/Nov/2026:13:00:00 +0100] "GET /noexiste.html HTTP/1.1" 404 560 "-" "Mozilla/5.0"
```

**Solución:** El primer guion corresponde a %l: no consta identidad obtenida mediante identd. El segundo corresponde a %u: no consta usuario autenticado en el registro.

El código 404 indica que el recurso solicitado no se encontró. Los guiones no significan necesariamente que haya existido un intento de autenticación.

**Referencia:** 2.12. Xestión de rexistros (logs) — Campos do formato combined · PDF original UD2, pág. 30

---

### DES-R19-U2-157 · code
Apache usa Prefork y muestra dos procesos libres. ¿Qué directiva del ejemplo indica que se intentará aumentar esa reserva? ¿Qué diferencia hay con el máximo de procesos libres?

```text
MinSpareServers 5
MaxSpareServers 10
```

**Solución:** MinSpareServers 5 indica que Apache intenta mantener al menos cinco procesos libres; con dos libres la reserva está por debajo de ese objetivo. MaxSpareServers 10 establece el máximo de procesos libres que se intenta mantener, no la capacidad total simultánea. La creación de procesos también está limitada por otros parámetros y recursos.

**Referencia:** 2.13. Módulo de monitorización: mod_status — Configuración dos workers · PDF original UD2, pág. 32

---

### DES-R19-U2-158 · code
En este bloque, ¿recibe una respuesta JSON el mismo tiempo de validez que una imagen PNG? Supón que no existen otras reglas de expiración.

```text
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType image/png "access plus 1 month"
    ExpiresByType application/json "access plus 1 day"
</IfModule>
```

**Solución:** No. El PNG recibe una vigencia de un mes desde el acceso y la respuesta JSON de un día, si el módulo está cargado y la política se aplica. ExpiresByType distingue tipos MIME; no aplica automáticamente el mismo plazo a todos los recursos.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Caché HTTP · PDF original UD2, pág. 38

---

### DES-R19-U2-159 · code
El cuerpo de una petición mide 1200000 bytes y el de otra mide 800000 bytes. ¿Cuál supera el límite de la configuración? ¿Significa que la otra se aceptará necesariamente?

```text
LimitRequestBody 1048576
```

**Solución:** 1200000 bytes supera el límite de 1048576 bytes; 800000 no lo supera. La segunda solicitud satisface esta restricción de tamaño, pero puede incumplir otras condiciones de acceso o validación. El límite se aplica al cuerpo total de la petición.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — LimitRequestBody · PDF original UD2, pág. 38

---

### DES-R19-U2-160 · code
La base de búsqueda es una unidad organizativa y los usuarios están en entradas hijas. Si se sustituye sub por base, ¿se buscarán todavía esos usuarios?

```text
AuthLDAPURL "ldap://127.0.0.1:389/ou=usuarios,dc=empresa,dc=test?uid?base?(objectClass=inetOrgPerson)"
```

**Solución:** No. base restringe la búsqueda a la propia entrada ou=usuarios,dc=empresa,dc=test. Las entradas hijas ya no se incluyen. sub permite consultar la base y todos sus descendientes; one permite consultar el nivel inmediatamente inferior.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Ámbito da busca e filtro · PDF original UD2, pág. 40

---
