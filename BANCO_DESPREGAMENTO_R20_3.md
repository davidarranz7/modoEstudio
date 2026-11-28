# ESTUDIO 20.3 — Banco revisado de Despregamento

Preguntas basadas en los dos PDF originales; los casos son ejemplos didácticos, no preguntas oficiales.

## UD1

### DES-R19-U1-001 · short

¿Qué responsabilidades tienen el cliente y el servidor en una arquitectura web cliente-servidor?

**Solución razonada**

Cliente: inicia la comunicación enviando una petición HTTP o HTTPS.

Servidor: recibe la petición, la procesa y devuelve una respuesta.

Ejemplo: el navegador pide un documento HTML y el servidor lo entrega. Los dos componentes tienen responsabilidades distintas.

**Referencia:** 1. Arquitecturas web — Cliente-servidor · PDF original UD1, pág. 1

---

### DES-R19-U1-002 · single

Al abrir una página web, ¿qué secuencia representa correctamente el modelo cliente-servidor?

A. El cliente solicita un recurso; el servidor procesa la petición y responde al cliente.
B. El servidor envía una respuesta HTTP antes de recibir la petición correspondiente.
C. El servidor solicita un recurso al navegador, que genera la respuesta HTTP.
D. El cliente escribe directamente en la base de datos y el servidor se limita a mostrar la interfaz.

Respuesta correcta: A

**Solución razonada**

La comunicación comienza con la petición del cliente. El servidor la procesa y devuelve una respuesta. La separación de responsabilidades no exige que el cliente tenga acceso directo a la base de datos.

**Referencia:** 1. Arquitecturas web — Cliente-servidor · PDF original UD1, pág. 1

---

### DES-R19-U1-003 · match

Relaciona cada capa de una aplicación web con su responsabilidad principal.

Relaciones correctas:
- Presentación → Interfaz con la que interactúa el usuario
- Lógica de negocio → Validaciones, reglas y procesamiento
- Datos → Almacenamiento y recuperación de información

**Solución razonada**

Presentación: muestra la interfaz e interactúa con el usuario.

Lógica de negocio: procesa los datos, valida y aplica las reglas de la aplicación.

Datos: almacena y recupera la información.

Ejemplo: Angular para la interfaz, PHP para la lógica y una base de datos relacional para persistencia.

**Referencia:** 1. Arquitecturas web — Arquitectura en tres capas · PDF original UD1, pág. 1

---

### DES-R19-U1-004 · develop

Una tienda web tiene una interfaz Angular, un servicio Java que valida los pedidos y una base de datos relacional. Identifica las tres capas y explica qué responsabilidad cumple cada una.

**Solución razonada**

Presentación: Angular recibe las acciones del usuario y muestra los resultados.

Lógica de negocio: Java valida los pedidos y aplica las reglas de la tienda.

Datos: la base de datos almacena y recupera la información.

Idea clave: las capas separan responsabilidades; no obligan a desplegar cada una en una máquina diferente.

**Referencia:** 1. Arquitecturas web — Arquitectura en tres capas · PDF original UD1, pág. 1

---

### DES-R19-U1-005 · single

¿En qué capa debe situarse principalmente la regla que impide aceptar un pedido si no hay existencias?

A. Presentación, por ser la capa que contiene el formulario.
B. Datos, por ser la capa que muestra el resultado al cliente.
C. Lógica de negocio.
D. Presentación, porque toda validación debe ejecutarse en JavaScript.

Respuesta correcta: C

**Solución razonada**

Comprobar el stock antes de aceptar el pedido es una regla de negocio.

La capa de datos proporciona la información de existencias y la presentación muestra el resultado, pero la decisión pertenece a la lógica de la aplicación.

**Referencia:** 1. Arquitecturas web — Arquitectura en tres capas · PDF original UD1, pág. 1

---

### DES-R19-U1-006 · short

Describe cómo se genera y entrega una página en una aplicación web dinámica convencional.

**Solución razonada**

1. El navegador envía una petición al servidor.

2. El servidor ejecuta la lógica y consulta los datos que necesita.

3. Genera el HTML de la respuesta y lo envía al navegador, que lo representa.

Ejemplos: aplicaciones PHP y gestores de contenido como WordPress.

**Referencia:** 1. Arquitecturas web — Aplicacións web dinámicas convencionais · PDF original UD1, pág. 2

---

### DES-R19-U1-007 · single

Una aplicación PHP genera un documento HTML diferente cada vez que el usuario solicita un producto. ¿Qué caracteriza este modelo?

A. El servidor entrega siempre el mismo documento estático sin ejecutar lógica.
B. Un Service Worker sustituye necesariamente a la lógica del servidor.
C. El navegador recibe únicamente datos y siempre genera todo el HTML con JavaScript.
D. El servidor procesa la petición y genera el HTML que recibe el navegador.

Respuesta correcta: D

**Solución razonada**

En el modelo dinámico convencional el servidor genera la respuesta HTML a partir de la petición, la lógica y los datos. No se exige una SPA ni un Service Worker.

**Referencia:** 1. Arquitecturas web — Aplicacións web dinámicas convencionais · PDF original UD1, pág. 2

---

### DES-R19-U1-008 · short

¿Qué es una SPA y cómo puede cambiar de vista sin recargar completamente el documento?

**Solución razonada**

Una SPA carga inicialmente un documento HTML y los recursos de la aplicación.

Navegación: JavaScript modifica el DOM para actualizar la interfaz sin recargar por completo el documento.

Datos: puede obtenerlos del backend mediante peticiones asíncronas a una API.

**Referencia:** 1. Arquitecturas web — SPA — Single Page Application · PDF original UD1, pág. 2

---

### DES-R19-U1-009 · multi

¿Qué características describen una aplicación web SPA (Single Page Application)? Selecciona todas las correctas.

A. JavaScript puede modificar el DOM tras la carga inicial.
B. Puede separar frontend y backend.
C. Puede obtener datos de una API mediante peticiones asíncronas.
D. Elimina la necesidad de considerar la seguridad del frontend.
E. Necesita generar un documento HTML completo en el servidor en cada cambio de vista.

Respuesta correcta: A, B, C

**Solución razonada**

Características correctas
- JavaScript puede modificar el DOM después de la carga inicial.
- Puede separar frontend y backend.
- Puede consultar datos mediante peticiones asíncronas.

Por qué no las demás: una SPA no elimina los problemas de seguridad. Tampoco necesita generar un documento HTML completo en el servidor en cada navegación.

**Referencia:** 1. Arquitecturas web — SPA — Single Page Application · PDF original UD1, pág. 2

---

### DES-R19-U1-010 · develop

Compara una aplicación web dinámica convencional y una SPA indicando dónde se genera o actualiza la interfaz, cómo se obtienen los datos y una ventaja y un inconveniente de cada modelo.

**Solución razonada**

Web dinámica convencional
- Interfaz: el servidor genera el HTML de respuesta.
- Datos: la lógica del servidor consulta los datos necesarios.
- Ventaja: arquitectura relativamente sencilla y despliegue rápido.
- Inconveniente: dependencia del servidor para generar nuevas respuestas.

SPA
- Interfaz: JavaScript actualiza el DOM tras la carga inicial.
- Datos: suele solicitarlos al backend mediante una API.
- Ventaja: navegación fluida sin recargas completas.
- Inconveniente: mayor complejidad del frontend y posibles dificultades de SEO.

Diferencia clave: el lugar y la forma en que se actualiza la interfaz.

**Referencia:** 1. Arquitecturas web — SPA — Single Page Application · PDF original UD1, pág. 2

---

### DES-R19-U1-011 · single

Una aplicación entrega el HTML inicial ya generado en el servidor y después continúa la interacción con JavaScript. ¿Qué técnica utiliza?

A. Un proxy inverso que sustituye toda la lógica de presentación.
B. Una SPA exclusivamente renderizada en el cliente desde el inicio.
C. SSR (Server-Side Rendering).
D. Una caché del navegador, necesariamente.

Respuesta correcta: C

**Solución razonada**

El SSR genera el HTML inicial en el servidor.

Esto no impide que JavaScript continúe ejecutándose en el cliente después de cargar la página.

No se debe confundir el lugar del renderizado inicial con la ubicación de la lógica de negocio.

**Referencia:** 1. Arquitecturas web — SSR — Server-Side Rendering · PDF original UD1, pág. 3

---

### DES-R19-U1-012 · short

¿Qué ventajas y qué coste puede introducir el SSR en comparación con generar inicialmente la interfaz en el cliente?

**Solución razonada**

Ventajas: el navegador recibe HTML generado y esto puede favorecer la carga inicial y la indexación en buscadores.

Coste: aumenta la complejidad y parte del procesamiento recae en el servidor.

Matiz: SSR no garantiza por sí solo que todas las cargas sean más rápidas.

**Referencia:** 1. Arquitecturas web — SSR — Server-Side Rendering · PDF original UD1, pág. 3

---

### DES-R19-U1-013 · short

Define qué es una PWA y explica por qué sigue siendo una aplicación web aunque pueda instalarse.

**Solución razonada**

Una PWA es una aplicación web con capacidades propias de las aplicaciones instalables. Sigue siendo accesible mediante una URL.

Service Worker: puede ofrecer caché y funcionamiento offline parcial.

Web App Manifest: describe la presentación y la instalación.

No se convierte necesariamente en una aplicación nativa.

**Referencia:** 1. Arquitecturas web — PWA — Progressive Web App · PDF original UD1, pág. 3

---

### DES-R19-U1-014 · short

¿Qué es un Service Worker y qué papel desempeña entre la aplicación web y la red?

**Solución razonada**

Es un script JavaScript que se ejecuta de manera independiente del código principal de la página, en el entorno del navegador.

Puede interceptar peticiones y elegir cómo responder, por ejemplo recurriendo a recursos almacenados en caché o a la red.

No es el servidor que ejecuta la lógica de negocio.

**Referencia:** 1. Arquitecturas web — PWA — Service Worker · PDF original UD1, pág. 3

---

### DES-R19-U1-015 · multi

¿Cuáles de las siguientes funciones puede realizar un Service Worker en una aplicación web? Selecciona todas las correctas.

A. Definir el nombre y los iconos de instalación de la aplicación como función propia del script.
B. Ejecutar en el servidor todas las consultas de la base de datos.
C. Interceptar peticiones y aplicar una estrategia de caché.
D. Permitir que ciertos recursos sigan disponibles sin conexión.
E. Gestionar determinadas tareas de sincronización en segundo plano y notificaciones push.

Respuesta correcta: C, D, E

**Solución razonada**

Funciones del Service Worker
- Caché e interceptación de peticiones.
- Disponibilidad de determinados recursos sin conexión.
- Sincronización en segundo plano y notificaciones push, según el soporte disponible.

No corresponde al Service Worker definir los iconos o el nombre de instalación (Web App Manifest), ni ejecutar las consultas de la base de datos del servidor.

**Referencia:** 1. Arquitecturas web — PWA — Service Worker · PDF original UD1, pág. 3

---

### DES-R19-U1-016 · develop

Una PWA necesita seguir mostrando recursos cuando se pierde la conexión y realizar determinadas tareas pendientes al recuperarla. Explica qué funciones del Service Worker intervienen y qué límites tiene este funcionamiento.

**Solución razonada**

Sin conexión: el Service Worker intercepta las peticiones y, si la estrategia lo permite, devuelve recursos descargados previamente desde la caché.

Al recuperar la conexión: la sincronización en segundo plano puede gestionar determinadas tareas pendientes, si el navegador lo admite.

Límite: no garantiza que todos los recursos funcionen offline ni que el servidor procese peticiones sin red.

**Referencia:** 1. Arquitecturas web — PWA — Service Worker · PDF original UD1, pág. 3

---

### DES-R19-U1-017 · single

¿Qué componente describe el nombre, los iconos, el color y el modo de apertura de una PWA instalada?

A. Web App Manifest.
B. Service Worker.
C. API REST.
D. DOM de la página.

Respuesta correcta: A

**Solución razonada**

El manifiesto describe metadatos de instalación y presentación.

El Service Worker, en cambio, es un script que interviene en peticiones, caché y otras capacidades de la aplicación.

Son componentes complementarios.

**Referencia:** 1. Arquitecturas web — PWA — Web App Manifest · PDF original UD1, pág. 4

---

### DES-R19-U1-018 · short

Distingue las responsabilidades del Web App Manifest y del Service Worker.

**Solución razonada**

Web App Manifest: describe cómo se instala y se presenta la aplicación (nombre, iconos, color y modo de apertura).

Service Worker: ejecuta lógica independiente en el navegador; puede interceptar peticiones, utilizar caché y gestionar tareas offline.

Son complementarios. Un manifiesto por sí solo no proporciona caché ni sustituye al Service Worker.

**Referencia:** 1. Arquitecturas web — PWA — Web App Manifest · PDF original UD1, págs. 3-4

---

### DES-R19-U1-019 · short

En el esquema, ¿qué decide el componente situado entre la aplicación web y las dos posibles fuentes de recursos? Explica qué ocurre si un recurso está en caché y no hay conexión.

![Imagen del PDF](public/temario/r19-u1-sw.png)

**Solución razonada**

El Service Worker puede decidir, según su estrategia, si responde con la caché local o solicita el recurso a la red.

Si existe una copia válida y la estrategia admite utilizarla, puede entregar esa copia aunque no haya conexión.

Un recurso no almacenado no queda automáticamente disponible.

**Referencia:** 1. Arquitecturas web — PWA — Service Worker · PDF original UD1, pág. 4

---

### DES-R19-U1-020 · match

Relaciona cada técnica con su característica principal.

Relaciones correctas:
- SPA → Actualización de la interfaz sin recargar completamente el documento
- SSR → Generación del HTML inicial en el servidor
- PWA → Capacidades web próximas a las de una aplicación instalable

**Solución razonada**

SPA: describe principalmente cómo cambia la interfaz sin recargar todo el documento.

SSR: describe dónde se genera el HTML inicial (en el servidor).

PWA: describe capacidades próximas a las aplicaciones instalables, como disponibilidad offline parcial.

Una aplicación puede combinar estas técnicas; no son necesariamente excluyentes.

**Referencia:** 1. Arquitecturas web — Comparativa · PDF original UD1, pág. 4

---

### DES-R19-U1-021 · single

Una aplicación que utiliza SSR no puede continuar ejecutando JavaScript en el navegador.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución razonada**

El SSR genera el HTML inicial en el servidor, pero la aplicación puede continuar interactuando mediante JavaScript tras la carga. El renderizado inicial no impide la ejecución posterior en el cliente.

**Referencia:** 1. Arquitecturas web — Comparativa · PDF original UD1, pág. 4

---

### DES-R19-U1-022 · short

¿Qué caracteriza a una arquitectura de microservicios y por qué pueden utilizarse tecnologías distintas en sus servicios?

**Solución razonada**

La aplicación se divide en servicios independientes, cada uno centrado en una funcionalidad o dominio.

Cada servicio puede implementar su propia lógica y gestionar sus datos.

Pueden desarrollarse con tecnologías diferentes siempre que dispongan de interfaces que permitan comunicarse con los demás.

**Referencia:** 1. Arquitecturas web — Microservizos · PDF original UD1, pág. 5

---

### DES-R19-U1-023 · single

¿Qué división de una tienda electrónica se ajusta mejor a una arquitectura de microservicios organizados por dominio funcional?

A. Un servicio de usuarios, otro de almacén y otro de pedidos, cada uno con sus responsabilidades.
B. Una máquina virtual por cada usuario del comercio, sin separar funcionalidades.
C. Un servicio para todas las páginas HTML, otro para todos los archivos CSS y otro para todos los JavaScript, sin dividir la lógica de negocio.
D. Un único servicio que ejecuta todas las funciones y comparte una sola interfaz interna sin servicios independientes.

Respuesta correcta: A

**Solución razonada**

El ejemplo divide la aplicación por dominios funcionales: usuarios, almacén y pedidos.

Separar simplemente los tipos de archivos de presentación no equivale a dividir la lógica de la aplicación en microservicios.

**Referencia:** 1. Arquitecturas web — Microservizos · PDF original UD1, pág. 5

---

### DES-R19-U1-024 · single

¿Qué conjunto de operaciones corresponde a CRUD en un servicio que gestiona usuarios?

A. Crear, consultar, actualizar y eliminar usuarios.
B. Crear conexiones, reutilizarlas, cerrarlas y registrar errores.
C. Cifrar, redirigir, autenticar y descargar usuarios.
D. Compilar, ejecutar, reiniciar y desplegar el servidor.

Respuesta correcta: A

**Solución razonada**

CRUD representa las operaciones básicas de creación, lectura, actualización y eliminación de datos. Un microservicio puede implementar estas operaciones para las entidades de su propio dominio.

**Referencia:** 1. Arquitecturas web — Microservizos · PDF original UD1, pág. 5

---

### DES-R19-U1-025 · develop

Observa el esquema de una tienda electrónica. El servicio de pedidos necesita comprobar el stock y recuperar información del cliente. ¿Cómo puede obtener esos datos sin asumir la lógica interna de los otros servicios?

![Imagen del PDF](public/temario/r19-u1-micro.png)

**Solución razonada**

Consulta de stock: pedidos solicita la información al servicio de almacén.

Datos del cliente: pedidos consulta el servicio de usuarios.

Comunicación: los servicios pueden utilizar interfaces definidas, como una API REST sobre HTTP.

Cada servicio conserva su propia lógica y sus datos. Pedidos no necesita ejecutar internamente la lógica de almacén o usuarios.

**Referencia:** 1. Arquitecturas web — Comunicación entre microservizos · PDF original UD1, pág. 6

---

### DES-R19-U1-026 · single

Para comunicarse mediante una API REST sobre HTTP, todos los microservicios deben estar programados en el mismo lenguaje.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución razonada**

La comunicación se basa en una interfaz definida. Un servicio Java puede comunicarse con otro PHP o Python mediante HTTP si ambos respetan el contrato de la interfaz.

**Referencia:** 1. Arquitecturas web — Comunicación entre microservizos · PDF original UD1, pág. 6

---

### DES-R19-U1-027 · short

¿Qué es un hipervisor y qué recursos virtuales puede proporcionar a una máquina virtual?

**Solución razonada**

Es una capa de software que gestiona los recursos físicos del anfitrión y permite crear máquinas virtuales independientes.

Cada máquina puede disponer de CPU, memoria, almacenamiento y una interfaz de red virtuales, además de ejecutar su propio sistema operativo.

**Referencia:** 2. Virtualización, nube y contenedores — Virtualización · PDF original UD1, pág. 7

---

### DES-R19-U1-028 · single

Dos máquinas virtuales Ubuntu funcionan en un equipo físico. ¿Cuál es la función del hipervisor?

A. Atender exclusivamente las peticiones HTTP de las aplicaciones.
B. Compartir obligatoriamente un único kernel Ubuntu entre las dos máquinas.
C. Sustituir las bibliotecas de espacio de usuario de cada sistema invitado.
D. Gestionar los recursos físicos y proporcionar los entornos virtuales para ambos sistemas.

Respuesta correcta: D

**Solución razonada**

El hipervisor permite ejecutar sistemas operativos independientes sobre el mismo hardware y gestionar sus recursos virtuales. Cada máquina virtual mantiene su propio sistema operativo y kernel.

**Referencia:** 2. Virtualización, nube y contenedores — Virtualización · PDF original UD1, pág. 7

---

### DES-R19-U1-029 · short

Distingue el kernel del espacio de usuario y explica qué componente gestiona la memoria y las comunicaciones de red.

**Solución razonada**

Kernel: núcleo del sistema operativo; gestiona CPU, memoria, dispositivos, ficheros y comunicaciones de red.

Espacio de usuario: aplicaciones, herramientas y bibliotecas que se ejecutan sobre el kernel.

Las aplicaciones solicitan al kernel los servicios que necesitan; la memoria y la red las gestiona el kernel.

**Referencia:** 2. Virtualización, nube y contenedores — O kernel e o espazo de usuario · PDF original UD1, pág. 7

---

### DES-R19-U1-030 · single

Una aplicación necesita abrir un archivo y reservar memoria. ¿Qué componente del sistema operativo gestiona esos recursos?

A. El navegador como parte de la capa de presentación.
B. Las bibliotecas de usuario, sin intervención del kernel.
C. El gestor de contenidos web.
D. El kernel.

Respuesta correcta: D

**Solución razonada**

El kernel proporciona los servicios de acceso a archivos y gestión de memoria. Las aplicaciones del espacio de usuario pueden solicitar esos servicios a través de las interfaces del sistema operativo.

**Referencia:** 2. Virtualización, nube y contenedores — O kernel e o espazo de usuario · PDF original UD1, pág. 7

---

### DES-R19-U1-031 · develop

Compara una máquina virtual y un contenedor Linux respecto al sistema operativo, el kernel, el consumo de recursos y el tiempo de inicio.

**Solución razonada**

Máquina virtual
- Sistema operativo: completo e independiente.
- Kernel: propio de cada máquina virtual.
- Recursos: normalmente necesita más memoria y almacenamiento.
- Inicio: suele tardar más al arrancar el sistema completo.

Contenedor Linux
- Entorno: procesos y dependencias aislados en espacio de usuario.
- Kernel: compartido con el sistema anfitrión de los contenedores.
- Recursos: suele ser más ligero.
- Inicio: generalmente más rápido, al no arrancar un kernel propio.

Ambos proporcionan aislamiento, pero mediante mecanismos diferentes.

**Referencia:** 2. Virtualización, nube y contenedores — Máquinas virtuais e contedores · PDF original UD1, págs. 7-8

---

### DES-R19-U1-032 · single

¿Por qué un contenedor Linux suele iniciarse más rápidamente que una máquina virtual?

A. Porque incorpora un hipervisor independiente para cada proceso.
B. Porque sus procesos no necesitan memoria ni CPU.
C. Porque no necesita arrancar un sistema operativo completo con un kernel propio.
D. Porque siempre se ejecuta directamente en el navegador.

Respuesta correcta: C

**Solución razonada**

El contenedor usa el kernel del entorno anfitrión y arranca sus procesos y dependencias.

Una máquina virtual debe iniciar su propio sistema operativo.

Esta diferencia explica la ligereza habitual de los contenedores.

**Referencia:** 2. Virtualización, nube y contenedores — Máquinas virtuais e contedores · PDF original UD1, pág. 8

---

### DES-R19-U1-033 · single

Aunque un contenedor se cree a partir de una imagen Ubuntu, cada contenedor Linux arranca necesariamente un kernel Ubuntu independiente.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución razonada**

Falso. La imagen Ubuntu aporta programas, bibliotecas y configuración de espacio de usuario.

Los procesos del contenedor comparten el kernel del sistema que los ejecuta.

Matiz técnico: con Docker Desktop, ese kernel Linux puede estar dentro de una máquina virtual; no es un kernel distinto por cada contenedor.

**Referencia:** 2. Virtualización, nube y contenedores — Máquinas virtuais e contedores · PDF original UD1, pág. 8

---

### DES-R19-U1-034 · short

En Docker, ¿qué diferencia hay entre una imagen y un contenedor creado a partir de ella?

**Solución razonada**

Imagen: paquete reutilizable que contiene aplicaciones, bibliotecas, archivos y configuración necesarios para crear un contenedor.

Contenedor: instancia que utiliza esa imagen para ejecutar procesos en un entorno aislado.

Una misma imagen permite crear varios contenedores independientes.

**Referencia:** 2. Virtualización, nube y contenedores — Imaxes e contedores · PDF original UD1, pág. 8

---

### DES-R19-U1-035 · single

Un equipo crea tres contenedores a partir de ubuntu:24.04. ¿Qué conclusión es correcta?

A. Cada contenedor debe tener una imagen completamente diferente.
B. La imagen pasa a ser tres máquinas virtuales con tres kernels propios.
C. Una misma imagen puede servir como base para varios contenedores independientes.
D. Los tres contenedores son el mismo entorno de ejecución porque usan la misma etiqueta.

Respuesta correcta: C

**Solución razonada**

La imagen es una plantilla reutilizable, mientras que los contenedores son instancias distintas. Compartir una imagen de partida no convierte los contenedores en una única instancia.

**Referencia:** 2. Virtualización, nube y contenedores — Imaxes e contedores · PDF original UD1, pág. 8

---

### DES-R19-U1-036 · match

Relaciona EC2, S3 y RDS con el tipo de recurso que ofrece cada servicio de AWS.

Relaciones correctas:
- EC2 → Capacidad de cálculo
- S3 → Almacenamiento
- RDS → Bases de datos

**Solución razonada**

EC2: capacidad de cálculo.

S3: almacenamiento de objetos.

RDS: servicio de bases de datos relacionales gestionadas.

Los tres son recursos de computación en la nube accesibles a través de una red.

**Referencia:** 2. Virtualización, nube y contenedores — Computación na nube · PDF original UD1, pág. 8

---

### DES-R19-U1-037 · short

Una aplicación necesita ejecutar su servidor, almacenar archivos como objetos y utilizar una base de datos relacional gestionada. ¿Qué servicio de AWS elegirías para cada necesidad?

**Solución razonada**

EC2: ejecutar el servidor utilizando capacidad de cálculo.

S3: guardar archivos como objetos.

RDS: utilizar una base de datos relacional gestionada.

Son servicios diferentes que pueden combinarse en una infraestructura en la nube.

**Referencia:** 2. Virtualización, nube y contenedores — Computación na nube · PDF original UD1, pág. 8

---

### DES-R19-U1-038 · short

Define qué es un servidor web e indica qué tipos de recursos puede entregar al cliente.

**Solución razonada**

Es software que recibe peticiones HTTP o HTTPS y devuelve recursos o respuestas.

Puede servir HTML, CSS, JavaScript, imágenes y otros recursos estáticos, o proporcionar respuestas dinámicas generadas por otros componentes.

También puede actuar como intermediario entre el cliente y la aplicación.

**Referencia:** 3. Servidores web — Que é un servidor web? · PDF original UD1, pág. 9

---

### DES-R19-U1-039 · match

Relaciona Apache HTTP Server, Nginx e IIS con la característica que mejor distingue cada producto de los otros dos.

Relaciones correctas:
- Apache HTTP Server → Altamente configurable y ampliamente utilizado
- Nginx → Servidor web y proxy inverso para numerosas conexiones simultáneas
- Microsoft IIS → Integrado en el ecosistema Windows Server

**Solución razonada**

Apache HTTP Server: servidor web altamente configurable.

Nginx: servidor web y proxy inverso, especialmente utilizado con numerosas conexiones simultáneas.

Microsoft IIS: servidor web integrado en el ecosistema Windows Server.

**Referencia:** 3. Servidores web — Que é un servidor web? · PDF original UD1, pág. 9

---

### DES-R19-U1-040 · short

En una arquitectura Navegador → Apache/Nginx → PHP → Base de datos, ¿qué responsabilidad corresponde a cada uno de los tres componentes del servidor?

**Solución razonada**

Apache/Nginx: recibe las peticiones HTTP y entrega las respuestas.

PHP: ejecuta el código de la aplicación y genera contenido dinámico.

Base de datos: almacena y recupera la información.

PHP es un lenguaje y entorno de ejecución, no el servidor web que cumple el papel de Apache o Nginx en este esquema.

**Referencia:** 3. Servidores web — Servidor web e aplicación web · PDF original UD1, pág. 10

---

### DES-R19-U1-041 · single

En una arquitectura formada por Apache, PHP y una base de datos, PHP sustituye a Apache en su función de servidor web por el mero hecho de generar HTML.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución razonada**

Generar HTML mediante PHP no equivale a asumir el papel del servidor web en esa arquitectura.

Apache atiende HTTP y PHP ejecuta código de la aplicación.

Los productos pueden integrar funciones, pero sus responsabilidades conceptuales son distintas.

**Referencia:** 3. Servidores web — Servidor web e aplicación web · PDF original UD1, pág. 10

---

### DES-R19-U1-042 · single

¿Cuál es la diferencia principal entre un servidor web y uno de aplicaciones?

A. El servidor web no puede devolver respuestas dinámicas en ninguna arquitectura.
B. El servidor de aplicaciones se ocupa únicamente de almacenar datos.
C. El primero atiende principalmente HTTP y sirve recursos; el segundo ofrece un entorno para ejecutar la lógica y los servicios de la aplicación.
D. El primero solo funciona en Linux y el segundo solo en Windows.

Respuesta correcta: C

**Solución razonada**

La diferencia es la responsabilidad principal.

El servidor web atiende HTTP/HTTPS y puede delegar el procesamiento dinámico; el servidor de aplicaciones proporciona un entorno para la lógica y los servicios.

Algunos productos integran ambas funciones.

**Referencia:** 3. Servidores web — Servidor web e servidor de aplicacións · PDF original UD1, págs. 10–12

---

### DES-R19-U1-043 · develop

Explica cómo se reparten las responsabilidades en una arquitectura formada por navegador, servidor web, servidor de aplicaciones y base de datos. Indica si las funciones tienen que estar siempre en productos separados.

**Solución razonada**

Navegador: solicita recursos y presenta la respuesta.

Servidor web: recibe peticiones HTTP/HTTPS, sirve recursos estáticos o reenvía las peticiones que requieren procesamiento.

Servidor de aplicaciones: ejecuta la lógica y los servicios de la aplicación.

Base de datos: almacena y recupera la información que necesita la aplicación.

Estas responsabilidades pueden estar distribuidas en varios productos o integradas en uno, según la tecnología.

**Referencia:** 3. Servidores web — Servidor web e servidor de aplicacións · PDF original UD1, págs. 10–12

---

### DES-R19-U1-044 · multi

¿Qué capacidades puede proporcionar un servidor de aplicaciones? Selecciona todas las correctas.

A. Sustitución necesaria del navegador para presentar la interfaz al usuario.
B. Acceso a bases de datos y otros recursos.
C. Virtualización obligatoria de todo el hardware mediante un hipervisor.
D. Gestión de sesiones y mecanismos de seguridad y autenticación.
E. Ejecución de la lógica y gestión de componentes de la aplicación.

Respuesta correcta: B, D, E

**Solución razonada**

Un servidor de aplicaciones puede proporcionar
- Ejecución de lógica y gestión de componentes de aplicación.
- Gestión de sesiones, seguridad y autenticación.
- Acceso a bases de datos y otros recursos.

No tiene que sustituir al navegador ni virtualizar todo el hardware como un hipervisor.

**Referencia:** 4. Servidores de aplicacións · PDF original UD1, pág. 11

---

### DES-R19-U1-045 · match

Relaciona cada servidor de aplicaciones con su ámbito tecnológico o su fabricante.

Relaciones correctas:
- Apache Tomcat → Aplicaciones Java basadas en servlets
- WildFly → Ecosistema Jakarta EE
- WebLogic → Servidor empresarial de Oracle
- WebSphere → Plataforma empresarial de IBM

**Solución razonada**

Apache Tomcat: aplicaciones Java basadas en servlets.

WildFly y Payara: aplicaciones del ecosistema Jakarta EE.

WebLogic: servidor empresarial de Oracle.

WebSphere: plataforma empresarial de IBM.

**Referencia:** 4. Servidores de aplicacións · PDF original UD1, pág. 11

---

### DES-R19-U1-046 · single

¿Qué producto de la lista está orientado a ejecutar aplicaciones Java basadas en servlets?

A. Apache HTTP Server.
B. Microsoft IIS.
C. Nginx.
D. Apache Tomcat.

Respuesta correcta: D

**Solución razonada**

Tomcat proporciona un entorno para aplicaciones Java basadas en servlets.

Los otros tres se presentan en el apartado de servidores web y tienen como responsabilidad principal atender peticiones HTTP y servir recursos.

**Referencia:** 4. Servidores de aplicacións · PDF original UD1, pág. 11

---

### DES-R19-U1-047 · short

Cita dos servidores de aplicaciones que implementen tecnologías de la plataforma Jakarta EE.

**Solución razonada**

Dos ejemplos: WildFly y Payara.

Ambos están orientados a aplicaciones Jakarta EE. Tomcat se caracteriza por ejecutar aplicaciones Java basadas en servlets; no equivale a Apache HTTP Server.

**Referencia:** 4. Servidores de aplicacións · PDF original UD1, pág. 11

---

## UD2

### DES-R19-U2-001 · order

Ordena las operaciones del ciclo básico de atención de una petición HTTP en un servidor web.

Orden correcto:
1. Escuchar en el puerto TCP configurado
2. Recibir la petición del cliente
3. Buscar el recurso solicitado
4. Enviar el recurso o devolver un error 404 si no se encuentra

**Solución razonada**

1. Escuchar en el puerto TCP configurado.

2. Recibir la petición del cliente.

3. Localizar el recurso solicitado.

4. Enviar la respuesta por la conexión correspondiente.

Si el recurso no se encuentra, el ejemplo básico devuelve 404 Not Found.

**Referencia:** 1. Introdución aos servidores web — Funcionamento básico · PDF original UD2, pág. 1

---

### DES-R19-U2-002 · single

Un cliente se conecta a Apache por el puerto correcto y recibe una respuesta HTTP 404. ¿Qué indica ese código de estado?

A. El servidor no está escuchando en ese puerto.
B. El cliente no ha superado la autenticación.
C. El recurso existe pero se ha prohibido necesariamente el acceso.
D. El servidor no ha encontrado el recurso solicitado.

Respuesta correcta: D

**Solución razonada**

404 Not Found indica que el recurso solicitado no se ha encontrado. El servidor sí ha podido responder a la petición. No equivale a 401 Unauthorized ni a 403 Forbidden.

**Referencia:** 1. Introdución aos servidores web — Funcionamento básico · PDF original UD2, pág. 1

---

### DES-R19-U2-003 · multi

¿Qué afirmaciones sobre Apache HTTP Server, IIS y Nginx son correctas? Selecciona todas las que correspondan.

A. Apache es de código abierto y dispone de versiones para Windows y Linux.
B. Nginx es un servidor de aplicaciones Java basado en servlets.
C. IIS es software propietario de Microsoft integrado en Windows Server.
D. Nginx es de código abierto y resulta adecuado para numerosos accesos.
E. IIS es un módulo de Apache disponible solo en Linux.

Respuesta correcta: A, C, D

**Solución razonada**

Apache HTTP Server: código abierto, disponible para Windows y Linux.

IIS: software propietario de Microsoft integrado en Windows Server.

Nginx: código abierto y adecuado para numerosas conexiones simultáneas.

Nginx no es un contenedor Java de servlets (ese papel corresponde a Tomcat) e IIS no es un módulo de Apache.

**Referencia:** 1. Introdución aos servidores web — Software de servidor web · PDF original UD2, pág. 1

---

### DES-R19-U2-004 · short

¿Qué diferencia existe entre Cloudflare y un servidor web como Apache o Nginx instalado en nuestro servidor?

**Solución razonada**

Cloudflare: plataforma externa de servicios en la nube que puede complementar la infraestructura web con CDN, proxy inverso y protección frente a determinados ataques.

Apache y Nginx: software que podemos instalar en nuestro servidor para atender peticiones web.

Una plataforma intermediaria no sustituye necesariamente al servidor de origen.

**Referencia:** 1. Introdución aos servidores web — Cloudflare · PDF original UD2, pág. 2

---

### DES-R19-U2-005 · develop

Un sitio recibe visitantes de varios países y su servidor de origen sufre picos de tráfico. Explica cómo pueden ayudar las funciones de CDN, proxy inverso y seguridad de Cloudflare.

**Solución razonada**

CDN: distribuye copias de determinados recursos en ubicaciones próximas a los visitantes, reduciendo latencia y parte de la carga del origen.

Proxy inverso: recibe las peticiones por delante del servidor de origen y las reenvía cuando es necesario.

Seguridad: puede ayudar a mitigar ataques como DDoS.

Estas funciones se complementan; el servidor de origen sigue siendo necesario para las solicitudes que debe procesar.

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

**Solución razonada**

Preparación
- apt update: actualiza la información de los repositorios.
- apt install apache2 -y: instala Apache y acepta automáticamente las confirmaciones.

Gestión del servicio
- systemctl start: inicia Apache en ese momento.
- systemctl enable: configura su inicio automático.
- systemctl status: consulta el estado (active (running) indica que está en ejecución).

Diferencia clave: enable no implica necesariamente que el servicio se inicie inmediatamente.

**Referencia:** 2. Servidor web Apache — Instalación de Apache · PDF original UD2, pág. 3

---

### DES-R19-U2-007 · short

Una máquina virtual Ubuntu utiliza systemd, pero un contenedor Ubuntu ejecuta una consola sin systemd como proceso de inicio. ¿Por qué se utiliza systemctl en la primera y service apache2 start en el segundo?

**Solución razonada**

Máquina virtual: dispone de systemd como sistema de inicio; systemctl gestiona sus servicios.

Contenedor: en el entorno indicado no se está ejecutando systemd como proceso de inicio; se utiliza service para gestionar Apache.

La diferencia depende del entorno, no de que Apache sea un servidor distinto.

**Referencia:** 2. Servidor web Apache — Instalación de Apache · PDF original UD2, págs. 3-4

---

### DES-R19-U2-008 · match

Relaciona las operaciones de gestión de Apache con su efecto.

Relaciones correctas:
- start → Inicia el servicio
- stop → Detiene el servicio
- restart → Detiene e inicia de nuevo el servicio
- reload → Vuelve a cargar la configuración sin detener completamente el servicio
- status → Consulta el estado del servicio

**Solución razonada**

start: inicia Apache.

stop: detiene Apache.

restart: detiene y vuelve a iniciar el servicio.

reload: recarga la configuración sin detener completamente el servicio.

status: consulta el estado sin aplicar cambios.

**Referencia:** 2.1. Iniciar, parar e reiniciar Apache · PDF original UD2, pág. 4

---

### DES-R19-U2-009 · short

Has modificado un fichero de Apache y el servicio está funcionando. ¿Qué diferencia hay entre recargarlo y reiniciarlo?

**Solución razonada**

reload: recarga la configuración sin detener completamente Apache.

restart: detiene y vuelve a iniciar el servicio.

Ambos pueden aplicar cambios. Antes conviene validar la sintaxis para evitar introducir una configuración incorrecta.

**Referencia:** 2.1. Iniciar, parar e reiniciar Apache · PDF original UD2, pág. 4

---

### DES-R19-U2-010 · code

¿Qué comprueba el siguiente comando? Explica qué significa Syntax OK y si confirma por sí solo que una página es accesible.

```text
apache2ctl configtest
```

**Solución razonada**

Comprueba la sintaxis de los archivos de configuración de Apache; apache2ctl -t realiza la misma comprobación. Syntax OK significa que no se han encontrado errores sintácticos en la configuración.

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

**Solución razonada**

La opción -S muestra información de los VirtualHosts. -M muestra módulos cargados; -t comprueba la sintaxis y status informa del estado del servicio.

**Referencia:** 2.1. Iniciar, parar e reiniciar Apache — Comprobar a configuración · PDF original UD2, pág. 5

---

### DES-R19-U2-012 · order

Ordena las acciones para aplicar de forma prudente un cambio en la configuración de Apache que está en ejecución.

Orden correcto:
1. Editar y guardar el fichero de configuración
2. Comprobar la sintaxis con apache2ctl configtest
3. Si la comprobación es correcta, recargar el servicio Apache
4. Comprobar el funcionamiento del sitio afectado

**Solución razonada**

Primero se guarda el cambio, después se valida la sintaxis y solo si es correcta se aplica la configuración.

Verificar el sitio permite distinguir una configuración sintácticamente válida de un funcionamiento correcto.

**Referencia:** 2.1. Iniciar, parar e reiniciar Apache — Comprobar a configuración · PDF original UD2, pág. 5

---

### DES-R19-U2-013 · multi

Selecciona las reglas correctas de escritura de directivas en los archivos de configuración de Apache.

A. Los nombres de las directivas no distinguen mayúsculas y minúsculas.
B. Se pueden añadir comentarios con # al final de cualquier directiva.
C. Una barra invertida al final de la línea puede continuar una directiva en la siguiente.
D. Los argumentos que contienen espacios se escriben entre comillas.
E. Todos los argumentos de las directivas son siempre insensibles a mayúsculas y minúsculas.

Respuesta correcta: A, C, D

**Solución razonada**

Reglas correctas
- Los nombres de las directivas no distinguen mayúsculas de minúsculas, pero algunos argumentos sí.
- Una barra invertida al final de la línea, sin espacios posteriores, permite continuar la directiva.
- Las comillas agrupan argumentos que contienen espacios.

Los comentarios deben ocupar una línea independiente; no se añaden al final de una directiva.

**Referencia:** 2.2. Ficheiros de configuración de Apache — Regras de sintaxe · PDF original UD2, pág. 5

---

### DES-R19-U2-014 · code

Se quiere configurar una ruta física que contiene espacios y añadir un comentario. Localiza los dos problemas de escritura del ejemplo.

```text
DocumentRoot /var/www/mi sitio # contenido principal
```

**Solución razonada**

Problema 1: /var/www/mi sitio contiene un espacio. Se debe escribir entre comillas para que sea un solo argumento.

Problema 2: el comentario no debe estar al final de la directiva; necesita su propia línea.

Configuración corregida:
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

**Solución razonada**

apache2.conf: archivo principal e inclusiones de configuración.

ports.conf: directivas de escucha.

sites-available: configuraciones de sitios disponibles.

mods-available: configuraciones de módulos disponibles.

conf-available: configuraciones adicionales disponibles.

Que un archivo esté disponible no significa que esté habilitado.

**Referencia:** 2.2. Ficheiros de configuración de Apache — Directorio de configuración · PDF original UD2, pág. 6

---

### DES-R19-U2-016 · short

Explica la diferencia entre los directorios available y enabled de Apache en Ubuntu.

**Solución razonada**

available: contiene configuraciones que se pueden habilitar.

enabled: contiene enlaces simbólicos hacia las configuraciones de available que están habilitadas.

Se usa en sites, mods y conf. Crear un fichero en available no implica que Apache lo cargue automáticamente.

**Referencia:** 2.2. Ficheiros de configuración de Apache — Directorio de configuración · PDF original UD2, pág. 6

---

### DES-R19-U2-017 · code

Se ha creado este archivo de sitio, pero no existe el enlace correspondiente en sites-enabled. ¿Está habilitado el sitio por el mero hecho de existir el fichero?

```text
/etc/apache2/sites-available/web1.conf
```

**Solución razonada**

No. En la organización de Ubuntu que describen los apuntes, sites-available contiene configuraciones disponibles y sites-enabled contiene los enlaces de las habilitadas.

Se puede habilitar mediante a2ensite web1.conf y, tras validar la configuración, aplicarla al servicio. Se presupone la configuración estándar de inclusiones.

**Referencia:** 2.2. Ficheiros de configuración de Apache — Directorio de configuración · PDF original UD2, pág. 6

---

### DES-R19-U2-018 · single

En una instalación estándar de Apache en Ubuntu, ¿qué fichero contiene la configuración del sitio virtual HTTP predeterminado?

A. /var/www/html/index.html
B. /etc/apache2/sites-available/000-default.conf
C. /etc/apache2/ports.conf
D. /etc/apache2/mods-enabled/mpm_prefork.conf

Respuesta correcta: B

**Solución razonada**

000-default.conf contiene la configuración del sitio virtual por defecto. /var/www/html es su directorio raíz habitual, no el fichero de configuración. ports.conf controla escuchas y mpm_prefork.conf configura el módulo de procesamiento.

**Referencia:** 2.2. Ficheiros de configuración de Apache — Directorio de configuración · PDF original UD2, pág. 6

---

### DES-R19-U2-019 · match

Relaciona cada comando con el elemento de configuración que habilita o deshabilita.

Relaciones correctas:
- a2ensite / a2dissite → Sitios virtuales
- a2enmod / a2dismod → Módulos
- a2enconf / a2disconf → Configuraciones adicionales

**Solución razonada**

Sitios: a2ensite / a2dissite.

Módulos: a2enmod / a2dismod.

Configuraciones adicionales: a2enconf / a2disconf.

Gestionan los enlaces de los directorios enabled. No equivalen a start, stop o reload, que gestionan el servicio Apache.

**Referencia:** 2.2. Ficheiros de configuración de Apache — envvars e habilitación · PDF original UD2, pág. 7

---

### DES-R19-U2-020 · short

¿Qué tipo de información contiene envvars y cómo se diferencia de ports.conf?

**Solución razonada**

envvars: contiene variables de entorno usadas por los scripts de Apache, como el usuario, grupo y directorio de registros.

ports.conf: contiene directivas Listen que determinan las escuchas del servidor.

El primero establece parámetros del entorno; el segundo, dónde escucha Apache.

**Referencia:** 2.2. Ficheiros de configuración de Apache — envvars e habilitación · PDF original UD2, pág. 7

---

### DES-R19-U2-021 · short

¿Qué es un VirtualHost y cómo puede Apache alojar varios dominios en una sola dirección IP?

**Solución razonada**

Un VirtualHost permite configurar varios sitios web dentro de una misma instancia de Apache, cada uno con su propia configuración y directorio raíz.

En sitios virtuales basados en nombre, Apache utiliza el nombre solicitado por el cliente para seleccionar el sitio entre los que corresponden a la IP y puerto.

**Referencia:** 2.3. Sitios virtuais · PDF original UD2, pág. 7

---

### DES-R19-U2-022 · single

www.tenda.com y www.blog.com resuelven a la misma IP y se sirven desde directorios distintos. ¿Qué mecanismo permite a Apache distinguir los dos sitios?

A. Un fichero de certificados que selecciona por sí solo el DocumentRoot.
B. Un único Alias que convierte automáticamente cada dominio en un directorio.
C. Dos valores distintos de DirectoryIndex en un único sitio sin distinguir nombres.
D. Sitios virtuales basados en el nombre solicitado.

Respuesta correcta: D

**Solución razonada**

Los VirtualHosts pueden compartir IP y puerto y tener diferentes ServerName y DocumentRoot.

DirectoryIndex elige un archivo de inicio, Alias asocia una ruta URL y un certificado no sustituye la configuración del sitio virtual.

**Referencia:** 2.3. Sitios virtuais · PDF original UD2, pág. 7

---

### DES-R19-U2-023 · develop

Analiza las directivas. ¿En qué puertos escucha Apache y qué responsabilidad tiene ServerName? ¿Se crea automáticamente un registro DNS?

```text
ServerName servidorweb.daw.lan
Listen 80
Listen 8080
```

**Solución razonada**

Listen 80 y Listen 8080: configuran escuchas en ambos puertos, en todas las interfaces si se pueden abrir.

ServerName: indica el nombre con el que se identifica el servidor.

No crea registros DNS. Ese nombre debe resolverse mediante DNS u otro mecanismo; tampoco abre por sí solo los puertos del firewall.

**Referencia:** 2.4. Directivas de configuración básicas — Identificación e escoita · PDF original UD2, pág. 8

---

### DES-R19-U2-024 · single

Apache tiene únicamente Listen 8080, sin dirección IP explícita. ¿Qué describe esa directiva?

A. Redirige las peticiones del puerto 80 al 8080.
B. Crea un sitio virtual de nombre 8080.
C. Escucha en el puerto 8080 en todas las interfaces disponibles.
D. Permite automáticamente el tráfico 8080 en el firewall.

Respuesta correcta: C

**Solución razonada**

Listen indica en qué dirección y puerto Apache acepta conexiones. Si solo se especifica el puerto, se aplica a todas las interfaces. No configura dominios, redirecciones ni reglas del firewall.

**Referencia:** 2.4. Directivas de configuración básicas — Identificación e escoita · PDF original UD2, pág. 8

---

### DES-R19-U2-025 · develop

Con esta configuración, ¿qué ruta física corresponde a /exemplo.html y desde dónde se resuelve el Include relativo?

```text
ServerRoot "/etc/apache2"
Include ports.conf
DocumentRoot "/var/www/html"
```

**Solución razonada**

DocumentRoot: /var/www/html. Por tanto, /exemplo.html se asocia a /var/www/html/exemplo.html si no existen reglas especiales.

ServerRoot: /etc/apache2. Include ports.conf incorpora /etc/apache2/ports.conf porque la ruta relativa se resuelve desde ServerRoot.

No deben confundirse la raíz de configuración y la raíz del contenido web.

**Referencia:** 2.4. Directivas de configuración básicas — Localización dos ficheiros · PDF original UD2, pág. 8

---

### DES-R19-U2-026 · short

Diferencia ServerRoot y DocumentRoot en Apache. Indica un ejemplo de ruta para cada una en Ubuntu.

**Solución razonada**

ServerRoot: directorio base de configuración del servidor, por ejemplo /etc/apache2.

DocumentRoot: directorio físico desde el que se sirven los documentos web, por ejemplo /var/www/html.

Cambiar DocumentRoot cambia la raíz del contenido, no la base de configuración de Apache.

**Referencia:** 2.4. Directivas de configuración básicas — Localización dos ficheiros · PDF original UD2, pág. 8

---

### DES-R19-U2-027 · code

En un directorio existen inicio.php e index.html, pero no portada.html. ¿Qué archivo entrega Apache cuando se solicita la URL del directorio sin indicar un archivo?

```text
DirectoryIndex portada.html inicio.php index.html
```

**Solución razonada**

Entrega inicio.php, siempre que sea accesible y no intervenga otra regla.

Apache busca los nombres en el orden indicado: portada.html no existe, inicio.php sí y por ello no necesita probar index.html.

El orden de DirectoryIndex, no el alfabético, determina la prioridad.

**Referencia:** 2.4. Directivas de configuración básicas — DirectoryIndex · PDF original UD2, pág. 8

---

### DES-R19-U2-028 · code

En el directorio existen index.html e index.php. ¿Qué recurso se selecciona al solicitar /? ¿Qué cambiaría si se intercambiase el orden de los dos nombres?

```text
DirectoryIndex index.php index.html
```

**Solución razonada**

Se selecciona index.php, suponiendo que ambos archivos son accesibles.

Si se configura DirectoryIndex index.html index.php, se seleccionará index.html.

DirectoryIndex determina el orden en que Apache prueba los recursos de inicio; no controla el acceso directo a los demás archivos.

**Referencia:** 2.4. Directivas de configuración básicas — DirectoryIndex · PDF original UD2, pág. 8

---

### DES-R19-U2-029 · code

¿Qué diferencia existe entre las dos directivas del ejemplo? ¿Qué recibe el cliente al pedir un recurso que no existe?

```text
ErrorLog "/var/log/apache2/error.log"
ErrorDocument 404 /erros/error404.html
```

**Solución razonada**

ErrorLog: establece el archivo donde Apache escribe los errores.

ErrorDocument 404: define el contenido personalizado que se entrega al producirse un 404.

Resultado: el cliente recibe /erros/error404.html si está disponible, conservándose el estado 404 al tratarse de una ruta local. La directiva no convierte en existente el recurso que faltaba.

**Referencia:** 2.4. Directivas de configuración básicas — Rexistro e tratamento de erros · PDF original UD2, pág. 9

---

### DES-R19-U2-030 · single

Se quiere mostrar un mensaje personalizado cuando se deniega el acceso a un recurso, sin cambiar quién tiene permiso para acceder. ¿Qué directiva corresponde?

A. ErrorLog "Acceso non permitido"
B. Require all granted
C. Redirect /privado /erros/403
D. ErrorDocument 403 "Acceso non permitido"

Respuesta correcta: D

**Solución razonada**

ErrorDocument personaliza el contenido asociado a un estado de error.

Require cambia la autorización; ErrorLog determina el archivo de registro; Redirect envía al navegador hacia otra URL.

Personalizar un 403 no concede acceso.

**Referencia:** 2.4. Directivas de configuración básicas — Rexistro e tratamento de erros · PDF original UD2, pág. 9

---

### DES-R19-U2-031 · code

Suponiendo que los permisos permiten el acceso, ¿qué archivo físico se solicita al abrir /ciclos/daw/guia.pdf? ¿El navegador necesita cambiar de URL?

```text
DocumentRoot /var/www/html
Alias /ciclos/daw /home/usuario/daw
```

**Solución razonada**

La petición se asocia a /home/usuario/daw/guia.pdf.

Alias cambia la correspondencia entre la URL y el sistema de archivos, permitiendo servir contenido fuera de DocumentRoot.

No necesita redirigir al navegador a una nueva URL.

**Referencia:** 2.4. Directivas de configuración básicas — Alias e Redirect · PDF original UD2, pág. 9

---

### DES-R19-U2-032 · code

¿Qué sucede cuando un cliente solicita /antigo con esta configuración? Distingue el efecto de Redirect del de Alias.

```text
Redirect /antigo https://servidor/novo
```

**Solución razonada**

Redirect: Apache envía una respuesta de redirección hacia https://servidor/novo. El navegador solicita la nueva URL.

Alias: asocia una ruta URL a una ubicación física del servidor sin obligar al cliente a solicitar una URL diferente.

**Referencia:** 2.4. Directivas de configuración básicas — Alias e Redirect · PDF original UD2, pág. 9

---

### DES-R19-U2-033 · short

Un administrador quiere publicar documentos que están fuera del DocumentRoot manteniendo una ruta URL del mismo sitio. ¿Qué directiva debe elegir y por qué no le sirve Redirect para ese objetivo?

**Solución razonada**

Debe utilizar Alias para asociar una ruta URL a la ubicación física de los documentos, y configurar los permisos correspondientes.

Redirect comunica al navegador que debe solicitar otro destino; no establece por sí mismo una correspondencia entre una URL y un directorio físico.

**Referencia:** 2.4. Directivas de configuración básicas — Alias e Redirect · PDF original UD2, pág. 9

---

### DES-R19-U2-034 · code

¿Qué dos funcionalidades modifica esta directiva? Explica la diferencia entre los signos + y -.

```text
Options +Indexes -FollowSymLinks
```

**Solución razonada**

+Indexes: habilita el listado automático cuando no existe un fichero de índice.

-FollowSymLinks: deshabilita el seguimiento de enlaces simbólicos.

Los signos + y - modifican las opciones heredadas en lugar de reemplazar todo el conjunto. El listado sigue dependiendo del módulo y de los permisos.

**Referencia:** 2.4. Directivas de configuración básicas — Options · PDF original UD2, pág. 9

---

### DES-R19-U2-035 · single

Desactivar Indexes impide siempre acceder a los archivos individuales de un directorio.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución razonada**

Options -Indexes solo impide el listado automático del directorio cuando no se encuentra un fichero de índice. Si se conoce la URL de un archivo y los permisos lo permiten, puede accederse directamente a él.

**Referencia:** 2.4. Directivas de configuración básicas — Options · PDF original UD2, pág. 9

---

### DES-R19-U2-036 · match

Relaciona cada bloque de Apache con el criterio que utiliza para seleccionar recursos.

Relaciones correctas:
- Directory → Ruta física absoluta de un directorio
- Files → Nombre de archivo dentro del ámbito del bloque
- Location → Ruta URL solicitada

**Solución razonada**

Directory: selecciona una ruta física del sistema de archivos y sus descendientes.

Files: selecciona por nombre de archivo dentro de su ámbito.

Location: selecciona una ruta URL, independientemente de dónde esté el recurso.

Los tres determinan el ámbito de las directivas contenidas en el bloque.

**Referencia:** 2.5. Directivas de bloque — Directory, Files e Location · PDF original UD2, págs. 10–12

---

### DES-R19-U2-037 · develop

Explica las diferencias entre Directory, Files y Location indicando qué selecciona cada bloque y cómo utilizarías cada uno para restringir el acceso.

**Solución razonada**

Directory: selecciona una ruta física absoluta, sus subdirectorios y sus archivos. Ejemplo: /var/www/html/privado.

Files: selecciona archivos cuyo nombre coincide dentro del ámbito correspondiente. Ejemplo: privado.html.

Location: selecciona una ruta URL, como /privado, con independencia de su ubicación física.

Para restringir el acceso, en cualquiera de los bloques puede utilizarse Require all denied. La diferencia está en qué recurso selecciona cada bloque, no en la acción de denegación.

**Referencia:** 2.5. Directivas de bloque — Directory, Files e Location · PDF original UD2, págs. 10-12

---

### DES-R19-U2-038 · develop

Un usuario solicita /ciclos/ y después /ciclos/daw/guia.pdf. No hay fichero de índice en /ciclos/ y guia.pdf existe. El DocumentRoot es /var/www/html, no hay otras reglas que modifiquen el acceso y los permisos del sistema de archivos son suficientes. ¿Qué respuesta obtiene en cada caso?

```text
<Directory /var/www/html/ciclos>
    Options -Indexes
    Require all granted
</Directory>
```

**Solución razonada**

Petición /ciclos/: no se genera el listado automático porque Options -Indexes lo deshabilita. Al no existir índice, Apache devuelve normalmente 403 Forbidden.

Petición /ciclos/daw/guia.pdf: puede entregar el archivo existente porque Require all granted permite el acceso y los permisos son suficientes.

Idea clave: desactivar el listado no equivale a prohibir el acceso directo a archivos.

**Referencia:** 2.5. Directivas de bloque — Directory, Files e Location · PDF original UD2, págs. 10–12

---

### DES-R19-U2-039 · code

¿Qué directorios selecciona el siguiente patrón? Distingue /var/www/html/ciclos, /var/www/html/cursos y /var/www/html/imagenes.

```text
<DirectoryMatch "^/var/www/html/(ciclos|cursos)">
    Options -Indexes
</DirectoryMatch>
```

**Solución razonada**

Coinciden
- /var/www/html/ciclos
- /var/www/html/cursos

No coincide: /var/www/html/imagenes.

El patrón selecciona las rutas que empiezan por ciclos o cursos bajo /var/www/html, incluidos sus descendientes. Deshabilita el listado en esas rutas.

Matiz técnico: la expresión no exige un separador al final, por lo que también puede coincidir con nombres que comiencen por esos textos.

**Referencia:** 2.5. Directivas de bloque — Directory, Files e Location · PDF original UD2, págs. 10–12

---

### DES-R19-U2-040 · code

Este bloque está en la configuración global. Existen /privado.html, /ciclos/privado.html y /ciclos/daw/privado.html bajo el DocumentRoot. ¿A cuáles afecta la regla y por qué?

```text
<Files "privado.html">
    Require all denied
</Files>
```

**Solución razonada**

Afecta a los tres archivos porque Files selecciona por nombre, independientemente del directorio dentro del ámbito de configuración.

Require all denied deniega el acceso.

No afecta por el mero nombre a otros archivos, como /imagenes/logo.png.

**Referencia:** 2.5. Directivas de bloque — Files e FilesMatch · PDF original UD2, pág. 11

---

### DES-R19-U2-041 · code

¿Cuáles de estos nombres quedan seleccionados por el patrón: config.bak, web.old, copia.bak.txt e index.html? Explica la función del símbolo $.

```text
<FilesMatch "\.(bak|old)$">
    Require all denied
</FilesMatch>
```

**Solución razonada**

Coinciden: config.bak y web.old.

No coinciden: copia.bak.txt e index.html.

El patrón \. representa un punto literal y $ exige que la extensión esté al final del nombre. Require all denied deniega el acceso a los archivos seleccionados.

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

**Solución razonada**

No por este bloque.

Files está limitado por el Directory exterior, de modo que afecta a los archivos llamados privado.html situados en ciclos y sus descendientes.

El archivo de publico queda fuera de ese ámbito.

Puede haber otras reglas que lo afecten, pero no esta.

**Referencia:** 2.5. Directivas de bloque — Files e FilesMatch · PDF original UD2, pág. 11

---

### DES-R19-U2-043 · code

Con el siguiente bloque y sin otras reglas que lo anulen, ¿puede un cliente abrir /privado1/documentos.html? ¿Cambiaría la decisión si Alias asignase esa URL a un archivo fuera del DocumentRoot?

```text
<Location /privado1>
    Require all denied
</Location>
```

**Solución razonada**

Sí.

Location selecciona la ruta de la URL, por lo que /privado1/documentos.html queda dentro del ámbito.

Require all denied deniega el acceso aunque el recurso físico se encuentre en otra ubicación gracias a Alias.

Directory, por el contrario, selecciona rutas físicas.

**Referencia:** 2.5. Directivas de bloque — Location · PDF original UD2, pág. 11

---

### DES-R19-U2-044 · single

Quieres restringir las solicitudes a una ruta URL que puede corresponder a recursos dinámicos o a archivos situados en directorios diferentes. ¿Qué bloque es más adecuado?

A. Directory.
B. FilesMatch aplicado únicamente a la extensión .html.
C. Files.
D. Location.

Respuesta correcta: D

**Solución razonada**

Location actúa sobre rutas URL. Directory necesita una ruta física y Files selecciona por nombre de archivo. Un recurso dinámico puede no corresponder directamente a un archivo físico del nombre solicitado.

**Referencia:** 2.5. Directivas de bloque — Location · PDF original UD2, pág. 11

---

### DES-R19-U2-045 · code

¿Qué ocurre al solicitar directamente un archivo existente en el directorio protegido por este bloque? Compara el resultado con Options -Indexes.

```text
<Directory /var/www/html/privado>
    Require all denied
</Directory>
```

**Solución razonada**

Require all denied: deniega el acceso a los recursos del directorio, incluso si el archivo existe y se solicita directamente. La respuesta habitual es 403.

Options -Indexes: solo impide generar un listado automático cuando no hay índice; no deniega por sí misma la descarga de un archivo autorizado.

**Referencia:** 2.5. Directivas de bloque — Control básico de acceso · PDF original UD2, pág. 12

---

### DES-R19-U2-046 · short

¿Qué significa el contexto de una directiva de Apache? ¿Por qué no es correcto colocar cualquier directiva dentro de cualquier bloque?

**Solución razonada**

El contexto determina dónde está permitido utilizar una directiva.

Contextos habituales
- Configuración global del servidor.
- Dentro de VirtualHost.
- Dentro de bloques de directorios, archivos o URL, cuando la directiva lo admite.

Una directiva fuera de su contexto permitido puede provocar errores. Por eso conviene comprobar la documentación y validar la sintaxis.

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

**Solución razonada**

Alias /recursos/: está fuera de VirtualHost; tiene ámbito global y puede aplicarse a los sitios que lo heredan.

Alias /imagenes/: está dentro del VirtualHost de web1.test; es específico de ese sitio.

El ámbito depende de la posición de la directiva y no del nombre del archivo de configuración.

**Referencia:** 2.6. Contexto das directivas · PDF original UD2, pág. 12

---

### DES-R19-U2-048 · develop

Dos sitios virtuales, web1.test y web2.test, utilizan el mismo Alias /compartido/ hacia /var/www/compartido/. El bloque Directory solo aparece en web1. No hay fichero de índice, mod_autoindex está disponible, Indexes está habilitado globalmente y los permisos son suficientes. ¿Qué muestra cada sitio al solicitar /compartido/?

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

**Solución razonada**

web1.test: no muestra el listado; Options -Indexes lo desactiva dentro de su VirtualHost. Sin índice, devuelve normalmente 403.

web2.test: puede mostrar el listado porque Indexes está habilitado globalmente y el bloque de web1 no se aplica allí.

Los dos sitios comparten la ruta física, pero no necesariamente las reglas de configuración. Un archivo individual sigue siendo accesible si los permisos lo permiten.

Nota sobre los apuntes: la frase de la página 15 sobre Indexes contradice la tabla de la página 17. Este caso fija explícitamente que está habilitado globalmente.

**Referencia:** 2.7. Exemplo de contexto da directiva · PDF original UD2, págs. 13-17

---

### DES-R19-U2-049 · develop

web1.test y web2.test tienen el mismo Alias /compartido/ hacia /var/www/compartido/. El siguiente bloque Directory se ha movido fuera de VirtualHost. No hay índices ni reglas que lo sustituyan y los permisos son suficientes. ¿Qué respuesta se obtiene en cada sitio al solicitar /compartido/?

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

**Solución razonada**

web1.test: no muestra el listado del directorio compartido.

web2.test: tampoco muestra el listado.

El bloque Directory se encuentra fuera de VirtualHost, por lo que su ámbito es global aunque se escriba en web1.conf. En ausencia de índice, ambas peticiones al directorio pueden devolver 403. Los archivos individuales siguen siendo accesibles si los permisos lo permiten.

**Referencia:** 2.7. Exemplo de contexto da directiva · PDF original UD2, págs. 15-17

---

### DES-R19-U2-050 · short

La captura muestra un 403 al solicitar /compartido/ tras mover el bloque Directory fuera de VirtualHost. El bloque contiene Options -Indexes y Require all granted, y no existe un fichero de índice. ¿Demuestra el 403 que se ha prohibido descargar todos los archivos del directorio?

![Imagen del PDF](public/temario/r19-u2-403.png)

**Solución razonada**

No. El 403 significa que Apache no entrega el recurso correspondiente a esa petición.

Options -Indexes: impide generar el listado si no existe índice.

Require all granted: permite el acceso según esa regla de autorización.

Acceso directo: /compartido/ficheiro1.txt podría seguir funcionando si existe y los permisos son suficientes. El 403 de la URL del directorio no demuestra que todos sus archivos estén bloqueados.

**Referencia:** 2.7. Exemplo de contexto da directiva · PDF original UD2, pág. 16

---

### DES-R19-U2-051 · single

Una directiva Directory escrita en web1.conf siempre afecta exclusivamente a web1.test, aunque aparezca fuera del bloque VirtualHost.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución razonada**

El ámbito depende de la posición respecto a VirtualHost, no del nombre del fichero. Fuera de VirtualHost, el bloque puede aplicarse globalmente a varios sitios que utilicen esa ruta física.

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

**Solución razonada**

mod_ssl: soporte HTTPS mediante TLS.

mod_rewrite: reescritura de URL.

mod_headers: modificación de cabeceras HTTP.

mod_status: monitorización del estado del servidor.

mod_proxy: intermediación entre clientes y otros servicios.

**Referencia:** 2.8. Módulos de Apache · PDF original UD2, pág. 18

---

### DES-R19-U2-053 · single

Un usuario llamado maria quiere publicar archivos de /home/maria/public_html mediante una URL del tipo /~maria. ¿Qué módulo corresponde a este mecanismo?

A. mod_userdir.
B. mod_status.
C. mod_proxy.
D. mod_headers.

Respuesta correcta: A

**Solución razonada**

mod_userdir permite publicar contenido asociado a las cuentas de usuario mediante URL del tipo /~usuario.

En el ejemplo de los apuntes el directorio habitual es public_html bajo su carpeta personal.

Los demás módulos tienen otras finalidades.

**Referencia:** 2.8. Módulos de Apache · PDF original UD2, pág. 18

---

### DES-R19-U2-054 · short

¿Qué función cumple el módulo php8.3 de Apache y en qué se diferencia de mod_ssl?

**Solución razonada**

php8.3: integra PHP con Apache para ejecutar los archivos PHP.

mod_ssl: incorpora soporte HTTPS mediante TLS para proteger la comunicación.

Uno interviene en la ejecución del código; el otro en la seguridad del transporte.

**Referencia:** 2.8. Módulos de Apache · PDF original UD2, pág. 18

---

### DES-R19-U2-055 · develop

Explica qué comprueba cada comando y cuál utilizarías para saber si un módulo está cargado por Apache.

```text
ls /etc/apache2/mods-available/
ls /etc/apache2/mods-enabled/
apache2ctl -M
```

**Solución razonada**

mods-available: muestra los módulos disponibles para habilitar.

mods-enabled: muestra los módulos habilitados mediante sus enlaces.

apache2ctl -M: muestra los módulos que Apache carga al procesar la configuración. Es la opción adecuada para consultar esa lista.

Para que los cambios afecten al proceso que está en ejecución, hay que aplicar la configuración.

**Referencia:** 2.8. Módulos de Apache — Consultar e habilitar módulos · PDF original UD2, pág. 19

---

### DES-R19-U2-056 · order

Apache está en ejecución en un contenedor Ubuntu y ya dispone de la configuración y el certificado necesarios para un sitio HTTPS. Ordena los pasos para habilitar mod_ssl y aplicar el cambio.

Orden correcto:
1. Habilitar el módulo con a2enmod ssl
2. Validar la configuración con apache2ctl configtest
3. Si no hay errores, ejecutar service apache2 reload
4. Comprobar el funcionamiento de la configuración HTTPS

**Solución razonada**

Se habilita primero el módulo, se comprueba que la configuración es válida y se recarga Apache para aplicar los cambios.

Habilitar un módulo por sí solo no configura un sitio HTTPS ni su certificado; la comprobación final debe tener en cuenta el resto de la configuración.

**Referencia:** 2.8. Módulos de Apache — Consultar e habilitar módulos · PDF original UD2, pág. 19

---

### DES-R19-U2-057 · short

Define confidencialidad, integridad y autenticidad en el contexto de una comunicación. Distingue claramente qué protege cada propiedad.

**Solución razonada**

Confidencialidad: protege la información frente a la lectura por personas no autorizadas.

Integridad: permite detectar modificaciones de los datos.

Autenticidad: permite comprobar la identidad de quien participa en la comunicación.

Ejemplo: un documento puede ser público (sin confidencialidad) y tener una firma que permita comprobar su integridad y autenticidad.

**Referencia:** 2.9. Fundamentos de criptografía — Propiedades · PDF original UD2, pág. 20

---

### DES-R19-U2-058 · single

Un archivo se descarga públicamente y se verifica que no ha sido alterado desde que fue publicado. ¿Qué propiedad se está comprobando principalmente?

A. Confidencialidad.
B. Disponibilidad del servidor.
C. Autenticación del usuario que descarga.
D. Integridad.

Respuesta correcta: D

**Solución razonada**

Se está comprobando que el contenido no se ha modificado: esa es la integridad.

La confidencialidad se refiere a quién puede leer los datos, que en este caso son públicos.

La verificación de la identidad es un objetivo diferente.

**Referencia:** 2.9. Fundamentos de criptografía — Propiedades · PDF original UD2, pág. 20

---

### DES-R19-U2-059 · develop

Compara criptografía simétrica y asimétrica indicando cuántas claves utilizan, cómo deben protegerse y qué problema plantea cada esquema al comunicar información de forma segura.

**Solución razonada**

Criptografía simétrica
- Claves: una misma clave secreta cifra y descifra.
- Ventaja: rapidez.
- Dificultad: las partes tienen que compartir la clave de forma segura.

Criptografía asimétrica
- Claves: par de claves relacionadas, pública y privada.
- Protección: la pública se distribuye; la privada debe mantenerse en secreto.
- Dificultad: se necesita asociar de forma fiable la clave pública con su titular.

En HTTPS pueden combinarse mecanismos asimétricos de autenticación con cifrado simétrico de la sesión.

**Referencia:** 2.9. Fundamentos de criptografía — Criptografía simétrica e asimétrica · PDF original UD2, pág. 20

---

### DES-R19-U2-060 · single

¿Qué afirmación describe correctamente la gestión de claves en la criptografía asimétrica?

A. La clave privada se publica en el certificado y la clave pública debe guardarse en secreto.
B. La misma clave secreta debe compartirse entre todos los usuarios para cifrar y descifrar.
C. La clave pública puede distribuirse y la clave privada debe mantenerse secreta.
D. Ambas claves deben enviarse al destinatario para que pueda verificar una firma.

Respuesta correcta: C

**Solución razonada**

La criptografía asimétrica utiliza claves relacionadas, una pública y una privada.

Compartir la privada comprometería la seguridad.

Un certificado incluye la clave pública, nunca la privada.

La misma clave para cifrar y descifrar caracteriza la criptografía simétrica.

**Referencia:** 2.9. Fundamentos de criptografía — Criptografía simétrica e asimétrica · PDF original UD2, pág. 20

---

### DES-R19-U2-061 · order

Ordena las fases de generación y verificación de una firma digital a partir de la huella de un documento y las claves del emisor.

Orden correcto:
1. El emisor calcula el hash del documento
2. El emisor genera la firma utilizando su clave privada
3. El receptor verifica la firma con la clave pública del emisor

**Solución razonada**

Primero se obtiene una huella del documento.

La firma se genera con la clave privada y se verifica con la clave pública correspondiente.

Esto permite detectar modificaciones y verificar que la firma corresponde al poseedor de la clave privada; la asociación de esa clave con la identidad debe ser fiable.

**Referencia:** 2.9. Fundamentos de criptografía — Sinatura dixital · PDF original UD2, pág. 20

---

### DES-R19-U2-062 · short

¿Qué claves intervienen en la creación y verificación de una firma digital? ¿Qué propiedades permite comprobar?

**Solución razonada**

Creación: el emisor firma el documento o su huella utilizando su clave privada.

Verificación: el receptor comprueba la firma con la clave pública del emisor.

Propiedades: integridad y autenticidad respecto a la clave utilizada. No proporciona por sí sola confidencialidad; el documento puede seguir siendo legible.

**Referencia:** 2.9. Fundamentos de criptografía — Sinatura dixital · PDF original UD2, pág. 20

---

### DES-R19-U2-063 · single

Una firma digital proporciona por sí sola confidencialidad: nadie que no posea la clave privada puede leer el documento firmado.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución razonada**

Firmar y cifrar son operaciones distintas.

Una firma permite verificar integridad y autenticidad, pero el documento puede seguir siendo legible públicamente.

La confidencialidad necesita un mecanismo de cifrado adecuado.

**Referencia:** 2.9. Fundamentos de criptografía — Sinatura dixital · PDF original UD2, pág. 20

---

### DES-R19-U2-064 · short

¿Qué vincula un certificado digital y qué información contiene habitualmente el certificado de un servidor web?

**Solución razonada**

Un certificado digital vincula una identidad con una clave pública.

En un certificado de servidor suelen aparecer
- Identidad o nombres de dominio.
- Clave pública del servidor.
- Entidad emisora y período de validez.
- Firma digital de la autoridad emisora.

La clave privada se guarda por separado; no se entrega al navegador.

**Referencia:** 2.9. Fundamentos de criptografía — Certificado dixital · PDF original UD2, pág. 21

---

### DES-R19-U2-065 · multi

Al establecer una conexión HTTPS, ¿qué comprobaciones realiza el navegador para validar el certificado del servidor? Selecciona todas las correctas.

A. Obtener la clave privada del servidor desde el certificado.
B. Comprobar que se encuentra dentro de su período de validez.
C. Verificar la firma del certificado mediante una autoridad de confianza.
D. Comprobar que corresponde al dominio solicitado.
E. Comprobar que el certificado contiene necesariamente una dirección IP privada.

Respuesta correcta: B, C, D

**Solución razonada**

Comprobaciones
- La firma y la cadena de confianza del certificado.
- Que el certificado se encuentre dentro de su período de validez.
- Que corresponda al dominio solicitado.

La clave privada no se entrega al navegador. Tampoco es necesario que el certificado incluya una dirección IP privada.

**Referencia:** 2.9. Fundamentos de criptografía — Certificado dixital · PDF original UD2, pág. 21

---

### DES-R19-U2-066 · short

¿Cuál es la función de una autoridad de certificación (CA) y con qué clave firma el certificado?

**Solución razonada**

La CA verifica la identidad del solicitante o el control del dominio según el procedimiento aplicable y firma digitalmente el certificado con su clave privada.

El navegador utiliza una cadena de confianza y las claves públicas correspondientes para verificar la firma.

La CA no necesita recibir la clave privada del servidor.

**Referencia:** 2.9. Fundamentos de criptografía — Certificado dixital · PDF original UD2, pág. 21

---

### DES-R19-U2-067 · develop

Describe el establecimiento simplificado de una comunicación HTTPS: qué envía el servidor, qué verifica el navegador, cómo se demuestra la posesión de la clave y cómo se protege el tráfico posterior.

**Solución razonada**

1. El servidor presenta su certificado digital.

2. El navegador comprueba confianza, vigencia y correspondencia con el dominio solicitado.

3. El servidor demuestra que posee la clave privada asociada sin entregarla.

4. Se establecen claves de sesión que protegen el tráfico mediante criptografía simétrica.

HTTPS utiliza TLS para proteger la comunicación; HTTP sin TLS no ofrece esas garantías.

**Referencia:** 2.9. Fundamentos de criptografía — HTTPS e TLS · PDF original UD2, pág. 21

---

### DES-R19-U2-068 · single

Una vez establecidas las claves de sesión de una conexión HTTPS, ¿para qué se utilizan?

A. Para reemplazar la validación del nombre de dominio por una dirección IP.
B. Para cifrar la comunicación mediante criptografía simétrica.
C. Para publicar la clave privada del servidor en el navegador.
D. Para firmar todos los certificados emitidos por la CA.

Respuesta correcta: B

**Solución razonada**

Las claves de sesión permiten proteger el tráfico de la conexión mediante cifrado simétrico eficiente.

El certificado y la demostración de posesión de la clave privada intervienen en la autenticación del servidor; no se publica la clave privada.

**Referencia:** 2.9. Fundamentos de criptografía — HTTPS e TLS · PDF original UD2, pág. 21

---

### DES-R19-U2-069 · match

Relaciona HTTP y HTTPS con sus puertos predeterminados.

Relaciones correctas:
- HTTP → 80
- HTTPS → 443

**Solución razonada**

HTTP: puerto predeterminado 80.

HTTPS: puerto predeterminado 443; utiliza TLS para proteger la comunicación.

Son puertos convencionales y pueden modificarse en la configuración.

**Referencia:** 2.9. Fundamentos de criptografía — HTTPS e TLS · PDF original UD2, pág. 21

---

### DES-R19-U2-070 · single

El nombre mod_ssl implica que HTTPS utiliza necesariamente las antiguas versiones del protocolo SSL.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución razonada**

TLS es el sucesor de SSL y se utiliza actualmente para proteger HTTPS.

Las versiones antiguas de SSL están obsoletas.

El nombre histórico del módulo mod_ssl no significa que deba emplearse un protocolo SSL antiguo.

**Referencia:** 2.9. Fundamentos de criptografía — SSL e TLS · PDF original UD2, pág. 22

---

### DES-R19-U2-071 · order

Ordena los pasos habituales para conseguir e instalar un certificado emitido por una CA.

Orden correcto:
1. Generar una clave privada en el servidor
2. Crear una CSR con la clave pública y los datos del dominio
3. Enviar la CSR a una CA para que verifique y firme
4. Instalar el certificado emitido en el servidor

**Solución razonada**

La clave privada se genera y protege en el servidor.

La CSR solicita la emisión e incluye información pública.

La CA realiza la verificación correspondiente y firma el certificado, que después se instala.

No se entrega la clave privada en la CSR.

**Referencia:** 2.10. Creación dun certificado dixital — Certificados autofirmados e emitidos por unha CA · PDF original UD2, pág. 22

---

### DES-R19-U2-072 · short

¿Por qué un navegador puede advertir de un problema de confianza al abrir una web con certificado autofirmado aunque la comunicación esté cifrada?

**Solución razonada**

Cifrado: una conexión TLS con certificado autofirmado puede cifrar el tráfico.

Confianza: el certificado está firmado por su titular y no por una autoridad de certificación reconocida automáticamente por el navegador.

Por eso puede aparecer una advertencia sobre la identidad del servidor, aunque exista cifrado.

**Referencia:** 2.10. Creación dun certificado dixital — Certificados autofirmados e emitidos por unha CA · PDF original UD2, pág. 22

---

### DES-R19-U2-073 · single

¿Qué contiene la solicitud de firma de certificado (CSR) que se envía a la CA?

A. Únicamente la configuración de puertos de Apache.
B. La clave privada del servidor y su contraseña de desbloqueo.
C. Las claves simétricas de todas las futuras conexiones TLS.
D. La clave pública y los datos del solicitante o dominio necesarios para la solicitud.

Respuesta correcta: D

**Solución razonada**

La CSR incluye la clave pública y datos de identificación; se firma con la clave privada correspondiente, pero no la contiene. La clave privada debe permanecer protegida en el servidor.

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

**Solución razonada**

Resultado: una clave RSA de 2048 bits y un certificado autofirmado válido durante 365 días.

Opciones
- -x509: genera el certificado en lugar de una CSR.
- -nodes: guarda la clave privada sin cifrarla con contraseña.
- -days: fija la validez.
- -newkey: genera una clave del tipo y tamaño indicados.

Archivos
- -keyout: clave privada .key, que debe protegerse.
- -out: certificado .crt, que puede presentarse al navegador.

El SAN incluye web1.test y web2.test como nombres del certificado.

**Referencia:** 2.10. Creación dun certificado dixital — OpenSSL · PDF original UD2, págs. 22-24

---

### DES-R19-U2-075 · match

Relaciona cada opción de openssl req con su función al generar una clave privada y un certificado autofirmado.

Relaciones correctas:
- -x509 → Generar directamente un certificado autofirmado
- -nodes → Guardar la clave privada sin contraseña de cifrado
- -days 365 → Establecer la validez durante 365 días
- -newkey rsa:2048 → Generar una nueva clave RSA de 2048 bits
- -keyout → Ruta de salida de la clave privada
- -out → Ruta de salida del certificado

**Solución razonada**

- -x509: certificado autofirmado en vez de una solicitud CSR.
- -nodes: clave privada sin cifrado mediante contraseña.
- -days: período de validez.
- -newkey: tipo y tamaño de la nueva clave.
- -keyout: ruta de la clave privada.
- -out: ruta del certificado.

Cada opción controla un aspecto diferente de la generación.

**Referencia:** 2.10. Creación dun certificado dixital — OpenSSL · PDF original UD2, pág. 23

---

### DES-R19-U2-076 · code

Un administrador encuentra estas dos opciones. ¿Qué riesgo debe tener en cuenta al almacenar el archivo indicado por -keyout?

```text
-nodes -keyout /etc/ssl/private/apache-https.key
```

**Solución razonada**

-nodes hace que la clave privada se guarde sin protección por contraseña.

Apache puede utilizarla sin pedir una contraseña al arrancar, pero quien obtenga acceso al archivo podría utilizarla.

Por tanto, debe restringirse su acceso y evitar publicarlo. -keyout señala el archivo de la clave privada, no el certificado público.

**Referencia:** 2.10. Creación dun certificado dixital — OpenSSL · PDF original UD2, pág. 23

---

### DES-R19-U2-077 · code

El certificado contiene estas identidades y se utiliza para web1.test y web2.test. ¿Qué extensión permite incluir ambos nombres? ¿Qué ocurriría al solicitar web3.test si no existe ninguna otra identidad válida para él?

```text
-subj "/CN=web1.test"
-addext "subjectAltName=DNS:web1.test,DNS:web2.test"
```

**Solución razonada**

SAN (subjectAltName): incluye los nombres web1.test y web2.test.

web3.test: no está incluido, por lo que fallaría la validación de identidad del dominio.

El CN por sí solo no es suficiente para validar los nombres. Un certificado autofirmado puede además generar una advertencia de confianza aunque los nombres coincidan.

**Referencia:** 2.10. Creación dun certificado dixital — CN, SAN e ficheiros · PDF original UD2, pág. 24

---

### DES-R19-U2-078 · short

¿Qué diferencia existe entre el archivo apache-https.key y apache-https.crt? ¿Cuál puede presentar Apache a los navegadores?

**Solución razonada**

apache-https.key: clave privada del servidor. Se conserva en secreto y con permisos adecuados.

apache-https.crt: certificado digital con clave pública y datos de identidad. Apache lo presenta a los navegadores.

El navegador no necesita recibir la clave privada para establecer una conexión HTTPS.

**Referencia:** 2.10. Creación dun certificado dixital — CN, SAN e ficheiros · PDF original UD2, pág. 24

---

### DES-R19-U2-079 · order

Ordena el intercambio simplificado de HTTP Basic cuando el cliente aún no ha enviado credenciales.

Orden correcto:
1. El navegador solicita el recurso protegido
2. Apache responde 401 con la cabecera WWW-Authenticate
3. El navegador obtiene las credenciales y envía Authorization con el esquema Basic
4. Apache verifica las credenciales con el proveedor configurado

**Solución razonada**

La respuesta 401 plantea el desafío de autenticación mediante WWW-Authenticate.

El navegador responde enviando Authorization con las credenciales codificadas.

El servidor verifica los datos mediante el proveedor configurado y aplica las reglas de acceso.

**Referencia:** 2.11. Autenticación e control de acceso — HTTP Basic · PDF original UD2, pág. 25

---

### DES-R19-U2-080 · short

¿Qué papel cumplen WWW-Authenticate y Authorization en HTTP Basic? Indica cuál envía el servidor y cuál el cliente.

**Solución razonada**

WWW-Authenticate: cabecera de respuesta del servidor, normalmente acompañada de un 401, que indica el mecanismo de autenticación solicitado.

Authorization: cabecera de petición del cliente que incluye las credenciales con el esquema Basic.

No son intercambiables: una solicita autenticación y la otra aporta las credenciales.

**Referencia:** 2.11. Autenticación e control de acceso — HTTP Basic · PDF original UD2, pág. 25

---

### DES-R19-U2-081 · single

HTTP Basic protege las credenciales porque Base64 las cifra antes de enviarlas al servidor.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución razonada**

Base64 es una codificación reversible, no cifrado. Cualquiera que obtenga el valor puede decodificarlo. Por eso se utiliza HTTPS para proteger las credenciales y el resto de los datos durante el transporte.

**Referencia:** 2.11. Autenticación e control de acceso — HTTP Basic · PDF original UD2, pág. 25

---

### DES-R19-U2-082 · single

Apache cambia su proveedor de autenticación Basic de un fichero local a LDAP. ¿Qué cambia desde el punto de vista del mecanismo descrito?

A. La fuente de verificación de las credenciales; el intercambio HTTP Basic con el navegador sigue siendo el mismo.
B. Authorization deja de utilizarse y se sustituye por el certificado del servidor LDAP.
C. El navegador debe conectarse directamente al puerto LDAP.
D. Base64 pasa automáticamente a cifrar la contraseña.

Respuesta correcta: A

**Solución razonada**

HTTP Basic define el intercambio con el navegador.

El proveedor indica cómo Apache verifica los datos recibidos: puede consultar un fichero o LDAP.

El navegador no necesita conocer esa fuente ni conectarse directamente a LDAP.

**Referencia:** 2.11. Autenticación e control de acceso — HTTP Basic · PDF original UD2, pág. 25

---

### DES-R19-U2-083 · short

¿Qué es LDAP y qué ventaja ofrece utilizarlo para autenticar usuarios de varias aplicaciones?

**Solución razonada**

LDAP es un protocolo de acceso a un directorio que permite almacenar, organizar y consultar información jerárquica y centralizada.

Un servicio de directorio puede gestionar usuarios, grupos y otros datos de acceso.

Distintas aplicaciones pueden consultar la misma fuente de identidad en vez de mantener cada una una lista independiente. OpenLDAP y Active Directory son ejemplos del temario.

**Referencia:** 2.11. Autenticación e control de acceso — LDAP · PDF original UD2, pág. 26

---

### DES-R19-U2-084 · develop

Explica la diferencia entre autenticación y autorización en Apache. Describe un caso en el que un usuario se autentique correctamente pero no obtenga acceso al recurso.

**Solución razonada**

Autenticación: verifica la identidad del usuario, por ejemplo comprobando su contraseña en un fichero o en LDAP.

Autorización: decide si esa identidad o petición cumple las condiciones de acceso al recurso.

Ejemplo: si Apache exige Require user ana, Pedro puede tener credenciales válidas y quedar autenticado, pero no satisface la regla de autorización.

Identificarse correctamente no concede acceso a todos los recursos.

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

**Solución razonada**

Mecanismo
- AuthType Basic: selecciona HTTP Basic.
- AuthName: identifica el ámbito de autenticación o zona protegida.

Proveedor
- AuthBasicProvider file: utiliza un fichero para verificar credenciales.
- AuthUserFile: indica la ruta de ese fichero.

Autorización
- Require valid-user: permite el acceso a cualquier usuario correctamente autenticado mediante ese proveedor, si se cumplen las demás condiciones.

No exige un grupo concreto.

**Referencia:** 2.11. Autenticación e control de acceso — Directivas de autorización: Require · PDF original UD2, pág. 27

---

### DES-R19-U2-086 · code

Ana y Luis tienen credenciales válidas en el proveedor configurado. ¿Cuál de los dos cumple la regla de autorización? ¿Cambiaría si se usase Require valid-user?

```text
Require user ana
```

**Solución razonada**

Require user ana: solo Ana cumple esta regla, aunque Luis tenga también credenciales válidas. Luis puede estar autenticado pero no autorizado.

Require valid-user: permitiría el acceso a ambos usuarios correctamente autenticados, si no intervienen otros requisitos.

Cambia la autorización, no el mecanismo que verifica las contraseñas.

**Referencia:** 2.11. Autenticación e control de acceso — Directivas de autorización: Require · PDF original UD2, pág. 27

---

### DES-R19-U2-087 · code

Se ha configurado este requisito. Suponiendo que el proveedor de grupos está correctamente configurado, ¿basta con tener una contraseña válida para acceder?

```text
Require group administradores
```

**Solución razonada**

No.

El usuario debe estar autenticado y pertenecer al grupo administradores que consulta la configuración de autorización.

Tener credenciales válidas no garantiza la pertenencia al grupo.

Require valid-user sería una condición menos específica.

**Referencia:** 2.11. Autenticación e control de acceso — Directivas de autorización: Require · PDF original UD2, pág. 27

---

### DES-R19-U2-088 · code

¿Qué clientes cumplen esta condición? Compara 192.168.1.35 y 192.168.2.35 y explica si la regla exige un nombre de usuario.

```text
Require ip 192.168.1.0/24
```

**Solución razonada**

192.168.1.35: pertenece a la red 192.168.1.0/24 y satisface la regla.

192.168.2.35: pertenece a otra red y no satisface la regla.

Require ip autoriza por dirección IP. No exige por sí misma un nombre de usuario ni una contraseña; pueden existir condiciones adicionales.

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

**Solución razonada**

Require es una directiva de autorización.

Puede permitir o denegar universalmente o comprobar condiciones relacionadas con la identidad, el grupo o la red.

No selecciona el proveedor que verifica las credenciales.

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

**Solución razonada**

GET y POST: la regla los deniega expresamente.

DELETE: queda fuera de esta regla; su acceso depende de las demás directivas y del soporte del método.

Limit delimita métodos HTTP, no solicita credenciales.

Matiz técnico: Apache trata HEAD junto con GET dentro de Limit.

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

**Solución razonada**

POST: está expresamente excluido de esta regla de denegación.

PUT: no está en la lista de excepciones, por lo que la regla lo deniega.

Limit aplica las directivas a los métodos indicados; LimitExcept las aplica a los demás. Que POST esté fuera de la denegación no garantiza acceso si hay otras restricciones.

**Referencia:** 2.11. Autenticación e control de acceso — Control segundo o método HTTP · PDF original UD2, pág. 28

---

### DES-R19-U2-092 · short

¿Qué diferencia existe entre Limit y LimitExcept? ¿Son por sí mismas mecanismos de autenticación?

**Solución razonada**

Limit delimita las directivas de autorización a los métodos HTTP enumerados; LimitExcept aplica las directivas a los métodos que no están enumerados.

Por sí mismas no verifican identidades ni piden credenciales: determinan a qué métodos se aplican las reglas contenidas.

**Referencia:** 2.11. Autenticación e control de acceso — Control segundo o método HTTP · PDF original UD2, pág. 28

---

### DES-R19-U2-093 · short

Diferencia el access log y el error log de Apache. Indica qué directiva permite configurar cada uno.

**Solución razonada**

Access log (CustomLog): registra solicitudes HTTP y respuestas, con campos como cliente, recurso y estado.

Error log (ErrorLog): registra errores y avisos del servidor.

Los dos ayudan a investigar problemas desde perspectivas diferentes.

**Referencia:** 2.12. Xestión de rexistros (logs) — Configuración dos rexistros · PDF original UD2, pág. 29

---

### DES-R19-U2-094 · code

¿Dónde quedan registradas las solicitudes de este sitio y qué función desempeña combined? ¿Qué información guarda ErrorLog?

```text
ErrorLog ${APACHE_LOG_DIR}/web1-error.log
CustomLog ${APACHE_LOG_DIR}/web1-access.log combined
```

**Solución razonada**

CustomLog: guarda las solicitudes en web1-access.log, dentro de APACHE_LOG_DIR.

combined: identifica el formato de registro definido con LogFormat y determina los campos escritos.

ErrorLog: guarda los errores y avisos en web1-error.log. No establece el formato del registro de accesos.

**Referencia:** 2.12. Xestión de rexistros (logs) — Configuración dos rexistros · PDF original UD2, pág. 29

---

### DES-R19-U2-095 · single

¿Qué relación existe entre LogFormat y CustomLog?

A. LogFormat activa el registro de errores y CustomLog cambia el código HTTP.
B. LogFormat define los campos y puede asignar un nombre al formato; CustomLog selecciona el archivo de acceso y el formato que se utiliza.
C. CustomLog define únicamente los campos y LogFormat selecciona el sitio virtual.
D. Las dos directivas son equivalentes y solo cambian el nombre del fichero.

Respuesta correcta: B

**Solución razonada**

LogFormat: define qué campos se registran y puede asignar un nombre a ese formato.

CustomLog: indica el archivo de registro de accesos y el formato que debe utilizar.

ErrorLog: establece por separado la ubicación del registro de errores.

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

**Solución razonada**

- %h: dirección IP o nombre del cliente.
- %u: usuario autenticado, si consta.
- %r: línea de petición HTTP (método, recurso y versión).
- %>s: código de estado final de la respuesta.
- %O: bytes enviados, incluidas las cabeceras HTTP.

La dirección del cliente no identifica necesariamente a una cuenta de usuario.

**Referencia:** 2.12. Xestión de rexistros (logs) — Campos do formato combined · PDF original UD2, pág. 30

---

### DES-R19-U2-097 · develop

Interpreta esta línea de registro de accesos en un formato combined que utiliza %O para el tamaño: identifica cliente, usuario autenticado, método, recurso, versión HTTP, estado y bytes enviados.

```text
192.168.1.25 - ana [28/Nov/2026:12:30:00 +0100] "GET /privado/index.html HTTP/1.1" 200 1240 "-" "Mozilla/5.0"
```

**Solución razonada**

Cliente: 192.168.1.25.

Usuario autenticado: ana. El campo identd aparece como un guion.

Petición
- Método: GET.
- Recurso: /privado/index.html.
- Versión: HTTP/1.1.

Respuesta
- Estado: 200 (correcta).
- Bytes enviados: 1240, incluidas las cabeceras HTTP.

Referer: no consta.

User-Agent: Mozilla/5.0.

**Referencia:** 2.12. Xestión de rexistros (logs) — Campos do formato combined · PDF original UD2, pág. 30

---

### DES-R19-U2-098 · develop

Compara las dos líneas de registro. ¿Qué diferencia indican los estados HTTP y el campo de usuario?

```text
192.168.1.25 - - [28/Nov/2026:12:30:00 +0100] "GET /privado/ HTTP/1.1" 401 430 "-" "Mozilla/5.0"
192.168.1.25 - ana [28/Nov/2026:12:30:05 +0100] "GET /privado/ HTTP/1.1" 200 1240 "-" "Mozilla/5.0"
```

**Solución razonada**

Primera línea: estado 401; no consta un usuario autenticado en %u. Indica una necesidad o fallo de autenticación.

Segunda línea: estado 200 y usuario ana; es una petición atendida correctamente.

Es compatible con un desafío Basic seguido de autenticación correcta, aunque los registros por sí solos no prueban toda la secuencia de autenticación.

**Referencia:** 2.12. Xestión de rexistros (logs) — Campos do formato combined · PDF original UD2, pág. 30

---

### DES-R19-U2-099 · short

¿Qué información aportan Referer y User-Agent al analizar un registro de accesos? ¿Qué significa un guion si no hay información?

**Solución razonada**

Referer: indica la página desde la que se llegó al recurso, si el cliente proporciona esa cabecera.

User-Agent: contiene información declarada por el navegador u otro cliente.

Un guion suele indicar que no se dispone del dato. Estas cabeceras no constituyen por sí solas una identificación fiable del usuario.

**Referencia:** 2.12. Xestión de rexistros (logs) — Campos do formato combined · PDF original UD2, pág. 30

---

### DES-R19-U2-100 · match

Relaciona mod_status, GoAccess, Prometheus y Grafana con la finalidad principal de cada herramienta.

Relaciones correctas:
- mod_status → Consultar el estado de Apache en un instante
- GoAccess → Analizar registros de acceso y generar informes
- Prometheus → Recoger y almacenar métricas
- Grafana → Visualizar métricas mediante paneles y gráficos

**Solución razonada**

mod_status: muestra el estado de Apache en tiempo real.

GoAccess: analiza los archivos de registro de accesos.

Prometheus: recopila métricas.

Grafana: visualiza datos, por ejemplo utilizando Prometheus como fuente.

**Referencia:** 2.12. Xestión de rexistros (logs) — Ferramentas de monitorización e análise · PDF original UD2, pág. 31

---

### DES-R19-U2-101 · single

Se quiere analizar un access log ya existente y generar un informe estadístico de las solicitudes recibidas. ¿Qué herramienta se ajusta mejor a ese objetivo?

A. mod_status.
B. Grafana sin una fuente de datos.
C. GoAccess.
D. mod_ssl.

Respuesta correcta: C

**Solución razonada**

GoAccess está orientado al análisis de ficheros de acceso y a generar informes estadísticos. mod_status muestra el estado del servidor; mod_ssl habilita TLS y Grafana visualiza datos procedentes de fuentes de métricas.

**Referencia:** 2.12. Xestión de rexistros (logs) — Ferramentas de monitorización e análise · PDF original UD2, pág. 31

---

### DES-R19-U2-102 · develop

Compara Prefork, Worker y Event indicando cómo organizan los procesos y los hilos y qué diferencia introduce Event en las conexiones persistentes.

**Solución razonada**

MPM (Multi-Processing Module) determina cómo Apache organiza los recursos que atienden las peticiones.

Prefork
- Procesos independientes, sin hilos de trabajo múltiples por proceso.
- Cada proceso atiende una petición a la vez.

Worker
- Combina procesos e hilos.
- Varios hilos pueden atender peticiones simultáneamente.

Event
- También combina procesos e hilos.
- Optimiza la gestión de conexiones persistentes (Keep-Alive), evitando ocupar innecesariamente los hilos de trabajo mientras esperan nuevas peticiones.

**Referencia:** 2.13. Módulo de monitorización: mod_status — MPM · PDF original UD2, pág. 31

---

### DES-R19-U2-103 · single

¿Qué MPM está diseñado para gestionar más eficientemente las conexiones Keep-Alive sin ocupar innecesariamente los hilos de trabajo?

A. mod_status, que sustituye a los MPM.
B. Prefork.
C. Worker sin las mejoras específicas de Event.
D. Event.

Respuesta correcta: D

**Solución razonada**

Event se basa en procesos e hilos y mejora la gestión de las conexiones persistentes.

Worker también utiliza hilos, pero Event optimiza la espera entre peticiones; Prefork utiliza procesos independientes. mod_status es un módulo de monitorización, no un MPM.

**Referencia:** 2.13. Módulo de monitorización: mod_status — MPM · PDF original UD2, pág. 31

---

### DES-R19-U2-104 · short

¿Qué diferencia existe entre Busy workers e Idle workers? Explica qué significa que haya muchos ocupados y pocos libres en una captura.

**Solución razonada**

Busy workers: están atendiendo peticiones.

Idle workers: están disponibles para atender nuevas peticiones.

Muchos ocupados y pocos libres indican un uso elevado de la capacidad en ese instante. No demuestran por sí solos una saturación permanente; debe observarse su evolución y compararse con los límites configurados.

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

**Solución razonada**

- StartServers 5: crea cinco procesos iniciales.
- MinSpareServers 5: intenta mantener al menos cinco procesos libres.
- MaxSpareServers 10: intenta no superar diez procesos libres.
- MaxRequestWorkers 150: limita los procesos que pueden atender peticiones simultáneamente en Prefork.
- MaxConnectionsPerChild 1000: renueva cada proceso después de atender 1000 conexiones.

No son límites equivalentes: regulan el arranque, la reserva, la concurrencia y la vida de los procesos.

**Referencia:** 2.13. Módulo de monitorización: mod_status — Configuración dos workers · PDF original UD2, pág. 32

---

### DES-R19-U2-106 · code

¿Qué significa el valor 0 de MaxConnectionsPerChild? ¿Se deshabilita el procesamiento de solicitudes?

```text
MaxConnectionsPerChild 0
```

**Solución razonada**

No se establece un límite de conexiones atendidas antes de sustituir el proceso por ese motivo.

El proceso puede seguir atendiendo conexiones.

El valor no desactiva el servidor, no fija el número de workers simultáneos y no significa que se permitan cero peticiones.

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

**Solución razonada**

- StartServers: procesos iniciales.
- MinSpareServers: mínimo de procesos libres que se intenta mantener.
- MaxSpareServers: máximo de procesos libres que se intenta mantener.
- MaxRequestWorkers: máximo de procesos que atienden peticiones simultáneas.
- MaxConnectionsPerChild: límite de conexiones atendidas antes de renovar un proceso (0 desactiva ese límite).

mod_status permite observar la actividad real, no sustituye a las directivas de configuración.

**Referencia:** 2.13. Módulo de monitorización: mod_status — Configuración dos workers · PDF original UD2, pág. 32

---

### DES-R19-U2-108 · short

¿En qué se diferencian Total accesses y Requests currently being processed en mod_status?

**Solución razonada**

Total accesses: acumulado de peticiones atendidas desde el arranque.

Requests currently being processed: número de peticiones atendidas en el instante de la consulta.

El primero es un contador acumulativo; el segundo, una medida instantánea.

**Referencia:** 2.13. Módulo de monitorización: mod_status — Información relevante · PDF original UD2, pág. 32

---

### DES-R19-U2-109 · single

En la columna M (modo del worker) de mod_status, ¿qué indican los estados W y _?

A. W indica la cantidad de bytes; _ indica el número de conexiones máximas.
B. W indica que está esperando una conexión; _ indica que envía una respuesta.
C. W indica un error HTTP 404; _ indica un error 403.
D. W indica que se está enviando una respuesta; _ indica que el worker espera una conexión.

Respuesta correcta: D

**Solución razonada**

El campo M refleja el estado de cada worker. W corresponde al envío de una respuesta y _ a la espera de una conexión. No son códigos HTTP ni valores de configuración.

**Referencia:** 2.13. Módulo de monitorización: mod_status — Información relevante · PDF original UD2, pág. 32

---

### DES-R19-U2-110 · short

Observa la captura de mod_status. ¿Qué información permiten identificar las columnas Client, VHost y Request? Explica por qué no representan lo mismo.

![Imagen del PDF](public/temario/r19-u2-status.png)

**Solución razonada**

Client: dirección del cliente que realiza la petición.

VHost: sitio virtual que la atiende.

Request: método HTTP, recurso solicitado y, cuando aparece, versión HTTP.

Permiten relacionar el cliente, la solicitud y el sitio. En un contenedor, 172.17.0.1 puede representar al equipo anfitrión visto desde el contenedor.

**Referencia:** 2.13. Módulo de monitorización: mod_status — Información das peticións · PDF original UD2, pág. 33

---

### DES-R19-U2-111 · code

¿Qué indica cada argumento de esta directiva y por qué se recomienda cargar únicamente los módulos necesarios?

```text
LoadModule deflate_module /usr/lib/apache2/modules/mod_deflate.so
```

**Solución razonada**

LoadModule: carga un módulo dinámico.

deflate_module: identificador del módulo.

/usr/lib/apache2/modules/mod_deflate.so: ruta de su implementación.

mod_deflate permite comprimir respuestas. Cargar solo módulos necesarios reduce funcionalidades innecesarias, consumo potencial de recursos y superficie de ataque.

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

**Solución razonada**

No. AllowOverride None impide que .htaccess aporte directivas en ese ámbito, suponiendo que no existe AllowOverrideList u otra excepción.

Require all granted: establece una regla de autorización que permite el acceso.

Deshabilitar .htaccess evita comprobaciones innecesarias y cambios locales de la configuración. No deshabilita apache2.conf.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — AllowOverride · PDF original UD2, pág. 34

---

### DES-R19-U2-113 · short

¿Para qué sirve un fichero .htaccess y qué determina si Apache permite utilizarlo?

**Solución razonada**

Es un fichero de configuración local colocado en el directorio donde se desean aplicar reglas, que pueden afectar también a sus descendientes.

AllowOverride determina qué categorías de directivas se permiten; con None no se autorizan esas categorías.

El administrador controla el alcance de las modificaciones locales.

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

**Solución razonada**

.htaccess de /var/www/html: puede afectar al directorio raíz y a sus descendientes, incluidos privada e imaxes.

.htaccess de privada/: puede afectar a ese directorio y sus descendientes, no a imaxes ni a index.php del directorio padre.

Las directivas concretas pueden combinarse o sustituirse según su tipo y los permisos de configuración.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Ficheiros .htaccess · PDF original UD2, pág. 35

---

### DES-R19-U2-115 · match

Relaciona cada categoría de AllowOverride con el tipo de configuración que permite delegar a un archivo .htaccess.

Relaciones correctas:
- AuthConfig → Autenticación y autorización
- FileInfo → Redirecciones y documentos de error
- Indexes → Configuración del listado y archivos de inicio de directorios
- Options → Opciones de funcionamiento del directorio

**Solución razonada**

AuthConfig: autenticación y autorización.

FileInfo: entre otras, redirecciones y documentos de error.

Indexes: directivas relativas a índices de directorios.

Options: autoriza la directiva Options para modificar el funcionamiento de los directorios.

Solo se pueden usar directivas admitidas en .htaccess y autorizadas por el administrador.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Ficheiros .htaccess · PDF original UD2, pág. 35

---

### DES-R19-U2-116 · code

Solo se desea permitir que .htaccess configure autenticación y autorización. ¿Qué categoría del bloque sobra si no se necesitan redirecciones ni documentos de error?

```text
<Directory /var/www/html>
    AllowOverride AuthConfig FileInfo
</Directory>
```

**Solución razonada**

FileInfo sobra para ese objetivo, porque permite, entre otras, directivas relacionadas con redirecciones y documentos de error.

AuthConfig es la categoría relacionada con autenticación y autorización.

Limitar las categorías reduce las modificaciones que puede introducir un fichero local.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — AllowOverride · PDF original UD2, pág. 36

---

### DES-R19-U2-117 · single

AllowOverride All permite colocar cualquier directiva de Apache dentro de un fichero .htaccess, incluso si solo se admite en contexto global.

A. Verdadero
B. Falso

Respuesta correcta: B

**Solución razonada**

All permite las categorías de directivas admitidas en .htaccess.

No convierte todas las directivas globales en directivas válidas en ese contexto.

Deben respetarse tanto el contexto de la directiva como la autorización del administrador.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — AllowOverride · PDF original UD2, pág. 36

---

### DES-R19-U2-118 · develop

El servidor llega al límite indicado. ¿Qué ocurre con nuevas peticiones y por qué aumentar el límite sin tener en cuenta la memoria podría empeorar el rendimiento?

```text
MaxRequestWorkers 150
```

**Solución razonada**

MaxRequestWorkers 150: limita a 150 las peticiones que Apache puede atender simultáneamente en la configuración indicada.

Al alcanzar el límite: las solicitudes nuevas deben esperar si hay capacidad de cola disponible.

Un valor demasiado alto puede agotar la memoria y empeorar el rendimiento; uno demasiado bajo limita la concurrencia. Hay que considerar el MPM y el consumo de cada proceso o hilo.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — MaxRequestWorkers · PDF original UD2, pág. 36

---

### DES-R19-U2-119 · short

¿Por qué no existe un valor universalmente óptimo para MaxRequestWorkers? ¿Qué antigua directiva sustituye en Apache 2.4?

**Solución razonada**

El valor adecuado depende de la memoria disponible, del consumo de procesos o hilos, del MPM y de la carga.

Un valor insuficiente limita la concurrencia; uno excesivo puede agotar recursos.

En Apache 2.4 sustituye a la antigua directiva MaxClients.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — MaxRequestWorkers · PDF original UD2, pág. 36

---

### DES-R19-U2-120 · code

Explica qué efecto tiene esta configuración cuando un navegador solicita varios recursos y qué representa exactamente el número 5.

```text
KeepAlive On
KeepAliveTimeout 5
```

**Solución razonada**

KeepAlive On: permite reutilizar una conexión TCP para varias peticiones HTTP.

KeepAliveTimeout 5: espera hasta cinco segundos la siguiente petición antes de cerrar una conexión persistente.

No es el tiempo máximo de ejecución de una petición. La reutilización evita establecer una conexión TCP nueva para cada recurso.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Conexións persistentes · PDF original UD2, pág. 37

---

### DES-R19-U2-121 · code

¿Qué cambia al pasar de KeepAlive On a Off? ¿Tiene sentido interpretar KeepAliveTimeout como el tiempo máximo de respuesta?

```text
KeepAlive Off
KeepAliveTimeout 20
```

**Solución razonada**

Con KeepAlive Off se deshabilita la reutilización persistente de las conexiones HTTP en el modelo del temario.

KeepAliveTimeout regula la espera de la siguiente petición cuando se permiten conexiones persistentes; no es el tiempo máximo para generar una respuesta.

En este ejemplo no se aprovecha esa espera persistente.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Conexións persistentes · PDF original UD2, pág. 37

---

### DES-R19-U2-122 · short

¿Qué ventaja tienen las conexiones persistentes y qué inconveniente puede producir un KeepAliveTimeout excesivamente alto?

**Solución razonada**

Permiten realizar varias peticiones sobre una misma conexión TCP, evitando establecer una conexión nueva para cada imagen, hoja de estilo u otro recurso.

Un tiempo de espera excesivo puede mantener recursos del servidor ocupados cuando no hay peticiones activas, especialmente según el MPM empleado.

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

**Solución razonada**

Tipos de contenido: HTML, texto plano, CSS, JavaScript y JSON.

Módulo: mod_deflate, que permite aplicar compresión a la respuesta.

IfModule: aplica la configuración si el módulo está cargado. La respuesta se comprime cuando corresponde según la negociación HTTP.

JPEG y PNG no aparecen en este bloque; normalmente ya están comprimidos.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Compresión · PDF original UD2, pág. 37

---

### DES-R19-U2-124 · short

Explica la negociación de compresión HTTP indicando qué cabecera envía el navegador y cuál utiliza Apache para identificar una respuesta comprimida.

**Solución razonada**

Accept-Encoding: el navegador indica las codificaciones de contenido que admite.

Content-Encoding: Apache indica la codificación aplicada a la respuesta, por ejemplo gzip si corresponde.

La compresión reduce la cantidad de datos transmitidos; no los cifra.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Compresión · PDF original UD2, pág. 37

---

### DES-R19-U2-125 · single

¿Qué grupo de recursos HTTP suele beneficiarse especialmente de la compresión Gzip?

A. JPEG, PNG y ZIP en todos los casos.
B. Solo certificados digitales y claves privadas.
C. HTML, CSS, texto plano y JSON.
D. Únicamente recursos que el navegador ya tiene almacenados en caché.

Respuesta correcta: C

**Solución razonada**

Los recursos de texto suelen ofrecer buenas posibilidades de compresión.

JPEG, PNG y ZIP normalmente ya están comprimidos, por lo que recomprimirlos no suele aportar la misma ventaja.

La compresión es diferente de la caché.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Compresión · PDF original UD2, pág. 37

---

### DES-R19-U2-126 · short

¿Qué objetivo tiene la caché HTTP y en qué lugares pueden almacenarse las copias de los recursos?

**Solución razonada**

La caché conserva temporalmente copias de recursos para evitar descargarlos de nuevo en cada petición cuando se pueden reutilizar.

Puede existir en el navegador, en un proxy intermediario o en el propio servidor.

Así se reducen solicitudes y transferencia de datos. La duración debe ajustarse a la frecuencia con la que cambia cada recurso.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Caché HTTP · PDF original UD2, pág. 38

---

### DES-R19-U2-127 · match

Relaciona los módulos con su función respecto a la caché y las cabeceras HTTP.

Relaciones correctas:
- mod_expires → Establecer el tiempo durante el que los recursos pueden conservarse en caché
- mod_headers → Añadir o modificar cabeceras HTTP
- mod_cache → Proporcionar mecanismos de caché en el servidor

**Solución razonada**

mod_expires: establece tiempos de validez de los recursos en caché.

mod_headers: añade o modifica cabeceras HTTP, incluidas las relativas a la caché.

mod_cache: proporciona mecanismos de caché en el servidor.

Son funcionalidades complementarias, no tres nombres para el mismo módulo.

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

**Solución razonada**

Condición: mod_expires debe estar cargado. ExpiresActive On activa la información de expiración.

Tipos MIME: image/jpeg e image/png.

Vigencia: un mes desde el acceso.

No se aplica automáticamente a otros tipos MIME ni garantiza que las imágenes se almacenen durante todo el mes.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Caché HTTP · PDF original UD2, pág. 38

---

### DES-R19-U2-129 · single

¿Por qué no conviene utilizar indiscriminadamente un tiempo de caché de un mes para recursos que se modifican varias veces al día?

A. Porque establecer un tiempo de validez impide configurar HTTPS.
B. Porque la caché fuerza a descargar los recursos en cada petición.
C. Porque la caché solo admite recursos que nunca se modifican.
D. Porque el cliente podría seguir utilizando una copia válida en caché aunque el recurso del servidor haya cambiado.

Respuesta correcta: D

**Solución razonada**

Una política de caché muy larga puede provocar que se reutilice contenido desactualizado. El tiempo debe adaptarse al ritmo de cambios y a las necesidades del recurso. La caché no impide configurar HTTPS.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Caché HTTP · PDF original UD2, pág. 38

---

### DES-R19-U2-130 · code

Una aplicación recibe formularios con archivos. ¿Qué parte de la petición limita este bloque, en qué unidad y a qué tamaño equivale el valor?

```text
<Directory /var/www/html>
    LimitRequestBody 1048576
</Directory>
```

**Solución razonada**

Parte limitada: cuerpo de la petición HTTP en el directorio indicado.

Unidad: bytes. 1048576 bytes equivalen a 1 MiB (1024 × 1024).

El cuerpo incluye los datos del formulario y su codificación, no solo los bytes del archivo. No limita el número de peticiones simultáneas ni el tamaño de la respuesta.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — LimitRequestBody · PDF original UD2, pág. 38

---

### DES-R19-U2-131 · single

¿Qué directiva utilizarías para limitar el tamaño del cuerpo de una petición, sin modificar el número de peticiones simultáneas?

A. MaxRequestWorkers.
B. KeepAliveTimeout.
C. ExpiresByType.
D. LimitRequestBody.

Respuesta correcta: D

**Solución razonada**

LimitRequestBody establece un límite en bytes para el cuerpo de la petición.

MaxRequestWorkers controla la concurrencia; KeepAliveTimeout regula la espera de la siguiente petición persistente; ExpiresByType configura tiempos de caché.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — LimitRequestBody · PDF original UD2, pág. 38

---

### DES-R19-U2-132 · develop

Un administrador quiere proteger un servidor Apache que recibe credenciales de usuarios. Explica cuatro medidas de seguridad complementarias e indica qué riesgo reduce cada una.

**Solución razonada**

HTTPS: cifra el tráfico y protege las credenciales durante el transporte.

Firewall: restringe las conexiones y deja expuestos solo los puertos necesarios.

Actualizaciones: corrigen vulnerabilidades del servidor, módulos y sistema operativo.

Registros y monitorización: ayudan a detectar errores y actividad sospechosa.

Deben combinarse con permisos, autenticación y autorización adecuados; ninguna sustituye a las demás.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Outras medidas · PDF original UD2, pág. 39

---

### DES-R19-U2-133 · multi

¿Qué medidas contribuyen a mejorar la seguridad de un servidor Apache? Selecciona todas las correctas.

A. Supervisar registros y actividad para detectar problemas.
B. Permitir acceso a todos los directorios para evitar errores 403.
C. Utilizar HTTPS para las comunicaciones que contienen credenciales.
D. Habilitar todos los módulos disponibles aunque no se necesiten.
E. Restringir los puertos expuestos mediante un firewall.
F. Mantener Apache, sus módulos y el sistema operativo actualizados.

Respuesta correcta: A, C, E, F

**Solución razonada**

Actualizaciones, firewall, HTTPS y supervisión cubren riesgos diferentes.

Los módulos innecesarios aumentan la superficie de ataque y las reglas de acceso deben conceder únicamente los permisos que sean necesarios.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Outras medidas · PDF original UD2, pág. 39

---

### DES-R19-U2-134 · develop

Apache y LDAP se ejecutan en el mismo contenedor. Interpreta el protocolo, la dirección y el puerto de AuthLDAPURL. ¿Por qué se utiliza 127.0.0.1?

```text
AuthLDAPURL "ldap://127.0.0.1:389/ou=usuarios,dc=empresa,dc=test?uid?sub?(objectClass=inetOrgPerson)"
```

**Solución razonada**

ldap://: protocolo LDAP.

127.0.0.1: dirección de loopback del entorno donde se ejecuta Apache. Se usa porque ambos servicios están en el mismo contenedor.

389: puerto convencional LDAP.

LDAPS: utiliza TLS implícito, normalmente en el puerto 636. El prefijo ldap:// no garantiza que la conexión esté cifrada.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — AuthLDAPURL e enderezo · PDF original UD2, pág. 39

---

### DES-R19-U2-135 · short

Diferencia el puerto habitual de LDAP del de LDAPS e indica a qué componente se refiere el puerto de AuthLDAPURL.

**Solución razonada**

LDAP: puerto habitual 389.

LDAPS con TLS implícito: puerto habitual 636.

En AuthLDAPURL, el puerto identifica el servicio de directorio con el que se comunica Apache, no el puerto HTTP/HTTPS que utiliza el navegador.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — AuthLDAPURL e enderezo · PDF original UD2, pág. 39

---

### DES-R19-U2-136 · develop

Identifica la unidad organizativa, los componentes del dominio y la base de búsqueda de esta configuración. Escribe el DN de alumno2 si su entrada está directamente bajo esa unidad.

```text
ou=usuarios,dc=empresa,dc=test
```

**Solución razonada**

ou=usuarios: unidad organizativa usuarios.

dc=empresa y dc=test: componentes del dominio empresa.test.

Base de búsqueda: ou=usuarios,dc=empresa,dc=test.

DN de alumno2:
uid=alumno2,ou=usuarios,dc=empresa,dc=test

El DN identifica la posición de una entrada en la jerarquía.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Localización dos usuarios · PDF original UD2, pág. 40

---

### DES-R19-U2-137 · match

Relaciona los componentes ou, dc, uid y DN de un directorio LDAP con su significado.

Relaciones correctas:
- ou → Unidad organizativa
- dc → Componente del dominio
- uid → Atributo que identifica el nombre de usuario en el ejemplo
- DN → Nombre distinguido que identifica una entrada

**Solución razonada**

ou: unidad organizativa.

dc: componente del dominio.

uid: atributo utilizado en este caso para localizar el nombre de usuario.

DN: nombre distinguido, identifica una entrada por su posición completa en el directorio.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Localización dos usuarios · PDF original UD2, pág. 40

---

### DES-R19-U2-138 · develop

El usuario alumno1 está directamente bajo ou=usuarios y alumno2 bajo una unidad organizativa hija de usuarios. Si ambos cumplen el filtro y sus uid coinciden con los respectivos nombres buscados, ¿cuál puede localizarse con one y cuál con sub?

```text
AuthLDAPURL "ldap://127.0.0.1:389/ou=usuarios,dc=empresa,dc=test?uid?one?(objectClass=inetOrgPerson)"
```

**Solución razonada**

one: busca solo en el nivel inmediatamente inferior a la base; localiza alumno1, pero no alumno2 si está en una unidad más profunda.

sub: incluye la base y todos sus descendientes; puede localizar a ambos.

El uid y el filtro deben coincidir igualmente.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Ámbito da busca e filtro · PDF original UD2, pág. 40

---

### DES-R19-U2-139 · single

¿Qué ámbito de búsqueda LDAP limita la consulta exclusivamente a la propia entrada que constituye la base?

A. sub.
B. uid.
C. one.
D. base.

Respuesta correcta: D

**Solución razonada**

base: incluye únicamente la entrada base.

one: incluye las entradas del nivel inmediatamente inferior.

sub: incluye la base y todos sus descendientes.

uid es el atributo empleado para buscar el nombre de usuario, no un ámbito de búsqueda.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Ámbito da busca e filtro · PDF original UD2, pág. 40

---

### DES-R19-U2-140 · develop

En el fragmento siguiente, ¿qué función desempeñan uid y (objectClass=inetOrgPerson)? ¿Qué ocurre si una entrada coincide con el nombre de usuario, pero no pertenece a esa clase?

```text
?uid?sub?(objectClass=inetOrgPerson)
```

**Solución razonada**

uid: atributo que Apache utiliza para buscar el nombre de usuario.

sub: ámbito que incluye la base y todos sus descendientes.

objectClass=inetOrgPerson: filtro que limita los resultados a las entradas de esa clase.

Una entrada con uid coincidente pero que no cumple el filtro queda excluida de los resultados.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Ámbito da busca e filtro · PDF original UD2, pág. 40

---

### DES-R19-U2-141 · develop

¿Qué identidad describe AuthLDAPBindDN y a quién corresponde AuthLDAPBindPassword? ¿Son necesariamente las credenciales del usuario que abre la web?

```text
AuthLDAPBindDN "cn=apache-reader,ou=usuarios,dc=empresa,dc=test"
AuthLDAPBindPassword "<contraseña de la cuenta de consulta>"
```

**Solución razonada**

AuthLDAPBindDN: identifica la cuenta de consulta apache-reader.

AuthLDAPBindPassword: contiene la contraseña de esa cuenta.

No son las credenciales del usuario que intenta acceder a la web. Apache utiliza la cuenta de consulta para localizar la entrada del usuario y después comprueba mediante LDAP la contraseña que este ha introducido.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Conta de consulta · PDF original UD2, pág. 41

---

### DES-R19-U2-142 · short

Apache utiliza la cuenta apache-reader para consultar LDAP y alumno1 intenta iniciar sesión en una web protegida. ¿Qué función tiene cada cuenta y por qué no son intercambiables?

**Solución razonada**

apache-reader: cuenta de servicio utilizada por Apache para consultar el directorio y localizar la entrada del usuario.

alumno1: usuario que introduce sus propias credenciales para acceder a la web.

La contraseña de apache-reader no sustituye a la de alumno1: una permite consultar el directorio y la otra se utiliza para autenticar al usuario.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Conta de consulta · PDF original UD2, pág. 41

---

### DES-R19-U2-143 · develop

Describe el proceso desde que el navegador envía credenciales HTTP Basic hasta que Apache consulta LDAP y verifica al usuario. Explica el papel de AuthLDAPURL, AuthLDAPBindDN y AuthLDAPBindPassword.

**Solución razonada**

1. El navegador envía las credenciales HTTP Basic a Apache (HTTPS protege el transporte).

2. AuthLDAPURL establece la dirección del servidor LDAP y la base, atributo, ámbito y filtro de búsqueda.

3. Apache utiliza AuthLDAPBindDN y AuthLDAPBindPassword para consultar el directorio con su cuenta de servicio y localizar la entrada del usuario.

4. Apache verifica mediante LDAP las credenciales del usuario que intenta entrar.

5. Las reglas de autorización deciden si esa identidad puede acceder.

El navegador no se conecta directamente a LDAP.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Resumo da configuración · PDF original UD2, págs. 39-42

---

### DES-R19-U2-144 · multi

¿Qué afirmaciones sobre AuthLDAPURL, el ámbito de búsqueda y las credenciales de consulta de Apache en LDAP son correctas? Selecciona todas las correctas.

A. La cuenta apache-reader representa necesariamente a todos los usuarios que inician sesión.
B. El parámetro sub significa que se consulta exclusivamente la entrada base.
C. AuthLDAPURL indica dónde y cómo localizar los usuarios.
D. AuthLDAPBindPassword debe protegerse porque contiene la contraseña de dicha cuenta.
E. AuthLDAPBindDN identifica la cuenta de consulta de Apache.

Respuesta correcta: C, D, E

**Solución razonada**

AuthLDAPURL: indica dónde y cómo buscar usuarios.

AuthLDAPBindDN y AuthLDAPBindPassword: identifican la cuenta de consulta de Apache y su contraseña, que debe protegerse.

sub: incluye la propia base y todos sus descendientes, no solo la base.

apache-reader no representa necesariamente a quienes inician sesión; cada usuario tiene su propia identidad y credenciales.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Resumo da configuración · PDF original UD2, págs. 39-42

---

### DES-R19-U2-145 · short

Completa el nombre de la directiva: ______ index.html index.php. Debe buscar primero index.html al solicitar un directorio.

**Solución razonada**

DirectoryIndex. Esta directiva establece los nombres y el orden de búsqueda de los recursos de inicio. Si no existe index.html, Apache intenta localizar index.php.

**Referencia:** 2.4. Directivas de configuración básicas — Localización e presentación do contido · PDF original UD2, pág. 8

---

### DES-R19-U2-146 · short

Completa la ruta del fichero de Ubuntu que contiene habitualmente las directivas Listen: /etc/apache2/________.

**Solución razonada**

ports.conf. El fichero /etc/apache2/ports.conf contiene la configuración de los puertos en los que Apache escucha. No es el archivo del sitio virtual por defecto.

**Referencia:** 2.2. Ficheiros de configuración de Apache — Directorio de configuración · PDF original UD2, pág. 6

---

### DES-R19-U2-147 · short

En un LogFormat de Apache, ¿qué especificador registra el código de estado HTTP final enviado al cliente?

**Solución razonada**

%>s. Este especificador registra el estado final de la respuesta, por ejemplo 200, 401 o 404. Se diferencia de %r, que contiene la línea de petición HTTP.

**Referencia:** 2.12. Xestión de rexistros (logs) — Campos do formato combined · PDF original UD2, pág. 30

---

### DES-R19-U2-148 · short

Completa la directiva de Prefork que establece el mínimo de procesos libres que se intenta mantener: ______ 5.

**Solución razonada**

MinSpareServers. Establece el mínimo de procesos libres que Apache intenta mantener disponibles para nuevas peticiones; no determina el número de procesos iniciales ni la capacidad máxima.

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

**Solución razonada**

No por el mero hecho de desactivar Indexes. Apache encuentra index.html y puede entregarlo porque no necesita generar un listado automático.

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

**Solución razonada**

Se puede generar y mostrar el listado automático de archivos porque Indexes está habilitado y la regla de autorización permite el acceso.

Si se sustituyera +Indexes por -Indexes, no se generaría el listado.

La disponibilidad del listado y la autorización son condiciones distintas.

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

**Solución razonada**

No.

Require all denied deniega el acceso a los recursos seleccionados.

Aunque Indexes esté habilitado, la autorización impide obtener tanto el listado como los archivos individuales.

Options regula una funcionalidad del directorio, no concede permisos de acceso.

**Referencia:** 2.5. Directivas de bloque — Directory · PDF original UD2, pág. 10

---

### DES-R19-U2-152 · code

Se quiere impedir la descarga de copias .bak y .old, pero no bloquear un archivo manual.old.pdf. ¿Cumple el patrón ese objetivo?

```text
<FilesMatch "\.(bak|old)$">
    Require all denied
</FilesMatch>
```

**Solución razonada**

Sí, porque el símbolo $ exige que .bak o .old estén al final del nombre. manual.old.pdf acaba en .pdf y no coincide. manual.old sí coincide y queda denegado por la regla.

El criterio es el nombre del archivo dentro del ámbito configurado.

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

**Solución razonada**

web1.test: puede mostrar el listado porque Options +Indexes lo permite y Require all granted autoriza el acceso.

web2.test: no genera el listado debido a Options -Indexes; sin índice, puede devolver 403.

Los bloques son específicos de sus respectivos VirtualHosts aunque compartan ruta física. Los archivos individuales siguen siendo accesibles si los permisos lo permiten.

**Referencia:** 2.7. Exemplo de contexto da directiva · PDF original UD2, págs. 13-17

---

### DES-R19-U2-154 · match

Relaciona los proveedores de autenticación HTTP Basic basados en fichero local y LDAP con los módulos que implementan Basic y el proveedor de credenciales en cada caso.

Relaciones correctas:
- Fichero local → mod_auth_basic y mod_authn_file
- LDAP → mod_auth_basic y mod_authnz_ldap

**Solución razonada**

Fichero local: mod_auth_basic implementa HTTP Basic; mod_authn_file verifica las credenciales en un fichero.

LDAP: mod_auth_basic implementa el mismo mecanismo; mod_authnz_ldap integra la verificación con LDAP.

El navegador utiliza Authorization en ambos casos: cambia la fuente de verificación, no el mecanismo HTTP Basic.

**Referencia:** 2.11. Autenticación e control de acceso — HTTP Basic · PDF original UD2, pág. 25

---

### DES-R19-U2-155 · single

Un administrador cambia Require valid-user por Require user ana pero conserva AuthBasicProvider file. ¿Qué cambia?

A. Todos los usuarios válidos conservan acceso, pero cambia el nombre de la zona.
B. La autorización pasa a exigir la identidad ana; la verificación de las credenciales sigue utilizando el fichero.
C. Apache deja de comprobar contraseñas porque conoce el nombre de Ana.
D. El servidor deja de usar HTTP Basic y pasa automáticamente a LDAP.

Respuesta correcta: B

**Solución razonada**

Require establece quién satisface el acceso y AuthBasicProvider selecciona la fuente de autenticación. Cambiar la condición de autorización no cambia el proveedor de credenciales.

**Referencia:** 2.11. Autenticación e control de acceso — Directivas de autorización: Require · PDF original UD2, pág. 27

---

### DES-R19-U2-156 · code

El registro siguiente está en formato combined. ¿Qué significan los dos guiones después de la IP y qué indica 404?

```text
192.168.1.30 - - [28/Nov/2026:13:00:00 +0100] "GET /noexiste.html HTTP/1.1" 404 560 "-" "Mozilla/5.0"
```

**Solución razonada**

Primer guion (%l): no consta identidad obtenida mediante identd.

Segundo guion (%u): no consta un usuario autenticado en el registro.

404: el servidor no ha encontrado el recurso solicitado.

Los guiones no prueban que se haya producido un intento de autenticación.

**Referencia:** 2.12. Xestión de rexistros (logs) — Campos do formato combined · PDF original UD2, pág. 30

---

### DES-R19-U2-157 · code

Apache usa Prefork y muestra dos procesos libres. ¿Qué directiva del ejemplo indica que se intentará aumentar esa reserva? ¿Qué diferencia hay con el máximo de procesos libres?

```text
MinSpareServers 5
MaxSpareServers 10
```

**Solución razonada**

MinSpareServers 5: intenta mantener al menos cinco procesos libres. Si hay dos, la reserva es inferior al mínimo.

MaxSpareServers 10: indica el máximo de procesos libres que se intenta mantener, no la capacidad total simultánea.

La creación de procesos también depende de los límites de configuración y de los recursos disponibles.

**Referencia:** 2.13. Módulo de monitorización: mod_status — Configuración dos workers · PDF original UD2, pág. 32

---

### DES-R19-U2-158 · code

Suponiendo que mod_expires está cargado y no hay otras reglas de expiración, ¿recibe una respuesta JSON el mismo tiempo de validez que una imagen PNG con esta configuración?

```text
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType image/png "access plus 1 month"
    ExpiresByType application/json "access plus 1 day"
</IfModule>
```

**Solución razonada**

PNG: vigencia de un mes desde el acceso.

JSON: vigencia de un día desde el acceso.

ExpiresByType aplica políticas distintas según el tipo MIME; no fija el mismo plazo para todos los recursos.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — Caché HTTP · PDF original UD2, pág. 38

---

### DES-R19-U2-159 · code

El cuerpo de una petición mide 1200000 bytes y el de otra mide 800000 bytes. ¿Cuál supera el límite de la configuración? ¿Significa que la otra se aceptará necesariamente?

```text
LimitRequestBody 1048576
```

**Solución razonada**

1200000 bytes: supera el límite de 1048576 bytes (1 MiB).

800000 bytes: no lo supera.

La segunda solicitud cumple esta restricción, pero puede incumplir otras condiciones de acceso o validación. LimitRequestBody se aplica al cuerpo completo de la petición.

**Referencia:** 2.14. Directivas de seguridade e optimización de Apache — LimitRequestBody · PDF original UD2, pág. 38

---

### DES-R19-U2-160 · code

La base de búsqueda es una unidad organizativa y los usuarios están en entradas hijas. Si se sustituye sub por base, ¿se buscarán todavía esos usuarios?

```text
AuthLDAPURL "ldap://127.0.0.1:389/ou=usuarios,dc=empresa,dc=test?uid?base?(objectClass=inetOrgPerson)"
```

**Solución razonada**

base: limita la búsqueda a la entrada ou=usuarios,dc=empresa,dc=test. No incluye a los usuarios situados en entradas hijas.

one: busca solo en el nivel inmediatamente inferior a la base.

sub: busca en la base y todos sus descendientes.

Con base no se encontrarán los usuarios de las entradas hijas.

**Referencia:** 2.15. Configuración do LDAP na Tarefa02.3 — Ámbito da busca e filtro · PDF original UD2, pág. 40

---
