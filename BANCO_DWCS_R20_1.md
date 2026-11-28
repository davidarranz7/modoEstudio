# Banco teórico DWCS — R20.1

## DWCS-R20-U1-001 · short

**¿Qué innovación de ARPANET permitió que la comunicación no dependiera de un único recorrido fijo entre equipos?**

**Solución:** La conmutación de paquetes: la información se divide en paquetes que pueden circular por la red. Los apuntes relacionan este diseño con una red descentralizada y resistente; ARPANET fue un precursor de Internet.

**Fuente:** 1. Fundamentos de las aplicaciones web · PDF original UD1, págs. 1-2

---

## DWCS-R20-U1-002 · single

**¿Cuál es la relación correcta entre IETF, RFC y W3C?**

1. W3C publica los RFC de transporte e IETF define exclusivamente HTML.
2. IETF administra los dominios DNS y W3C proporciona direcciones IP.
3. IETF desarrolla estándares de Internet documentados, entre otros medios, mediante RFC; W3C trabaja en estándares web.
4. RFC es un protocolo de transporte que ambas organizaciones ejecutan.

Opciones correctas: 3

**Solución:** IETF desarrolla estándares abiertos de Internet y los RFC son documentos técnicos. W3C se centra en estándares de la Web, como HTML y CSS. Un RFC no es un protocolo por sí mismo.

**Fuente:** 1. Fundamentos de las aplicaciones web · PDF original UD1, pág. 2

---

## DWCS-R20-U1-003 · short

**¿Qué problema resuelve DNS cuando escribimos un nombre de dominio en el navegador?**

**Solución:** DNS permite resolver nombres de dominio legibles, como edu.xunta.gal, a direcciones IP. Así el usuario no necesita recordar la dirección numérica del equipo al que quiere acceder.

**Fuente:** 1. Fundamentos de las aplicaciones web · PDF original UD1, pág. 2

---

## DWCS-R20-U1-004 · match

**Relaciona cada tecnología de la WWW con su función.**

- HTML → Estructurar el contenido
- URL → Identificar y localizar recursos
- HTTP/HTTPS → Intercambiar peticiones y respuestas
- Navegador → Interpretar y mostrar los contenidos

**Solución:** HTML describe la estructura; la URL localiza el recurso; HTTP/HTTPS permite intercambiar información y el navegador interpreta el resultado para el usuario. Ninguna de estas funciones sustituye a las otras.

**Fuente:** 1. Fundamentos de las aplicaciones web · PDF original UD1, pág. 2

---

## DWCS-R20-U1-005 · develop

**Describe las cuatro capas del modelo TCP/IP y señala un protocolo o tecnología de ejemplo para cada una.**

**Solución:** Aplicación: servicios utilizados por las aplicaciones, como HTTP o SMTP. Transporte: comunicación entre extremos, mediante TCP o UDP. Internet: direccionamiento y encaminamiento de paquetes con IP. Acceso a la red: transmisión por la red local y acceso al medio, por ejemplo Ethernet o Wi-Fi. Cada capa resuelve una responsabilidad distinta.

**Fuente:** 1. Fundamentos de las aplicaciones web · PDF original UD1, págs. 2-3

---

## DWCS-R20-U1-006 · single

**Una aplicación necesita que los datos lleguen completos y en orden. ¿Qué característica del transporte TCP justifica elegirlo frente a UDP?**

1. TCP evita la necesidad de direccionar paquetes mediante IP.
2. TCP delega el orden de los paquetes únicamente en DNS.
3. UDP confirma automáticamente la llegada de todos los datagramas.
4. TCP establece una conexión y utiliza mecanismos de control de errores y retransmisión.

Opciones correctas: 4

**Solución:** TCP ofrece un flujo fiable y ordenado mediante mecanismos de control y retransmisión. UDP envía datagramas sin garantizar entrega ni orden; puede ser apropiado cuando se prioriza la baja latencia.

**Fuente:** 1. Fundamentos de las aplicaciones web · PDF original UD1, pág. 3

---

## DWCS-R20-U1-007 · match

**Relaciona los protocolos de los apuntes con su finalidad.**

- NTP → Sincronizar relojes de equipos
- LDAP → Consultar un directorio centralizado
- SSH → Administración remota segura
- NFS → Acceso remoto a archivos como si fueran locales

**Solución:** NTP sincroniza la hora; LDAP trabaja con entradas de un directorio; SSH cifra la comunicación para acceso remoto y NFS comparte archivos a través de la red.

**Fuente:** 1. Fundamentos de las aplicaciones web · PDF original UD1, pág. 4

---

## DWCS-R20-U1-008 · match

**Relaciona los mecanismos de comunicación con su función principal.**

- BitTorrent → Distribuir partes de archivos entre pares
- IRC → Comunicar usuarios mediante canales de chat
- RPC → Invocar procedimientos en otra máquina
- HTTP → Solicitar y entregar recursos web

**Solución:** BitTorrent distribuye archivos mediante P2P; IRC ofrece comunicación por canales; RPC permite invocar procedimientos remotos y HTTP es el protocolo de intercambio de recursos web.

**Fuente:** 1. Fundamentos de las aplicaciones web · PDF original UD1, pág. 4

---

## DWCS-R20-U1-009 · develop

**Compara un cliente pesado (thick client) con una arquitectura de cliente ligero (thin client). ¿Dónde se concentra el procesamiento en cada caso?**

**Solución:** En un cliente pesado gran parte del procesamiento y la lógica se ejecutan en el equipo del usuario; el servidor puede aportar datos o almacenamiento. En un cliente ligero la mayor parte de la lógica y la gestión de datos recaen en el servidor y el cliente se centra en presentar la interfaz y enviar peticiones. La distinción depende del reparto de responsabilidades, no de si la aplicación tiene una interfaz gráfica.

**Fuente:** 1. Fundamentos de las aplicaciones web · PDF original UD1, pág. 5

---

## DWCS-R20-U1-010 · single

**Una aplicación realiza casi todos sus cálculos en el equipo del usuario y solo consulta el servidor para guardar datos. ¿Cómo se clasifica según el reparto del procesamiento?**

1. Servidor de aplicaciones sin cliente.
2. Cliente pesado.
3. Cliente ligero con servidor pesado.
4. Web estática necesariamente.

Opciones correctas: 2

**Solución:** Es un cliente pesado porque la mayor parte del procesamiento ocurre en el cliente. La clasificación no determina por sí sola si el contenido web es estático o dinámico.

**Fuente:** 1. Fundamentos de las aplicaciones web · PDF original UD1, pág. 5

---

## DWCS-R20-U1-011 · develop

**Explica el recorrido de una petición en una web estática y en una web dinámica, indicando qué componente construye la respuesta y cuándo podría intervenir una base de datos.**

**Solución:** En una web estática el servidor web recupera un recurso ya existente, como un fichero HTML, y lo entrega al navegador, que lo interpreta. En una web dinámica el servidor puede delegar la petición a un componente de aplicación que ejecuta lógica, consulta datos si los necesita y genera la respuesta. El navegador recibe e interpreta el resultado. Una base de datos es frecuente, pero no imprescindible para generar contenido dinámico.

**Fuente:** 2. Web estática vs web dinámica · PDF original UD1, pág. 6

---

## DWCS-R20-U1-012 · multi

**¿Qué situaciones requieren generación dinámica de una respuesta en el servidor? Selecciona todas las correctas.**

1. Generar una ficha con los datos actuales de un producto consultados al recibir la petición.
2. Entregar una imagen fija del sistema de archivos.
3. Entregar un archivo HTML almacenado sin procesarlo.
4. Calcular el importe de un pedido a partir de los datos enviados por el usuario.

Opciones correctas: 1, 4

**Solución:** Las dos primeras situaciones requieren procesar datos específicos de la petición y generar contenido. Entregar recursos previamente almacenados sin procesarlos es el caso estático.

**Fuente:** 2. Web estática vs web dinámica · PDF original UD1, pág. 6

---

## DWCS-R20-U1-013 · short

**Indica dos ventajas de generar páginas dinámicamente cuando una tienda cambia sus precios con frecuencia.**

**Solución:** Puede consultar los precios actualizados al recibir una petición y generar una ficha adaptada al producto o al usuario. Evita tener que editar manualmente un documento HTML separado por cada cambio. Estas ventajas se deducen del modelo de generación de respuestas explicado en los apuntes.

**Fuente:** 2. Web estática vs web dinámica · PDF original UD1, pág. 6

---

## DWCS-R20-U1-014 · single

**Una respuesta web dinámica necesita consultar una base de datos en todas las peticiones. ¿Verdadero o falso?**

1. Verdadero
2. Falso

Opciones correctas: 2

**Solución:** Falso. El componente de aplicación puede consultar una base de datos, pero también puede construir una respuesta a partir de parámetros, cálculos u otros datos. Lo esencial es que el contenido se genera mediante procesamiento, no que exista una base de datos.

**Fuente:** 2. Web estática vs web dinámica · PDF original UD1, pág. 6

---

## DWCS-R20-U1-040 · develop

**Observa los esquemas A y B. ¿Qué arquitectura representa cada uno y por qué el segundo incorpora componentes adicionales?**

![Figura del temario](public/temario/dwcs-r20-arquitecturas.png)

**Solución:** El esquema A representa la web estática: el cliente solicita un recurso y el servidor web lo devuelve. El esquema B muestra la web dinámica: el servidor web puede delegar en un componente de aplicación que procesa la petición y consulta una base de datos antes de construir la respuesta. El navegador recibe el resultado en ambos casos, pero en B existe procesamiento de aplicación del lado servidor.

**Fuente:** 2. Web estática vs web dinámica · PDF original UD1, pág. 6

---

## DWCS-R20-U1-042 · multi

**¿Qué ventajas ofrece una página generada dinámicamente a partir de datos del servidor? Selecciona todas las correctas.**

1. Eliminar la necesidad de ejecutar código en el servidor.
2. Mostrar información actualizada sin editar cada fichero HTML manualmente.
3. Garantizar que la aplicación funcione aunque no exista conexión al servidor.
4. Adaptar el contenido a los datos de la petición.

Opciones correctas: 2, 4

**Solución:** Generar la respuesta permite adaptar su contenido al contexto y a datos actualizados. No elimina el procesamiento servidor ni garantiza disponibilidad sin conexión. Las ventajas son consecuencias del modelo explicado en la UD1.

**Fuente:** 2. Web estática vs web dinámica · PDF original UD1, pág. 6

---

## DWCS-R20-U1-015 · short

**¿Qué función tienen HTML, CSS y JavaScript en el navegador y qué papel tiene HTTP en esa arquitectura?**

**Solución:** HTML estructura el contenido, CSS controla su presentación y JavaScript ejecuta comportamiento en el cliente. HTTP permite al navegador comunicarse con el servidor mediante peticiones y respuestas. HTTP es un protocolo, no un lenguaje de presentación.

**Fuente:** 3. Lado cliente · PDF original UD1, pág. 7

---

## DWCS-R20-U1-016 · multi

**¿Qué tecnologías de presentación o ejecución en el navegador corresponden al lado cliente? Selecciona todas las correctas.**

1. JavaScript ejecutado en el navegador.
2. CSS.
3. Tomcat ejecutando servlets.
4. PHP ejecutado en el servidor.
5. HTML.

Opciones correctas: 1, 2, 5

**Solución:** HTML estructura el contenido, CSS define su presentación y JavaScript permite ejecutar lógica en el navegador. HTTP, también mencionado en el apartado 3, es el protocolo de comunicación entre cliente y servidor, no una tecnología de presentación. PHP ejecutado en el servidor y Tomcat pertenecen al procesamiento del lado servidor.

**Fuente:** 3. Lado cliente · PDF original UD1, pág. 7

---

## DWCS-R20-U1-017 · develop

**Diferencia un servidor web de un servidor de aplicaciones atendiendo a sus responsabilidades y explica por qué ambos papeles pueden coincidir en un mismo software.**

**Solución:** El servidor web recibe peticiones HTTP y envía respuestas, incluyendo recursos estáticos o resultados de otro componente. El servidor de aplicaciones ejecuta aplicaciones y lógica de negocio, puede acceder a bases de datos y gestionar servicios como transacciones. La separación es conceptual: un mismo software puede atender HTTP y ejecutar lógica, por lo que no siempre se necesitan dos procesos o máquinas independientes.

**Fuente:** 4. Lado servidor · PDF original UD1, pág. 7

---

## DWCS-R20-U1-018 · single

**Un componente recibe HTTP y entrega archivos; otro valida pedidos y consulta la base de datos. ¿Qué papel predomina en cada uno?**

1. Servidor de aplicaciones en ambos, porque HTTP impide servir archivos directamente.
2. Servidor web en el primero y servidor de aplicaciones en el segundo.
3. Servidor de aplicaciones en el primero y servidor web en el segundo.
4. Servidor web en ambos, porque cualquier proceso que usa datos es un servidor web.

Opciones correctas: 2

**Solución:** El primer componente realiza la función de atención HTTP y entrega de recursos; el segundo concentra la lógica de negocio y acceso a datos. Los roles pueden solaparse, pero aquí se distinguen por sus responsabilidades.

**Fuente:** 4. Lado servidor · PDF original UD1, pág. 7

---

## DWCS-R20-U1-019 · match

**Relaciona cada software con la descripción que mejor lo identifica en los apuntes.**

- Nginx → Servidor web con balanceo y caché HTTP
- IIS → Servidor web asociado a Windows
- JBoss EAP → Servidor empresarial basado en WildFly
- GlassFish → Implementación de referencia de Jakarta EE
- Tomcat → Contenedor de servlets y JSP

**Solución:** Nginx e IIS son servidores web; JBoss EAP y GlassFish pertenecen al entorno de aplicaciones Java empresarial. Tomcat es un contenedor especializado en tecnologías web Java, sin incluir toda la plataforma empresarial.

**Fuente:** 4.1. Servidores web y servidores de aplicaciones · PDF original UD1, pág. 8

---

## DWCS-R20-U1-020 · short

**¿Por qué Tomcat puede ejecutar aplicaciones web Java sin ser un servidor Jakarta EE empresarial completo?**

**Solución:** Tomcat implementa tecnologías web como servlets y JSP, suficientes para muchas aplicaciones Java web. No incorpora de serie todas las características empresariales citadas en los apuntes, como EJB, mensajería avanzada o transacciones distribuidas.

**Fuente:** 4.1. Servidores web y servidores de aplicaciones · PDF original UD1, pág. 8

---

## DWCS-R20-U1-021 · single

**¿Qué necesidad justificaría estudiar un servidor Jakarta EE empresarial completo en lugar de limitarse a Tomcat?**

1. Generar HTML mediante una JSP.
2. Atender una petición HTTP mediante un servlet Java.
3. Ejecutar una aplicación web Java ligera basada en servlets.
4. Disponer de servicios empresariales como EJB y transacciones distribuidas incluidos en la plataforma.

Opciones correctas: 4

**Solución:** Las tecnologías Servlet y JSP ya son el ámbito de Tomcat. La necesidad de servicios empresariales adicionales es la distinción destacada por los apuntes.

**Fuente:** 4.1. Servidores web y servidores de aplicaciones · PDF original UD1, pág. 8

---

## DWCS-R20-U1-022 · short

**Explica la diferencia principal entre Apache HTTP Server y Apache Tomcat, aunque ambos compartan el nombre Apache.**

**Solución:** Apache HTTP Server es un servidor web que atiende HTTP y sirve recursos o coopera con componentes dinámicos. Tomcat es un contenedor de servlets y JSP orientado a ejecutar aplicaciones web Java. La diferencia está en su papel y tecnologías, no en el nombre Apache ni en que uno no pueda atender HTTP.

**Fuente:** 4.1. Servidores web y servidores de aplicaciones · PDF original UD1, pág. 8

---

## DWCS-R20-U1-043 · multi

**Selecciona los servidores web que se presentan en el apartado 4.1.**

1. GlassFish.
2. Apache HTTP Server.
3. Nginx.
4. JBoss EAP.
5. IIS.

Opciones correctas: 2, 3, 5

**Solución:** Apache HTTP Server, Nginx e IIS se presentan como servidores web. JBoss EAP y GlassFish son servidores de aplicaciones del entorno Java empresarial. Pueden tener capacidades HTTP, pero la clasificación del temario atiende a su función principal.

**Fuente:** 4.1. Servidores web y servidores de aplicaciones · PDF original UD1, pág. 8

---

## DWCS-R20-U1-044 · multi

**¿Qué software clasifica el temario como servidor de aplicaciones o contenedor web Java? Selecciona todas las correctas.**

1. Nginx.
2. Eclipse GlassFish.
3. Apache HTTP Server.
4. Apache Tomcat.
5. JBoss EAP.

Opciones correctas: 2, 4, 5

**Solución:** JBoss EAP y GlassFish ofrecen entornos empresariales Java; Tomcat ejecuta aplicaciones web con servlets y JSP. Los otros dos aparecen en la lista de servidores web. Tomcat no implementa toda la plataforma empresarial.

**Fuente:** 4.1. Servidores web y servidores de aplicaciones · PDF original UD1, pág. 8

---

## DWCS-R20-U1-023 · develop

**Describe las tres estrategias de ejecución de código en el servidor que presentan los apuntes: scripting, programas o componentes ejecutables y code-behind. Incluye un ejemplo de cada una.**

**Solución:** Scripting: código interpretado, a menudo mezclado con HTML, como PHP; necesita un motor capaz de ejecutarlo. Programas o componentes: el servidor delega trabajo a componentes que generan la respuesta, por ejemplo CGI o tecnologías Java como las citadas en clase. Code-behind: parte de la presentación se asocia a código en archivos o bibliotecas separados, como en ASP.NET. La clasificación es la de los apuntes; CGI es una interfaz y no exige que todo programa sea precompilado.

**Fuente:** 4.2. Lenguajes del programación en el entorno servidor · PDF original UD1, pág. 9

---

## DWCS-R20-U1-024 · single

**¿Qué función cumple un motor de scripting en un entorno web que admite PHP incrustado en HTML?**

1. Reconoce y ejecuta las instrucciones del lenguaje en el servidor para producir la respuesta.
2. Ejecuta el código PHP dentro del navegador después de recibirlo.
3. Traduce los nombres de dominio a direcciones IP.
4. Sustituye el método HTTP por un protocolo propio de PHP.

Opciones correctas: 1

**Solución:** El motor interpreta o ejecuta el código del lado servidor. El navegador recibe el resultado, por ejemplo HTML, en vez de tener que interpretar el PHP original.

**Fuente:** 4.2. Lenguajes del programación en el entorno servidor · PDF original UD1, pág. 9

---

## DWCS-R20-U1-045 · single

**¿Qué característica distingue la estrategia code-behind descrita en los apuntes?**

1. Parte de la presentación se asocia con funcionalidad mantenida en ficheros o bibliotecas separados.
2. Cada petición ejecuta necesariamente un programa externo mediante CGI.
3. La página debe ser un fichero HTML fijo que no contiene lógica.
4. Todo el código de negocio se descarga para ejecutarse en el navegador.

Opciones correctas: 1

**Solución:** Code-behind separa parte del código funcional de la presentación, asociando ambos componentes. ASP.NET es el ejemplo del temario. No obliga a ejecutar la lógica en el navegador ni es sinónimo de CGI.

**Fuente:** 4.2. Lenguajes del programación en el entorno servidor · PDF original UD1, pág. 9

---

## DWCS-R20-U1-025 · short

**Explica el significado de AMP y qué distingue a LAMP, WAMP y MAMP.**

**Solución:** AMP reúne Apache, MySQL y PHP, Perl o Python. Las letras iniciales L, W y M indican respectivamente Linux, Windows y macOS como sistema operativo. Los apuntes también contemplan variantes con otros gestores de bases de datos, como PostgreSQL.

**Fuente:** 4.3. Tecnologías · PDF original UD1, pág. 10

---

## DWCS-R20-U1-026 · single

**Un equipo Windows instala Apache, MySQL y PHP para desarrollar localmente. ¿Qué denominación describe esa combinación según el temario?**

1. MAMP.
2. Jakarta EE.
3. WAMP.
4. LAMP.

Opciones correctas: 3

**Solución:** WAMP corresponde a Windows + Apache + MySQL + PHP/Perl/Python. LAMP identifica Linux y MAMP macOS. Jakarta EE es una plataforma Java, no esa combinación de programas.

**Fuente:** 4.3. Tecnologías · PDF original UD1, pág. 10

---

## DWCS-R20-U1-027 · develop

**Compara Jakarta EE, AMP y ASP.NET: indica su lenguaje o lenguajes habituales, componentes característicos y finalidad.**

**Solución:** Jakarta EE es una plataforma de especificaciones Java para aplicaciones web y empresariales; incluye tecnologías como JSP, servlets y EJB. AMP agrupa Apache, MySQL y PHP/Perl/Python para desarrollar aplicaciones web. ASP.NET pertenece a la plataforma .NET y utiliza lenguajes como C# o Visual Basic .NET; los apuntes lo presentan asociado a IIS y posibles bases de datos como SQL Server. Las tres permiten desarrollar aplicaciones dinámicas, pero organizan sus componentes de manera diferente.

**Fuente:** 4.3. Tecnologías · PDF original UD1, págs. 10-11

---

## DWCS-R20-U1-028 · short

**¿Qué aportan los servlets, JSP y EJB dentro de la plataforma Jakarta EE según los apuntes?**

**Solución:** Servlets y JSP participan en la generación y atención de contenido web dinámico. Los EJB son componentes empresariales que suelen proporcionar lógica de la aplicación. Jakarta EE reúne especificaciones y bibliotecas para desarrollar aplicaciones Java modulares.

**Fuente:** 4.3. Tecnologías · PDF original UD1, pág. 10

---

## DWCS-R20-U1-029 · short

**¿Qué es ASP.NET y con qué tecnologías de Microsoft lo relacionan los apuntes?**

**Solución:** Es la tecnología de la plataforma .NET destinada a aplicaciones y páginas web dinámicas. Los apuntes la relacionan con C# o Visual Basic .NET, IIS, Visual Studio y gestores como SQL Server. Se trata de la descripción del entorno presentada en clase, no de una restricción a todos los despliegues posibles.

**Fuente:** 4.3. Tecnologías · PDF original UD1, págs. 10-11

---

## DWCS-R20-U1-046 · match

**Relaciona cada tecnología con el entorno que la caracteriza en los apuntes.**

- Jakarta EE → Especificaciones para aplicaciones Java
- AMP → Apache, MySQL y PHP/Perl/Python
- ASP.NET → Tecnología web de la plataforma .NET
- CGI/Perl → Ejecución de programas externos mediante CGI

**Solución:** Las cuatro alternativas son formas de desarrollar contenido dinámico del lado servidor, pero no son equivalentes: Jakarta EE es una plataforma de especificaciones, AMP agrupa componentes, ASP.NET pertenece a .NET y CGI define una interfaz para ejecutar programas externos.

**Fuente:** 4.3. Tecnologías · PDF original UD1, págs. 10-11

---

## DWCS-R20-U1-030 · develop

**Explica cómo se genera una respuesta en una aplicación CGI y cuál es el inconveniente señalado en el temario.**

**Solución:** El servidor web entrega la petición a un programa externo compatible con CGI; este ejecuta su lógica y genera una salida que el servidor devuelve al cliente. El programa puede estar escrito en Perl u otros lenguajes, como Python o C. Los apuntes destacan el coste de ejecución de CGI tradicional, que puede resultar lento al lanzar procesos para atender peticiones.

**Fuente:** 4.4. Ejemplos · PDF original UD1, pág. 11

---

## DWCS-R20-U1-031 · short

**¿Qué son los métodos doGet() y doPost() de un servlet y qué relación tienen con las peticiones HTTP?**

**Solución:** Son métodos de una clase servlet Java utilizados para atender peticiones GET y POST respectivamente. El contenedor invoca el método correspondiente para que el servlet procese la petición y genere la respuesta. En los apuntes los servlets se presentan como clases Java compiladas.

**Fuente:** 4.4. Ejemplos · PDF original UD1, págs. 11-12

---

## DWCS-R20-U1-047 · single

**¿Qué ocurre cuando un servidor web atiende una petición mediante CGI?**

1. Envía la petición directamente a una base de datos sin procesamiento.
2. Entrega siempre el código fuente del programa para ejecutarlo en el navegador.
3. Convierte obligatoriamente todo programa en una clase servlet Java.
4. Ejecuta o invoca un programa externo y devuelve al cliente la salida que genera.

Opciones correctas: 4

**Solución:** CGI permite al servidor invocar un programa y utilizar su salida para formar la respuesta. El programa puede estar escrito en diferentes lenguajes, no necesita ser un servlet y su código fuente no se envía para ejecutarse en el navegador.

**Fuente:** 4.4. Ejemplos · PDF original UD1, pág. 11

---

## DWCS-R20-U1-032 · short

**¿Qué función tienen los delimitadores <% y %> en una JSP?**

**Solución:** Delimitan fragmentos de código Java incorporados en la página JSP según el ejemplo de los apuntes. El servidor procesa la página para generar el resultado que recibirá el navegador; los fragmentos Java no son código ejecutado por el navegador.

**Fuente:** 4.4. Ejemplos · PDF original UD1, pág. 12

---

## DWCS-R20-U1-033 · develop

**Compara GET y POST en un formulario HTML: finalidad habitual, ubicación de los datos, historial y posibilidad de compartir la petición mediante un marcador.**

**Solución:** GET suele utilizarse para recuperar información; los parámetros del formulario se incorporan a la URL y pueden quedar en el historial, registros o marcadores. POST suele utilizarse para enviar datos; los valores del formulario se transmiten en el cuerpo de la petición y no forman parte de la URL por ese motivo. Un marcador no reproduce normalmente el cuerpo POST. POST no cifra la información por sí solo: debe usarse HTTPS para proteger datos sensibles en tránsito.

**Fuente:** 4.5. Métodos HTTP: GET vs POST · PDF original UD1, págs. 12-15

---

## DWCS-R20-U1-034 · single

**Una búsqueda de prendas debe poder compartirse mediante un enlace que conserve sus filtros. ¿Qué opción encaja mejor con el ejemplo de búsqueda de los apuntes?**

1. POST sin ningún parámetro, confiando en que HTTP recuerde la búsqueda.
2. GET con las credenciales del usuario incluidas en la URL.
3. GET con los filtros en la cadena de consulta de la URL.
4. POST con los filtros exclusivamente en el cuerpo de la petición.

Opciones correctas: 3

**Solución:** GET permite representar los filtros en una URL que puede compartirse o guardarse. POST no reproduce su cuerpo mediante un enlace normal. No deben incluirse credenciales en la URL.

**Fuente:** 4.5. Métodos HTTP: GET vs POST · PDF original UD1, págs. 12-13

---

## DWCS-R20-U1-041 · short

**En la captura de la búsqueda, identifica los dos parámetros de la URL y explica qué permite compartir el enlace.**

![Figura del temario](public/temario/dwcs-r20-get.png)

**Solución:** Los parámetros son searchTerm=pantalones y section=WOMAN. Están en la cadena de consulta de una petición GET, por lo que el enlace puede conservar los filtros de búsqueda. Se trata de datos incorporados a la URL, no de un cuerpo POST.

**Fuente:** 4.5. Métodos HTTP: GET vs POST · PDF original UD1, pág. 12

---

## DWCS-R20-U1-037 · develop

**Compara JSP y servlets en el patrón MVC y explica qué papel asignarías a cada uno en una aplicación que muestra resultados de una búsqueda.**

**Solución:** El servlet actúa habitualmente como controlador: recibe la petición, coordina el procesamiento y prepara los datos. Una JSP actúa como vista: presenta los resultados generando HTML. Esta separación evita mezclar presentación y control. Según la tabla de clase, la JSP se traduce a un servlet; no es necesario afirmar que todo servlet contiene toda la lógica de negocio o que siempre es más rápido.

**Fuente:** 4.6. JSP vs Servlets · PDF original UD1, pág. 14

---

## DWCS-R20-U1-038 · single

**En una aplicación MVC basada en las tecnologías de la tabla, ¿qué reparto es el más adecuado?**

1. JSP para actuar siempre como controlador y servlet exclusivamente para maquetación.
2. JSP ejecutada por el navegador y servlet como fichero CSS.
3. Servlet para almacenar datos en lugar de una base de datos y JSP como protocolo HTTP.
4. Servlet para coordinar la petición y JSP para presentar los datos.

Opciones correctas: 4

**Solución:** La tabla asigna al servlet la responsabilidad de controlador y a JSP la de vista. Ambos se ejecutan en el entorno servidor y cooperan para presentar una respuesta al usuario.

**Fuente:** 4.6. JSP vs Servlets · PDF original UD1, pág. 14

---

## DWCS-R20-U1-039 · short

**¿Qué papel tienen XAMPP y Visual Studio Code en el entorno de trabajo de la asignatura?**

**Solución:** XAMPP proporciona un entorno local con componentes de servidor y PHP para ejecutar aplicaciones. Visual Studio Code sirve para editar y organizar el código. Un navegador permite comprobar el resultado HTTP. El editor no sustituye al intérprete ni al servidor.

**Fuente:** 5. Herramientas de desarrollo · PDF original UD1, pág. 14

---

## DWCS-R20-U1-035 · single

**Enviar una contraseña mediante POST garantiza por sí solo que la comunicación esté cifrada. ¿Verdadero o falso?**

1. Verdadero
2. Falso

Opciones correctas: 2

**Solución:** Falso. POST evita que los datos del formulario formen parte de la URL, pero no cifra el cuerpo de la petición. La protección en tránsito requiere HTTPS. La tabla de los apuntes compara visibilidad e historial, no una garantía criptográfica.

**Fuente:** 4.5. Métodos HTTP: GET vs POST · PDF original UD1, pág. 15

---

## DWCS-R20-U1-036 · short

**¿Por qué el navegador puede pedir confirmación al recargar una página obtenida tras enviar un formulario POST?**

**Solución:** Porque repetir la petición puede reenviar el cuerpo del formulario y repetir una operación, como una compra o inscripción. La advertencia evita que el usuario reenvíe datos sin querer. Los apuntes distinguen este comportamiento del habitual en GET.

**Fuente:** 4.5. Métodos HTTP: GET vs POST · PDF original UD1, pág. 15

---

## DWCS-R20-U1-048 · short

**¿Por qué POST es el método utilizado para enviar archivos desde un formulario, según la tabla GET/POST?**

**Solución:** POST permite enviar datos en el cuerpo de la petición y utilizar codificación multipart/form-data para incluir contenido binario. Los parámetros habituales de un formulario GET se incorporan a la URL, que tiene límites de longitud. POST también tiene límites impuestos por el servidor; no es ilimitado.

**Fuente:** 4.5. Métodos HTTP: GET vs POST · PDF original UD1, pág. 15

---

## DWCS-R20-U1-049 · short

**¿Cuál es la diferencia esencial entre una página web estática y una generada dinámicamente en el servidor?**

**Solución:** En una web estática el servidor entrega un documento previamente almacenado. En una web dinámica se ejecuta código del servidor que construye la respuesta en función de los datos o de la petición. Ambas pueden enviar HTML al navegador; la diferencia es cómo se obtiene ese HTML.

**Fuente:** 2. Web estática vs web dinámica · PDF original UD1, pág. 6

---

## DWCS-R20-U1-050 · single

**En una aplicación PHP, JavaScript comprueba un formulario y PHP calcula el precio definitivo antes de devolver HTML. ¿Dónde se ejecutan esas dos operaciones?**

1. Ambas se ejecutan en el navegador porque el resultado se muestra allí.
2. La comprobación JavaScript ocurre en el cliente y el cálculo PHP en el servidor.
3. Ambas se ejecutan en el servidor porque el formulario utiliza HTTP.
4. JavaScript se ejecuta en el servidor y PHP en el navegador.

Opciones correctas: 2

**Solución:** JavaScript, en el caso planteado, se ejecuta en el navegador y PHP en el servidor. El navegador interpreta el HTML recibido, pero no ejecuta el código PHP que lo generó. El uso de HTTP conecta ambos extremos; no determina por sí mismo dónde se ejecuta el código.

**Fuente:** 3. Lado cliente · PDF original UD1, pág. 7

---

## DWCS-R20-U1-051 · short

**Cita tres servidores web y dos servidores de aplicaciones empresariales Java de los apuntes. Explica brevemente por qué pertenecen a categorías distintas.**

**Solución:** Nginx, Apache HTTP Server e IIS son ejemplos de servidores web. JBoss EAP y GlassFish son servidores de aplicaciones empresariales Java. Los primeros atienden peticiones HTTP y sirven recursos; los segundos proporcionan un entorno para ejecutar la aplicación y sus servicios de negocio. Tomcat es un contenedor especializado en servlets y JSP, no un servidor Jakarta EE empresarial completo.

**Fuente:** 4.1. Servidores web y servidores de aplicaciones · PDF original UD1, pág. 8

---

## DWCS-R20-U1-052 · multi

**Selecciona las afirmaciones correctas sobre las estrategias para ejecutar código en el servidor descritas en los apuntes.**

1. PHP incrustado en HTML puede procesarse mediante un motor de scripting del servidor.
2. CGI obliga a escribir el programa externo en PHP.
3. Code-behind permite mantener funcionalidad en archivos o bibliotecas separados de la presentación.
4. El navegador necesita un intérprete PHP para visualizar el HTML generado.
5. Un programa externo invocado por el servidor puede generar la página de respuesta.

Opciones correctas: 1, 3, 5

**Solución:** Un motor de scripting puede interpretar PHP incrustado en HTML; CGI permite ejecutar programas externos que generan la respuesta; code-behind separa parte de la funcionalidad de la presentación. CGI es una interfaz, no un lenguaje de programación, y el navegador no necesita interpretar PHP.

**Fuente:** 4.2. Lenguajes del programación en el entorno servidor · PDF original UD1, pág. 9

---

## DWCS-R20-U2-001 · short

**¿Qué recibe normalmente el navegador cuando solicita un fichero PHP al servidor y por qué no necesita un intérprete PHP?**

**Solución:** El servidor ejecuta el PHP y envía el resultado de esa ejecución, por ejemplo HTML. El navegador interpreta el resultado como contenido web; no necesita ejecutar el código fuente PHP del servidor.

**Fuente:** 1. PHP · PDF original UD2, pág. 1

---

## DWCS-R20-U2-002 · short

**¿Qué diferencia hay entre phpinfo() y phpversion() al investigar el entorno PHP?**

**Solución:** phpinfo() muestra información extensa de configuración, módulos y versión, incluida la ruta del php.ini cargado. phpversion() devuelve la versión de PHP. La primera sirve para diagnosticar el entorno; la segunda para consultar su versión.

**Fuente:** 1. PHP · PDF original UD2, pág. 1

---

## DWCS-R20-U2-003 · single

**¿Qué delimitación de código PHP se recomienda en los apuntes para no depender de short_open_tag?**

1. <?php ... ?>
2. <php> ... </php>
3. <? ... ?>
4. <% ... %>

Opciones correctas: 1

**Solución:** La etiqueta de apertura <?php no depende de activar short_open_tag. Las etiquetas cortas <? requieren esa configuración; <% %> se presenta en UD1 como delimitación JSP.

**Fuente:** 1. PHP · PDF original UD2, pág. 1

---

## DWCS-R20-U2-004 · code

**Indica la salida exacta y explica por qué las dos variables conservan valores distintos.**

```text
<?php
$precio = 12;
$Precio = 20;
echo $precio . '|' . $Precio;
```

Salida esperada:
```text
12|20
```

**Solución:** Se obtiene 12|20. Los nombres de las variables PHP distinguen mayúsculas de minúsculas, por lo que $precio y $Precio son variables independientes.

**Fuente:** 1.1. Variables · PDF original UD2, pág. 1

---

## DWCS-R20-U2-005 · code

**Indica los tres valores booleanos que muestra el código y justifica cada uno.**

```text
<?php
$a = 0;
$b = null;
$c = '';
var_dump(isset($a));
var_dump(isset($b));
var_dump(isset($a, $c));
```

Salida esperada:
```text
bool(true)
bool(false)
bool(true)

```

**Solución:** isset($a) devuelve true porque cero es un valor definido no nulo. isset($b) devuelve false porque su valor es null. isset($a, $c) devuelve true porque ambos valores están definidos y no son null; una cadena vacía no equivale a null para isset().

**Fuente:** 1.1. Variables · PDF original UD2, pág. 1

---

## DWCS-R20-U2-006 · short

**¿Qué comprueba isset() cuando se le pasan varias variables? ¿Es suficiente que una de ellas esté definida?**

**Solución:** isset() solo devuelve true si todas las variables indicadas están definidas y sus valores son distintos de null. Evalúa los argumentos en orden y se detiene cuando uno no cumple la condición. Ni 0 ni una cadena vacía se consideran null.

**Fuente:** 1.1. Variables · PDF original UD2, pág. 1

---

## DWCS-R20-U2-007 · code

**¿Qué valores imprime el programa? Explica el efecto de la asignación por valor.**

```text
<?php
$a = 10;
$b = $a;
$b = 25;
echo $a . '|' . $b;
```

Salida esperada:
```text
10|25
```

**Solución:** Imprime 10|25. La asignación $b = $a copia el valor en una variable distinta. Modificar $b después no modifica $a, porque no se ha realizado una asignación por referencia.

**Fuente:** 1.1. Variables · PDF original UD2, pág. 1

---

## DWCS-R20-U2-101 · single

**¿En cuál de estos casos isset($x) devuelve false?**

1. Cuando $x contiene el entero 0.
2. Cuando $x contiene una cadena vacía.
3. Cuando $x contiene null.
4. Cuando $x contiene false.

Opciones correctas: 3

**Solución:** isset($x) devuelve false si $x no está definida o contiene null. Los valores 0, false y la cadena vacía están definidos y no son null; por eso isset devuelve true para ellos, aunque se evalúen como falsos en una condición.

**Fuente:** 1.1. Variables · PDF original UD2, pág. 1

---

## DWCS-R20-U2-115 · short

**Completa la afirmación: en PHP las sentencias normalmente terminan con ____; la etiqueta de cierre ?> implica la terminación de la última sentencia.**

**Solución:** El signo es el punto y coma (;). Los apuntes indican que la etiqueta de cierre de un bloque PHP implica ese terminador para la última sentencia. Si no hay etiqueta de cierre, debe escribirse el punto y coma donde la sintaxis lo exige.

**Fuente:** 1. PHP · PDF original UD2, pág. 1

---

## DWCS-R20-U2-008 · match

**Según la convención indicada en los apuntes, relaciona las delimitaciones de comentarios PHP con su uso: distingue las dos formas de una línea por su uso habitual o alternativo.**

- // → Comentario hasta el final de la línea, forma habitual
- # → Comentario de una línea, forma alternativa
- /* ... */ → Comentario que puede abarcar varias líneas

**Solución:** PHP admite dos formas de comentario de una línea, // y #, y comentarios de bloque delimitados por /* y */. Los comentarios no se ejecutan como instrucciones.

**Fuente:** 1.2. Comentarios en PHP · PDF original UD2, pág. 2

---

## DWCS-R20-U2-009 · short

**Diferencia tipado dinámico y tipado débil en PHP.**

**Solución:** El tipado dinámico significa que el tipo de una variable depende del valor que contiene y puede cambiar al asignar otro valor. El tipado débil permite conversiones implícitas en ciertos contextos, como sumar un entero y una cadena numérica. PHP también admite declaraciones de tipos y tipado estricto opcional.

**Fuente:** 1.3. Tipos de datos · PDF original UD2, págs. 2-3

---

## DWCS-R20-U2-010 · code

**Indica la salida y explica si la suma cambia el tipo de la variable original.**

```text
<?php
$numero = '12';
echo $numero + 3;
echo '|' . gettype($numero);
```

Salida esperada:
```text
15|string
```

**Solución:** Imprime 15|string. PHP convierte la cadena numérica en un número para efectuar la suma, pero no reasigna el resultado a $numero. Por tanto, $numero sigue siendo una cadena.

**Fuente:** 1.3. Tipos de datos · PDF original UD2, pág. 3

---

## DWCS-R20-U2-011 · code

**¿Qué muestran las tres llamadas a var_dump()? Explica las conversiones.**

```text
<?php
$a = (int) 7.9;
$b = (bool) 0;
$c = (string) 12;
var_dump($a);
var_dump($b);
var_dump($c);
```

Salida esperada:
```text
int(7)
bool(false)
string(2) "12"

```

**Solución:** El cast a int trunca 7.9 a 7; el entero 0 se convierte en false; el entero 12 se convierte en la cadena de dos caracteres "12". var_dump muestra tanto el tipo como el valor.

**Fuente:** 1.3. Tipos de datos · PDF original UD2, págs. 3-4

---

## DWCS-R20-U2-012 · code

**¿Qué resultados muestran is_numeric(), is_int() e is_null() en este caso?**

```text
<?php
$x = '25';
var_dump(is_numeric($x));
var_dump(is_int($x));
var_dump(is_null($x));
```

Salida esperada:
```text
bool(true)
bool(false)
bool(false)

```

**Solución:** is_numeric devuelve true porque la cadena representa un número; is_int devuelve false porque el tipo real es string; is_null devuelve false porque contiene un valor no nulo.

**Fuente:** 1.3. Tipos de datos · PDF original UD2, pág. 3

---

## DWCS-R20-U2-013 · short

**¿Cómo se declara y utiliza una constante en PHP? Explica su diferencia con una variable.**

**Solución:** Puede declararse con const IVA = 0.21; o define("IVA", 0.21). Se usa directamente IVA, sin el símbolo $. Una constante no puede reasignarse durante la ejecución como una variable. La convención del curso recomienda nombres en mayúsculas separados por guiones bajos.

**Fuente:** 1.4. Constantes en PHP · PDF original UD2, pág. 5

---

## DWCS-R20-U2-014 · single

**¿Cuál es una diferencia entre echo y print indicada en los apuntes?**

1. echo devuelve el número de caracteres escritos.
2. print devuelve 1 y puede utilizarse en una expresión.
3. echo convierte cualquier variable en un array.
4. print solo puede generar texto plano, no HTML.

Opciones correctas: 2

**Solución:** Ambas construcciones permiten generar salida, incluido HTML. print devuelve el entero 1; echo no devuelve un valor utilizable como expresión. printf es otra función destinada a aplicar formatos.

**Fuente:** 1.5. Generación de HTML · PDF original UD2, pág. 5

---

## DWCS-R20-U2-015 · code

**Indica la salida exacta de printf, incluyendo los decimales.**

```text
<?php
$precio = 12.346;
printf('Total: %.2f EUR', $precio);
```

Salida esperada:
```text
Total: 12.35 EUR
```

**Solución:** La salida es Total: 12.35 EUR. %.2f indica un número de punto flotante con dos cifras decimales; el formateo redondea el valor mostrado. No cambia el valor de $precio.

**Fuente:** 1.5. Generación de HTML · PDF original UD2, pág. 5

---

## DWCS-R20-U2-016 · code

**Escribe las dos líneas que genera el programa y explica la diferencia entre las comillas simples y dobles.**

```text
<?php
$nombre = 'Ana';
echo 'Hola $nombre' . "\n";
echo "Hola $nombre";
```

Salida esperada:
```text
Hola $nombre
Hola Ana
```

**Solución:** Con comillas simples el texto $nombre permanece literal. Con comillas dobles se expande al valor Ana. La concatenación con "\n" añade un salto de línea entre las dos salidas.

**Fuente:** 1.6. Cadenas de caracteres · PDF original UD2, pág. 6

---

## DWCS-R20-U2-017 · code

**¿Qué texto produce esta interpolación y qué función tienen las llaves?**

```text
<?php
$datos = ['curso' => 'DAW'];
echo "Ciclo: {$datos['curso']}";
```

Salida esperada:
```text
Ciclo: DAW
```

**Solución:** Imprime Ciclo: DAW. Las llaves delimitan la expresión que accede al elemento del array dentro de una cadena de comillas dobles. El símbolo $ aparece inmediatamente después de la llave de apertura.

**Fuente:** 1.6. Cadenas de caracteres · PDF original UD2, pág. 7

---

## DWCS-R20-U2-018 · match

**Relaciona cada elemento con la convención de nombres que utiliza el curso.**

- Clase → PascalCase
- Variable o método → camelCase
- Constante → UPPER_CASE

**Solución:** La convención de clase utiliza PascalCase para clases, interfaces y traits; camelCase para métodos, propiedades y variables; UPPER_CASE para constantes. Muchas funciones nativas mantienen snake_case por razones históricas.

**Fuente:** 1.7. Notación · PDF original UD2, pág. 8

---

## DWCS-R20-U2-019 · code

**Predice los cuatro booleanos en el orden en que aparecen.**

```text
<?php
var_dump(5 == '5');
var_dump(5 === '5');
var_dump(true == 1);
var_dump(true === 1);
```

Salida esperada:
```text
bool(true)
bool(false)
bool(true)
bool(false)

```

**Solución:** Las comparaciones amplias == permiten conversiones de tipos: 5 y "5", y true y 1, se consideran iguales. Las estrictas === exigen también el mismo tipo, condición que no se cumple en ambos pares.

**Fuente:** 1.8. Operadores · PDF original UD2, págs. 9-10

---

## DWCS-R20-U2-020 · short

**¿Cuándo utilizarías una comparación estricta === en lugar de == al validar datos?**

**Solución:** Cuando sea importante que coincidan tanto el valor como el tipo. Por ejemplo, 5 === "5" es false, aunque 5 == "5" sea true. Evita aceptar equivalencias debidas a conversiones implícitas que no eran parte de la condición.

**Fuente:** 1.8. Operadores · PDF original UD2, págs. 9-10

---

## DWCS-R20-U2-116 · code

**Indica los tres resultados en orden. Distingue división, módulo y potencia.**

```text
<?php
$a = 7;
$b = 2;
echo ($a / $b) . '|';
echo ($a % $b) . '|';
echo ($b ** 3);
```

Salida esperada:
```text
3.5|1|8
```

**Solución:** Imprime 3.5|1|8. / calcula el cociente, % devuelve el resto de la división entera 7 entre 2, y ** eleva 2 a la tercera potencia.

**Fuente:** 1.8. Operadores · PDF original UD2, pág. 9

---

## DWCS-R20-U2-021 · code

**Indica los valores finales de $a, $b y $c, en ese orden.**

```text
<?php
$a = 4;
$b = $a++;
$c = ++$a;
echo "$a|$b|$c";
```

Salida esperada:
```text
6|4|6
```

**Solución:** Imprime 6|4|6. El postincremento devuelve el valor anterior (4) y aumenta $a a 5. El preincremento aumenta $a a 6 antes de devolver el valor que se asigna a $c.

**Fuente:** 1.8. Operadores · PDF original UD2, pág. 10

---

## DWCS-R20-U2-117 · code

**¿Qué valores booleanos produce cada expresión? Explica cuándo resulta verdadero xor.**

```text
<?php
var_dump(true && false);
var_dump(true || false);
var_dump(true xor true);
var_dump(true xor false);
```

Salida esperada:
```text
bool(false)
bool(true)
bool(false)
bool(true)

```

**Solución:** && exige dos condiciones verdaderas y || al menos una. xor es verdadero cuando exactamente una condición es verdadera. Por eso los resultados son false, true, false y true.

**Fuente:** 1.8. Operadores · PDF original UD2, pág. 10

---

## DWCS-R20-U2-022 · code

**¿Por qué se obtienen booleanos distintos en estas dos asignaciones?**

```text
<?php
$a = true && false;
$b = true and false;
var_dump($a);
var_dump($b);
```

Salida esperada:
```text
bool(false)
bool(true)

```

**Solución:** && tiene más prioridad que la asignación, por lo que $a recibe false. and tiene menos prioridad que =, por lo que primero se asigna true a $b y después se evalúa la expresión lógica sin reasignar su resultado.

**Fuente:** 1.8. Operadores · PDF original UD2, pág. 11

---

## DWCS-R20-U2-023 · code

**¿Qué tres enteros devuelve el operador <=> en estas comparaciones?**

```text
<?php
var_dump(2 <=> 9);
var_dump(8 <=> 8);
var_dump(9 <=> 2);
```

Salida esperada:
```text
int(-1)
int(0)
int(1)

```

**Solución:** El operador nave espacial devuelve -1 cuando el primer valor es menor, 0 cuando es igual y 1 cuando es mayor. El orden de los operandos importa.

**Fuente:** 1.8. Operadores · PDF original UD2, pág. 11

---

## DWCS-R20-U2-024 · code

**¿Qué valores muestra el programa? Distingue coalescencia nula y Elvis.**

```text
<?php
$nombre = '';
var_dump($nombre ?? 'Invitado');
var_dump($nombre ?: 'Invitado');
```

Salida esperada:
```text
string(0) ""
string(8) "Invitado"

```

**Solución:** ?? conserva la cadena vacía porque existe y no es null. ?: comprueba el valor lógico: una cadena vacía es falsy, por lo que devuelve Invitado.

**Fuente:** 1.8. Operadores · PDF original UD2, págs. 11-13

---

## DWCS-R20-U2-025 · short

**Explica por qué ?? y ?: no son equivalentes cuando una variable contiene 0, false o una cadena vacía.**

**Solución:** ?? devuelve el valor original si está definido y no es null. ?: devuelve la alternativa cuando el valor se evalúa como falso. Por tanto, 0, false y una cadena vacía se conservan con ?? pero activan la alternativa con ?:

**Fuente:** 1.8. Operadores · PDF original UD2, págs. 11-13

---

## DWCS-R20-U2-114 · short

**Consulta la tabla de precedencia de operadores. ¿Qué ocurre si se utiliza and en lugar de && en una asignación sin paréntesis?**

![Figura del temario](public/temario/dwcs-r20-precedencia.png)

**Solución:** && se evalúa antes que =, mientras que and tiene menor prioridad que =. Por ello, $a = true && false asigna false, pero $a = true and false asigna primero true a $a y después evalúa and false. Los paréntesis permiten expresar explícitamente el orden deseado.

**Fuente:** 1.8. Operadores · PDF original UD2, pág. 11

---

## DWCS-R20-U2-026 · code

**¿Qué resultado almacena $mensaje si la edad es exactamente 18?**

```text
<?php
$edad = 18;
$mensaje = $edad >= 18 ? 'Mayor' : 'Menor';
echo $mensaje;
```

Salida esperada:
```text
Mayor
```

**Solución:** Imprime Mayor. La condición incluye el límite 18 mediante >=, así que el ternario selecciona el primer valor. Si la condición fuese falsa, devolvería Menor.

**Fuente:** 1.8. Operadores · PDF original UD2, pág. 12

---

## DWCS-R20-U2-027 · match

**Relaciona cada estructura de control con su finalidad.**

- Secuencia → Ejecutar instrucciones una detrás de otra
- Selección → Elegir una rama según una condición
- Iteración → Repetir un bloque según una condición

**Solución:** El programa estructurado combina secuencia, selección e iteración. if representa selección y los bucles como for y while representan iteración.

**Fuente:** 1.9. Estructuras de control · PDF original UD2, pág. 13

---

## DWCS-R20-U2-028 · code

**¿Qué imprime este código sin llaves y a qué if pertenece el else?**

```text
<?php
$a = true;
$b = false;
if ($a)
    if ($b)
        echo 'B';
    else
        echo 'C';
```

Salida esperada:
```text
C
```

**Solución:** Imprime C. El else se asocia al if más cercano que todavía no tiene else, es decir, if ($b). Como $a es true, se llega al segundo if, cuya condición es false. Las llaves evitan esta ambigüedad visual.

**Fuente:** 1.10. Estructuras de control. Ejemplos · PDF original UD2, pág. 16

---

## DWCS-R20-U2-029 · code

**¿Qué texto se muestra y por qué no se ejecutan las demás ramas?**

```text
<?php
$nota = 8;
if ($nota >= 5) {
    echo 'Aprobado';
} elseif ($nota >= 7) {
    echo 'Notable';
} else {
    echo 'Suspenso';
}
```

Salida esperada:
```text
Aprobado
```

**Solución:** Imprime Aprobado. El primer if ya es verdadero; la estructura no evalúa las ramas posteriores. Si se quiere clasificar por tramos, deben ordenarse primero los límites más restrictivos.

**Fuente:** 1.10. Estructuras de control. Ejemplos · PDF original UD2, pág. 17

---

## DWCS-R20-U2-030 · short

**¿En qué se diferencian while y do-while si la condición es falsa antes de comenzar el bucle?**

**Solución:** while comprueba la condición antes de ejecutar el cuerpo y puede realizar cero iteraciones. do-while comprueba después del cuerpo, por lo que realiza al menos una iteración. Es adecuado cuando una primera operación debe hacerse antes de decidir si repetirla.

**Fuente:** 1.10. Estructuras de control. Ejemplos · PDF original UD2, págs. 18-19

---

## DWCS-R20-U2-031 · code

**Indica el valor final de $a y $b después de ambos bucles.**

```text
<?php
$a = 5;
$b = 5;
while ($a < 3) {
    $a++;
}
do {
    $b++;
} while ($b < 3);
echo "$a|$b";
```

Salida esperada:
```text
5|6
```

**Solución:** El resultado es 5|6. while no entra porque 5 < 3 es falso. do-while ejecuta una vez el incremento de $b antes de comprobar la condición, que sigue siendo falsa.

**Fuente:** 1.10. Estructuras de control. Ejemplos · PDF original UD2, págs. 18-19

---

## DWCS-R20-U2-032 · code

**¿Qué valores muestra el bucle y qué valor conserva $i al finalizar?**

```text
<?php
for ($i = 1; $i <= 3; $i++) {
    echo $i . ' ';
}
echo '| ' . $i;
```

Salida esperada:
```text
1 2 3 | 4
```

**Solución:** Imprime 1 2 3 | 4. El contador empieza en 1, la condición incluye 3 y el incremento se ejecuta después de cada vuelta. Tras incrementar a 4, la condición es falsa y el bucle termina.

**Fuente:** 1.10. Estructuras de control. Ejemplos · PDF original UD2, pág. 20

---

## DWCS-R20-U2-033 · code

**¿Qué texto genera el switch? Ten en cuenta el tipo de comparación y la ausencia de break.**

```text
<?php
$opcion = '2';
switch ($opcion) {
    case 1:
        echo 'A';
        break;
    case 2:
        echo 'B';
    case 3:
        echo 'C';
        break;
    default:
        echo 'D';
}
```

Salida esperada:
```text
BC
```

**Solución:** Imprime BC. switch utiliza comparación amplia, por lo que la cadena "2" coincide con case 2. Al no haber break, continúa ejecutando el código de case 3 hasta encontrar su break.

**Fuente:** 1.10. Estructuras de control. Ejemplos · PDF original UD2, págs. 21-22

---

## DWCS-R20-U2-034 · short

**¿En qué situación es más apropiado switch y en cuál if...elseif...else?**

**Solución:** switch resulta útil al comparar una misma expresión con varios valores concretos. if...elseif...else permite expresar condiciones distintas o combinaciones de rangos y operadores lógicos. En ambos casos se deben cuidar el orden y las condiciones de salida.

**Fuente:** 1.10. Estructuras de control. Ejemplos · PDF original UD2, pág. 23

---

## DWCS-R20-U2-035 · code

**¿Qué párrafo HTML se envía al navegador y qué palabra finaliza la estructura?**

```text
<?php $logueado = false; ?>
<?php if ($logueado): ?>
<p>Bienvenido</p>
<?php else: ?>
<p>Inicia sesión</p>
<?php endif; ?>
```

**Solución:** Se genera el párrafo <p>Inicia sesión</p>. La sintaxis alternativa usa dos puntos en vez de llaves y endif; para terminar if. Es útil al combinar bloques PHP y HTML.

**Fuente:** 1.10. Estructuras de control. Ejemplos · PDF original UD2, pág. 24

---

## DWCS-R20-U2-036 · code

**Indica la secuencia impresa. Explica qué ocurre cuando $i vale 2 y cuando vale 5.**

```text
<?php
for ($i = 1; $i <= 6; $i++) {
    if ($i === 2) {
        continue;
    }
    if ($i === 5) {
        break;
    }
    echo $i;
}
```

Salida esperada:
```text
134
```

**Solución:** Imprime 134. continue omite el resto de la iteración del 2, pero el bucle sigue con 3 y 4. break termina el bucle al llegar a 5; ni 5 ni 6 se imprimen.

**Fuente:** 1.10. Estructuras de control. Ejemplos · PDF original UD2, págs. 25-26

---

## DWCS-R20-U2-037 · short

**¿Qué diferencia hay entre break, break 2 y continue en bucles anidados?**

**Solución:** break sale de la estructura actual; break 2 sale de dos estructuras anidadas, si existen. continue omite lo que queda de la iteración actual y pasa a la siguiente. Son mecanismos distintos: finalizar una estructura no es lo mismo que saltar una vuelta.

**Fuente:** 1.10. Estructuras de control. Ejemplos · PDF original UD2, págs. 25-26

---

## DWCS-R20-U2-038 · short

**Diferencia un array indexado numéricamente de uno asociativo y explica cómo se accede a sus valores.**

**Solución:** Un array indexado utiliza claves numéricas, normalmente empezando en 0 si se omiten. Un array asociativo puede usar cadenas como claves, por ejemplo $precios["PHP"]. Se accede a los valores indicando la clave entre corchetes; PHP admite valores de distintos tipos y claves mixtas.

**Fuente:** 1.11. Arrays · PDF original UD2, págs. 27-29

---

## DWCS-R20-U2-039 · code

**Indica las claves y valores que contiene el array después de estas operaciones.**

```text
<?php
$datos = ['curso' => 'DAW'];
$datos[] = 'DAM';
$datos['curso'] = 'ASIR';
print_r($datos);
```

Salida esperada:
```text
Array
(
    [curso] => ASIR
    [0] => DAM
)

```

**Solución:** El array conserva la clave curso con el nuevo valor ASIR y contiene también la clave numérica 0 con DAM. La asignación a una clave existente reemplaza su valor; [] añade una entrada con clave numérica automática.

**Fuente:** 1.11. Arrays · PDF original UD2, págs. 30-31

---

## DWCS-R20-U2-118 · short

**¿Qué información aporta print_r($array) y por qué los apuntes lo rodean de etiquetas HTML pre al mostrar arrays en el navegador?**

**Solución:** print_r muestra una representación legible de los elementos del array, incluyendo claves y valores. La etiqueta pre conserva visualmente los espacios y saltos de línea del texto generado. No modifica el array ni cambia sus claves.

**Fuente:** 1.11. Arrays · PDF original UD2, pág. 31

---

## DWCS-R20-U2-040 · code

**¿Cuántos elementos quedan y qué claves conservan tras unset()?**

```text
<?php
$datos = ['A', 'B', 'C'];
unset($datos[1]);
echo count($datos) . '|';
echo implode(',', array_keys($datos));
```

Salida esperada:
```text
2|0,2
```

**Solución:** Imprime 2|0,2. unset elimina la entrada con clave 1, pero no renumera automáticamente las restantes. count cuenta las entradas existentes, no el índice máximo.

**Fuente:** 1.12. Funciones para trabajar con arrays · PDF original UD2, págs. 32-33

---

## DWCS-R20-U2-041 · code

**¿Qué diferencia de comportamiento muestran las dos comprobaciones?**

```text
<?php
$datos = ['precio' => null];
var_dump(array_key_exists('precio', $datos));
var_dump(isset($datos['precio']));
```

Salida esperada:
```text
bool(true)
bool(false)

```

**Solución:** array_key_exists devuelve true porque la clave precio existe incluso con valor null. isset devuelve false porque exige que el valor no sea null. Si se quiere distinguir una clave ausente de una clave con null, array_key_exists es la comprobación adecuada.

**Fuente:** 1.12. Funciones para trabajar con arrays · PDF original UD2, pág. 34

---

## DWCS-R20-U2-042 · match

**Relaciona cada función con el resultado que devuelve.**

- array_keys() → Array de claves
- array_values() → Array de valores
- array_key_first() → Primera clave
- array_sum() → Suma de los valores
- array_diff() → Valores del primero ausentes en los siguientes

**Solución:** array_keys devuelve un array de claves; array_values devuelve un array de valores; array_key_first obtiene la primera clave. array_sum suma los valores y array_diff conserva los valores del primer array que no aparecen en los siguientes, manteniendo sus claves originales.

**Fuente:** 1.12. Funciones para trabajar con arrays · PDF original UD2, págs. 34-36

---

## DWCS-R20-U2-102 · single

**Un array contiene la clave descuento con valor null. ¿Qué función permite comprobar que esa clave existe aunque tenga ese valor?**

1. array_values($datos)
2. is_numeric($datos["descuento"])
3. array_key_exists("descuento", $datos)
4. isset($datos["descuento"])

Opciones correctas: 3

**Solución:** array_key_exists comprueba la existencia de una clave, con independencia de su valor. isset exige además que el valor no sea null. Las otras funciones comprueban otra propiedad o devuelven los valores.

**Fuente:** 1.12. Funciones para trabajar con arrays · PDF original UD2, pág. 34

---

## DWCS-R20-U2-043 · code

**Escribe el resultado de unir los valores del primer resultado y del segundo, separados por la barra vertical.**

```text
<?php
$a = ['PHP', 'Java', 'SQL'];
$b = ['Java', 'HTML'];
echo implode(',', array_merge($a, $b));
echo '|';
echo implode(',', array_diff($a, $b));
```

Salida esperada:
```text
PHP,Java,SQL,Java,HTML|PHP,SQL
```

**Solución:** Imprime PHP,Java,SQL,Java,HTML|PHP,SQL. array_merge añade los elementos de ambos arrays, sin eliminar duplicados. array_diff conserva los valores del primer array que no aparecen en el segundo.

**Fuente:** 1.12. Funciones para trabajar con arrays · PDF original UD2, pág. 35

---

## DWCS-R20-U2-044 · code

**¿Qué secuencia genera range() y qué texto imprime implode()?**

```text
<?php
$numeros = range(8, 2, 2);
echo implode(' - ', $numeros);
```

Salida esperada:
```text
8 - 6 - 4 - 2
```

**Solución:** Imprime 8 - 6 - 4 - 2. range genera un array descendente porque el inicio es mayor que el final, con paso de dos. implode une los valores insertando el separador entre ellos.

**Fuente:** 1.12. Funciones para trabajar con arrays · PDF original UD2, págs. 36-37

---

## DWCS-R20-U2-045 · short

**En el entorno PHP 8.2 de clase, ¿por qué no conviene utilizar array_first() y qué alternativa permite recuperar la primera clave?**

**Solución:** array_first() se incorpora en PHP 8.5 y no está disponible en PHP 8.2. array_key_first() devuelve la primera clave y puede usarse para acceder después al valor correspondiente, comprobando antes que el array no esté vacío.

**Fuente:** 1.12. Funciones para trabajar con arrays · PDF original UD2, pág. 36

---

## DWCS-R20-U2-046 · code

**¿Qué texto produce el foreach? Identifica qué representan $nombre y $precio.**

```text
<?php
$tarifas = ['PHP' => 15, 'JS' => 18];
foreach ($tarifas as $nombre => $precio) {
    echo $nombre . ':' . $precio . ' ';
}
```

Salida esperada:
```text
PHP:15 JS:18 
```

**Solución:** Imprime PHP:15 JS:18 con un espacio final. En cada iteración $nombre recibe la clave y $precio el valor asociado. No hace falta calcular índices numéricos.

**Fuente:** 1.13. Foreach · PDF original UD2, págs. 38-39

---

## DWCS-R20-U2-103 · multi

**¿Qué afirmaciones sobre foreach y for son correctas? Selecciona todas las correctas.**

1. foreach permite recorrer un array de claves no consecutivas.
2. count garantiza que todas las claves numéricas entre 0 y count-1 existen.
3. for crea un ámbito local que impide utilizar su contador después del bucle.
4. foreach puede proporcionar simultáneamente la clave y su valor.

Opciones correctas: 1, 4

**Solución:** foreach recorre las entradas existentes y puede exponer claves y valores. count solo informa del número de entradas. Los bucles de PHP no crean un ámbito local independiente.

**Fuente:** 1.13. Foreach · PDF original UD2, págs. 38-41

---

## DWCS-R20-U2-047 · short

**¿Por qué un for que va de 0 a count($array)-1 puede fallar al recorrer un array PHP y cómo lo evita foreach?**

**Solución:** count indica cuántas entradas existen, pero no garantiza que las claves sean enteros consecutivos. Si se ha eliminado una entrada o se usan claves de texto, el for puede solicitar claves inexistentes. foreach recorre las entradas reales del array sin asumir su numeración.

**Fuente:** 1.13. Foreach · PDF original UD2, págs. 40-41

---

## DWCS-R20-U2-048 · code

**¿Qué dos valores obtiene el programa de este array de dos dimensiones?**

```text
<?php
$tabla = [
    [10, 20, 30],
    [40, 50, 60]
];
echo $tabla[0][2] . '|' . $tabla[1][0];
```

Salida esperada:
```text
30|40
```

**Solución:** Imprime 30|40. El primer índice selecciona la fila y el segundo la posición dentro de ella. Los índices de estas listas comienzan en cero.

**Fuente:** 1.14. Arrays multidimensionales · PDF original UD2, págs. 42-43

---

## DWCS-R20-U2-049 · short

**¿Es obligatorio que todas las filas de un array multidimensional PHP tengan la misma longitud o profundidad?**

**Solución:** No. PHP permite que los valores sean arrays de diferente longitud o profundidad, e incluso combinar arrays con valores simples. Un array multidimensional no es un tipo de dato distinto; es un array que contiene otros arrays.

**Fuente:** 1.14. Arrays multidimensionales · PDF original UD2, pág. 43

---

## DWCS-R20-U2-050 · code

**Indica cuántas filas y columnas se crean y qué valor tiene $tabla[1][2].**

```text
<?php
$tabla = [];
for ($i = 0; $i < 2; $i++) {
    for ($j = 0; $j < 3; $j++) {
        $tabla[$i][$j] = $i + $j;
    }
}
echo count($tabla) . '|' . count($tabla[0]);
echo '|' . $tabla[1][2];
```

Salida esperada:
```text
2|3|3
```

**Solución:** Imprime 2|3|3. El bucle exterior crea dos filas y el interior tres posiciones por fila. En la última posición se suma 1 + 2.

**Fuente:** 1.15. Crear y recorrer arrays multidimensionales · PDF original UD2, pág. 45

---

## DWCS-R20-U2-051 · code

**¿Qué valores imprime el programa para las dos filas? Explica por qué se inicializa $suma dentro del bucle exterior.**

```text
<?php
$tabla = [[2, 4], [5, 7, 1]];
foreach ($tabla as $fila) {
    $suma = 0;
    foreach ($fila as $valor) {
        $suma += $valor;
    }
    echo $suma . ' ';
}
```

Salida esperada:
```text
6 13 
```

**Solución:** Imprime 6 13 con un espacio final. Se reinicia $suma para cada fila; el foreach interior recorre sus valores. Si se inicializara una sola vez antes del bucle exterior, la segunda suma acumularía también la primera fila.

**Fuente:** 1.15. Crear y recorrer arrays multidimensionales · PDF original UD2, págs. 46-47

---

## DWCS-R20-U2-052 · match

**Relaciona las superglobales con los datos que proporcionan.**

- $_GET → Parámetros de la URL
- $_POST → Campos de un formulario POST
- $_SERVER → Datos del servidor y de la petición
- $_FILES → Información de archivos enviados
- $_SESSION → Datos de sesión

**Solución:** Las superglobales son arrays predefinidos accesibles incluso dentro de funciones. Sus claves dependen de la petición y el entorno; no hay que dar por hecho que todas las claves existen.

**Fuente:** 1.16. Variables superglobales · PDF original UD2, págs. 48-50

---

## DWCS-R20-U2-053 · short

**¿Qué caracteriza a una variable superglobal y en qué se diferencia de una variable global ordinaria dentro de una función?**

**Solución:** Una superglobal como $_GET está disponible directamente dentro de funciones y otros ámbitos. Una variable global ordinaria declarada fuera de una función no se importa automáticamente al ámbito local; se puede pasar como argumento o acceder con global.

**Fuente:** 1.16. Variables superglobales · PDF original UD2, pág. 48

---

## DWCS-R20-U2-058 · short

**Distingue comprobar $_SERVER["REQUEST_METHOD"] === "POST" de utilizar isset($_POST["nombre"]).**

**Solución:** La primera condición identifica el método HTTP de la petición. La segunda verifica que existe un campo concreto no nulo en $_POST. Una petición POST puede no contener nombre; por tanto, las dos comprobaciones no son equivalentes.

**Fuente:** 1.16. Variables superglobales · PDF original UD2, pág. 50

---

## DWCS-R20-U2-054 · short

**Explica qué determinan method, action y name en un formulario HTML que procesa PHP.**

**Solución:** method determina cómo se envía la petición, por ejemplo GET o POST. action indica la URL destinataria. El atributo name de un control determina la clave con la que PHP recupera el dato en $_GET o $_POST. El id de HTML no sustituye al name.

**Fuente:** 1.17. Formularios HTML: GET y POST · PDF original UD2, págs. 51-53

---

## DWCS-R20-U2-055 · single

**Un formulario con method="post" y action="recibir.php" incluye un input name="edad" id="years". ¿Cómo accede recibir.php al dato enviado?**

1. $_POST["edad"]
2. $_SERVER["edad"]
3. $_GET["edad"]
4. $_POST["years"]

Opciones correctas: 1

**Solución:** La clave es el atributo name, no id. El método POST proporciona los campos del formulario en $_POST. $_SERVER contiene datos de la petición y no sustituye a los campos enviados.

**Fuente:** 1.17. Formularios HTML: GET y POST · PDF original UD2, págs. 51-53

---

## DWCS-R20-U2-119 · code

**La URL solicitada es procesar.php?cantidad=3 y el servidor recibe una petición GET normal. ¿Qué muestra el código?**

```text
<?php
if (isset($_GET['cantidad'])) {
    var_dump($_GET['cantidad']);
    var_dump((int) $_GET['cantidad']);
}
```

**Solución:** Primero muestra string(1) "3", porque los parámetros recibidos llegan como cadenas. Después muestra int(3), resultado del cast explícito a entero. isset comprueba que la clave existe y no es null, pero no valida que su contenido tenga un formato numérico válido.

**Fuente:** 1.17. Formularios HTML: GET y POST · PDF original UD2, págs. 51-55

---

## DWCS-R20-U2-056 · code

**Una página contiene este código y un formulario. ¿A qué URL se envía el formulario y en qué peticiones se muestra el mensaje?**

```text
<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    echo 'Procesando';
}
?>
<form action="" method="post">
    <input name="nombre">
    <button>Enviar</button>
</form>
```

**Solución:** action vacío envía el formulario a la URL de la página actual. El mensaje se muestra en peticiones POST, no en la carga inicial GET. La condición comprueba el método; no verifica que se haya recibido el campo nombre.

**Fuente:** 1.17. Formularios HTML: GET y POST · PDF original UD2, págs. 54-55

---

## DWCS-R20-U2-104 · multi

**¿Qué afirmaciones describen correctamente un formulario con action="" y method="post"? Selecciona todas las correctas.**

1. Un input de tipo number se recibe necesariamente como int.
2. Envía los datos a la URL de la página actual.
3. Los campos enviados normalmente se consultan en $_POST.
4. Comprobar REQUEST_METHOD no garantiza que llegue un campo concreto.

Opciones correctas: 2, 3, 4

**Solución:** action vacío señala la página actual y POST determina la superglobal. Los valores normales de formularios llegan como cadenas, incluso en controles number. La comprobación del método no sustituye a las comprobaciones de campos.

**Fuente:** 1.17. Formularios HTML: GET y POST · PDF original UD2, págs. 54-56

---

## DWCS-R20-U2-057 · short

**Un campo input type="number" envía el valor 25. ¿Qué tipo recibe PHP y por qué convertirlo a int no basta para validar cualquier entrada?**

**Solución:** PHP recibe normalmente la cadena "25" desde el formulario. Un cast a int permite obtener un entero, pero por sí solo no demuestra que el dato original fuera válido ni que estuviera dentro del rango permitido. Conviene comprobar la existencia y la validez antes de utilizarlo.

**Fuente:** 1.17. Formularios HTML: GET y POST · PDF original UD2, págs. 55-56

---

## DWCS-R20-U2-059 · code

**Se envía por POST el siguiente formulario marcando solo PHP y SQL. Indica qué clave y qué valores recibe PHP.**

```text
<form method="post">
    <input type="checkbox" name="cursos[]" value="PHP">
    <input type="checkbox" name="cursos[]" value="Java">
    <input type="checkbox" name="cursos[]" value="SQL">
    <button>Enviar</button>
</form>
```

**Solución:** La clave es $_POST["cursos"], sin los corchetes en el índice PHP. Su valor es un array con "PHP" y "SQL". Los controles no marcados no se envían; [] indica que los valores deben agruparse como array.

**Fuente:** 1.18. Selección múltiple en formularios HTML y PHP · PDF original UD2, págs. 57-60

---

## DWCS-R20-U2-105 · single

**Un formulario permite seleccionar varias opciones de una lista. ¿Qué combinación permite recibir sus valores agrupados como array en PHP?**

1. <select name="opciones[]"> sin multiple, cuando se necesitan varias selecciones
2. <select name="opciones[]" multiple>
3. <select name="opciones" multiple>
4. <select id="opciones[]" multiple name="opciones">

Opciones correctas: 2

**Solución:** multiple habilita la selección de varias opciones en el navegador, y los corchetes en name indican a PHP que agrupe los valores enviados en un array. El id no controla la clave de recepción.

**Fuente:** 1.18. Selección múltiple en formularios HTML y PHP · PDF original UD2, págs. 57-60

---

## DWCS-R20-U2-060 · short

**¿Por qué multiple en un select no basta por sí solo para que PHP reciba un array?**

**Solución:** multiple permite seleccionar varias opciones en el navegador. Para que PHP agrupe los valores con el mismo nombre en un array, el atributo name debe terminar en [], por ejemplo name="alergenos[]". Si no se selecciona ninguna opción, la clave puede no llegar.

**Fuente:** 1.18. Selección múltiple en formularios HTML y PHP · PDF original UD2, págs. 58-60

---

## DWCS-R20-U2-061 · develop

**Explica qué problema resuelve htmlspecialchars(), qué caracteres transforma y por qué no es una defensa contra la inyección SQL.**

**Solución:** htmlspecialchars convierte caracteres especiales como <, >, &, comillas simples y dobles en entidades HTML, según las opciones usadas. Al insertar datos del usuario en texto HTML, impide que el navegador los interprete como etiquetas o código. No valida el dato ni lo convierte en seguro para todos los contextos. La inyección SQL afecta a consultas de base de datos y requiere medidas distintas, como consultas preparadas.

**Fuente:** 1.19. Mostrar datos de formularios de forma segura · PDF original UD2, págs. 61-64

---

## DWCS-R20-U2-062 · code

**Indica el HTML que genera echo y explica qué verá el usuario en el navegador.**

```text
<?php
$nombre = '<b>Ana</b>';
echo htmlspecialchars($nombre);
```

Salida esperada:
```text
&lt;b&gt;Ana&lt;/b&gt;
```

**Solución:** La salida HTML es &lt;b&gt;Ana&lt;/b&gt;. El navegador muestra literalmente <b>Ana</b>, sin presentar Ana en negrita. Se han escapado los signos que delimitarían etiquetas.

**Fuente:** 1.19. Mostrar datos de formularios de forma segura · PDF original UD2, págs. 61-64

---

## DWCS-R20-U2-106 · single

**¿Qué afirmación sobre htmlspecialchars() es correcta al mostrar un nombre procedente de un formulario en texto HTML?**

1. Escapa los caracteres especiales para evitar que el nombre se interprete como etiquetas.
2. Comprueba que el nombre cumple los límites de longitud de la aplicación.
3. Elimina del servidor todos los scripts que pudiera enviar un usuario.
4. Impide que cualquier consulta SQL construida con el nombre sea manipulada.

Opciones correctas: 1

**Solución:** htmlspecialchars actúa sobre la representación del texto en HTML. No reemplaza las validaciones de formato ni las consultas preparadas para SQL, y no elimina archivos del servidor.

**Fuente:** 1.19. Mostrar datos de formularios de forma segura · PDF original UD2, págs. 61-64

---

## DWCS-R20-U2-063 · single

**¿Qué efecto tiene ENT_QUOTES en htmlspecialchars()?**

1. Convierte exclusivamente caracteres acentuados.
2. Escapa tanto las comillas simples como las dobles.
3. Elimina las comillas del texto original.
4. Valida que la cadena sea una consulta SQL correcta.

Opciones correctas: 2

**Solución:** ENT_QUOTES convierte ambas clases de comillas en entidades. En la configuración predeterminada descrita también se usan ENT_SUBSTITUTE y ENT_HTML401; no es una operación de validación SQL.

**Fuente:** 1.19. Mostrar datos de formularios de forma segura · PDF original UD2, págs. 62-63

---

## DWCS-R20-U2-064 · short

**¿Qué método y atributo enctype necesita un formulario HTML para enviar un archivo a PHP?**

**Solución:** Debe emplear POST y enctype="multipart/form-data", además de un control input type="file" con atributo name. Esta codificación permite transmitir el contenido del archivo junto con los demás campos. La información llega a $_FILES.

**Fuente:** 1.20. Envío de ficheros · PDF original UD2, págs. 65-66

---

## DWCS-R20-U2-120 · short

**Completa los dos atributos del formulario necesarios para enviar archivos: method="____" y enctype="____".**

**Solución:** method="post" y enctype="multipart/form-data". POST envía datos en el cuerpo de la petición; multipart/form-data permite codificar el contenido del archivo junto con los demás campos del formulario. El control de archivo también debe tener un name.

**Fuente:** 1.20. Envío de ficheros · PDF original UD2, pág. 65

---

## DWCS-R20-U2-065 · match

**Relaciona los campos de $_FILES["archivo"] con su significado.**

- name → Nombre original indicado por el cliente
- tmp_name → Ruta temporal en el servidor
- size → Tamaño en bytes
- error → Código de estado de la subida
- type → Tipo MIME indicado por el cliente

**Solución:** $_FILES contiene metadatos sobre la subida. name y type no deben tratarse como pruebas de seguridad. tmp_name identifica el archivo temporal y error permite comprobar si la recepción terminó correctamente.

**Fuente:** 1.20. Envío de ficheros · PDF original UD2, págs. 67-69

---

## DWCS-R20-U2-107 · short

**¿Cómo se configura un input para permitir varias subidas y cómo cambia la estructura de $_FILES?**

**Solución:** Se usa type="file", multiple y un nombre terminado en [], como ficheros[]. PHP agrupa las propiedades por campo: por ejemplo, $_FILES["ficheros"]["name"][0] identifica el primer nombre y $_FILES["ficheros"]["error"][0] su código de error. No hay que asumir que todos los archivos se recibieron correctamente.

**Fuente:** 1.20. Envío de ficheros · PDF original UD2, págs. 67-69

---

## DWCS-R20-U2-121 · short

**¿Qué representa full_path en $_FILES y por qué no debe utilizarse como una ruta fiable del servidor?**

**Solución:** Es la ruta que el navegador indica para el fichero, disponible desde PHP 8.1. Puede no representar una jerarquía real y procede del cliente. No sustituye a tmp_name, que identifica el archivo temporal en el servidor, ni debe utilizarse sin validación para decidir dónde guardar el fichero.

**Fuente:** 1.20. Envío de ficheros · PDF original UD2, pág. 67

---

## DWCS-R20-U2-108 · multi

**¿Qué comprobaciones deben realizarse en el servidor al recibir un archivo? Selecciona todas las correctas.**

1. Comprobar que el tamaño cumple el límite de la aplicación.
2. Confiar exclusivamente en MAX_FILE_SIZE o en el tipo indicado por el navegador.
3. Validar el tipo de archivo mediante controles adecuados del servidor.
4. Comprobar el código de error de subida.

Opciones correctas: 1, 3, 4

**Solución:** El servidor debe verificar el error, tamaño y tipo mediante controles propios. El campo oculto MAX_FILE_SIZE y los metadatos del navegador no son suficientes para confiar en la subida.

**Fuente:** 1.20. Envío de ficheros · PDF original UD2, págs. 68-69

---

## DWCS-R20-U2-066 · short

**¿Qué hace move_uploaded_file() y por qué no es suficiente conocer el nombre original del archivo?**

**Solución:** Mueve un archivo recibido mediante HTTP POST desde su ruta temporal a una ubicación elegida por la aplicación. El nombre original no indica dónde está el archivo temporal; debe usarse tmp_name. Es necesario comprobar el error de subida y si el movimiento se realiza correctamente.

**Fuente:** 1.20. Envío de ficheros · PDF original UD2, págs. 70-72

---

## DWCS-R20-U2-067 · short

**¿Qué es una directiva PHP, dónde se configura y cómo comprobarías qué fichero de configuración está utilizando el intérprete?**

**Solución:** Es una opción que modifica el comportamiento de PHP. Se configura normalmente en php.ini con nombre = valor, y las líneas que empiezan por ; son comentarios. En XAMPP suele estar en C:\xampp\php. phpinfo() permite localizar el fichero realmente cargado y sus valores.

**Fuente:** 1.21. Directivas · PDF original UD2, págs. 73-75

---

## DWCS-R20-U2-068 · short

**Diferencia cambiar una directiva en php.ini de hacerlo con ini_set() dentro de un script.**

**Solución:** Modificar php.ini cambia la configuración del entorno que lo utiliza, normalmente tras reiniciar el servidor para recargarlo. ini_set() cambia únicamente una directiva modificable durante la ejecución del script y no altera el archivo php.ini. ini_get() permite consultar un valor.

**Fuente:** 1.21. Directivas · PDF original UD2, págs. 75-79

---

## DWCS-R20-U2-109 · single

**Se ejecuta ini_set("display_errors", "1") en un script. ¿Qué implica este cambio si la directiva es modificable?**

1. Modifica automáticamente la configuración del navegador.
2. Se aplica a la ejecución de ese script, sin modificar permanentemente php.ini.
3. Reescribe php.ini y cambia todas las peticiones posteriores.
4. Activa todas las categorías de error sin importar error_reporting.

Opciones correctas: 2

**Solución:** ini_set cambia el valor para la ejecución actual, si el modo de cambio de la directiva lo permite. No edita php.ini ni sustituye a error_reporting.

**Fuente:** 1.21. Directivas · PDF original UD2, págs. 75-79

---

## DWCS-R20-U2-069 · short

**¿Qué diferencia existe entre error_reporting y display_errors?**

**Solución:** error_reporting decide qué categorías de errores o avisos se comunican. display_errors determina si se muestran directamente en la salida. En desarrollo ayudan a detectar problemas, pero en producción no conviene exponer errores internos al usuario.

**Fuente:** 1.21. Directivas · PDF original UD2, pág. 76

---

## DWCS-R20-U2-070 · code

**Interpreta esta directiva: ¿qué categorías se excluyen y qué función cumple ~?**

```text
error_reporting = E_ALL & ~E_DEPRECATED & ~E_STRICT
```

**Solución:** Según los apuntes, se seleccionan las categorías de E_ALL excepto E_DEPRECATED y E_STRICT. & combina máscaras de bits y ~ invierte los bits de la categoría que se quiere excluir. No determina por sí sola si el error aparece en pantalla: eso depende de display_errors.

**Fuente:** 1.21. Directivas · PDF original UD2, pág. 76

---

## DWCS-R20-U2-071 · code

**Con estos límites, ¿puede enviarse una petición con dos archivos de 4 MB cada uno? Justifica considerando el tamaño total.**

```text
file_uploads = On
upload_max_filesize = 5M
post_max_size = 7M
max_file_uploads = 3
```

**Solución:** No. Cada archivo cumple el máximo individual de 5 MB y la cantidad 2 no supera 3, pero el cuerpo POST supera 7 MB incluso antes de añadir otros campos o la sobrecarga del formulario. post_max_size limita la petición completa, no cada archivo.

**Fuente:** 1.21. Directivas · PDF original UD2, págs. 77-78

---

## DWCS-R20-U2-072 · match

**Relaciona cada directiva con el aspecto que controla.**

- default_charset → Codificación predeterminada
- default_mimetype → Tipo de contenido predeterminado
- max_input_vars → Número máximo de variables de entrada procesadas
- max_execution_time → Tiempo máximo de ejecución del script
- upload_tmp_dir → Directorio temporal de archivos subidos

**Solución:** Estas directivas configuran aspectos diferentes del intérprete: codificación, tipo de contenido, límites de entrada y ejecución, y almacenamiento temporal de archivos.

**Fuente:** 1.21. Directivas · PDF original UD2, págs. 77-78

---

## DWCS-R20-U2-073 · develop

**¿Qué ventajas tiene separar un cálculo en una función definida por el usuario en lugar de repetir su código en varios puntos del programa?**

**Solución:** La función concentra una tarea reutilizable. Puede recibir datos mediante parámetros y devolver un resultado para que el resto del programa lo utilice. Facilita el mantenimiento, las pruebas independientes y la organización modular; cambiar la regla en un único lugar evita inconsistencias entre copias.

**Fuente:** 1.22. Funciones definidas por el usuario · PDF original UD2, págs. 80-81

---

## DWCS-R20-U2-074 · code

**¿Qué dos resultados produce la función y cuál es la función del parámetro opcional?**

```text
<?php
function total($precio, $unidades = 2) {
    return $precio * $unidades;
}
echo total(5) . '|' . total(5, 3);
```

Salida esperada:
```text
10|15
```

**Solución:** Imprime 10|15. En la primera llamada se omite el segundo argumento y se utiliza el valor por defecto 2. En la segunda se proporciona 3, que sustituye el valor predeterminado.

**Fuente:** 1.22. Funciones definidas por el usuario · PDF original UD2, pág. 81

---

## DWCS-R20-U2-075 · short

**Diferencia return y echo dentro de una función que calcula un importe. ¿Qué sucede si la función no devuelve ningún valor explícito?**

**Solución:** return finaliza la función y entrega un valor al código que la invoca, que puede almacenarlo o hacer otros cálculos. echo escribe directamente en la salida. Una función sin return con valor devuelve null implícitamente, aunque haya impreso información.

**Fuente:** 1.22. Funciones definidas por el usuario · PDF original UD2, pág. 81

---

## DWCS-R20-U2-076 · code

**¿Qué imprime echo dentro de la función y qué valor recibe $resultado?**

```text
<?php
function mostrar($a) {
    echo $a * 2;
}
$resultado = mostrar(4);
echo "\n";
var_dump($resultado);
```

Salida esperada:
```text
8
NULL

```

**Solución:** La función imprime 8, pero no ejecuta return con valor. Por tanto, $resultado recibe null y var_dump muestra NULL en la línea siguiente. Generar salida no equivale a devolver un valor.

**Fuente:** 1.22. Funciones definidas por el usuario · PDF original UD2, pág. 81

---

## DWCS-R20-U2-110 · single

**Una función calcula una tarifa que debe utilizarse después para aplicar un descuento. ¿Qué diseño es el más adecuado?**

1. Mostrar el importe con print y usar su retorno como si fuera el importe.
2. Declarar la función sin parámetros y usar únicamente HTML para el cálculo.
3. Imprimir el importe con echo y asumir que la llamada devuelve ese número.
4. Devolver el importe con return y almacenarlo al llamar a la función.

Opciones correctas: 4

**Solución:** return permite reutilizar el valor calculado. echo escribe en la salida y print devuelve 1, no el importe mostrado. Pasar parámetros favorece la reutilización y evita depender de variables externas.

**Fuente:** 1.22. Funciones definidas por el usuario · PDF original UD2, págs. 81-83

---

## DWCS-R20-U2-077 · code

**Identifica los tipos de los parámetros y del retorno. ¿Qué valor devuelve la llamada?**

```text
<?php
function calcular(float $precio, int $cantidad): float {
    return $precio * $cantidad;
}
var_dump(calcular(2.5, 4));
```

Salida esperada:
```text
float(10)

```

**Solución:** El parámetro precio es float, cantidad es int y el tipo declarado de retorno es float. La multiplicación devuelve 10.0; var_dump lo representa como float(10). Los tipos se indican en la firma, no en PHPDoc.

**Fuente:** 1.22. Funciones definidas por el usuario · PDF original UD2, pág. 82

---

## DWCS-R20-U2-078 · code

**¿Se imprime el número 10 o se produce un error? Razona la influencia de strict_types.**

```text
<?php
declare(strict_types=1);
function doble(int $n): int {
    return $n * 2;
}
echo doble('5');
```

**Solución:** Se produce TypeError. El argumento es una cadena, aunque su contenido sea numérico, y la llamada desde el archivo con strict_types=1 exige el tipo int. Con el modo coercitivo por defecto podría convertirse a entero.

**Fuente:** 1.22. Funciones definidas por el usuario · PDF original UD2, págs. 82-83

---

## DWCS-R20-U2-079 · short

**¿Qué cambia declare(strict_types=1) en las llamadas a funciones con tipos escalares? Indica la excepción int/float estudiada.**

**Solución:** Reduce las conversiones implícitas de argumentos escalares en las llamadas hechas desde ese archivo: una cadena numérica no se acepta como int de forma automática. Un entero sí puede pasarse a un parámetro float. La directiva debe estar al principio del archivo, antes de las instrucciones.

**Fuente:** 1.22. Funciones definidas por el usuario · PDF original UD2, págs. 82-83

---

## DWCS-R20-U2-080 · single

**PHP permite declarar dos funciones con el mismo nombre diferenciándolas únicamente por el tipo o número de parámetros, como en Java. ¿Verdadero o falso?**

1. Verdadero
2. Falso

Opciones correctas: 2

**Solución:** Falso. PHP no admite esa sobrecarga tradicional de funciones. Se puede utilizar un único nombre con parámetros opcionales u otras estrategias, pero no definir dos funciones con el mismo nombre en el mismo ámbito para resolver llamadas por su firma.

**Fuente:** 1.22. Funciones definidas por el usuario · PDF original UD2, pág. 82

---

## DWCS-R20-U2-081 · code

**Explica qué documenta cada etiqueta y qué parte del código establece realmente los tipos que PHP comprueba.**

```text
/**
 * Calcula el importe final.
 * @param float $precio Precio por unidad.
 * @param int $cantidad Número de unidades.
 * @return float Importe total.
 */
function total(float $precio, int $cantidad): float {
    return $precio * $cantidad;
}
```

**Solución:** La descripción indica la finalidad de la función. @param documenta tipo, nombre y significado de cada parámetro; @return documenta el resultado. Los tipos efectivos están en la declaración function, no en los comentarios PHPDoc. PHPDoc mejora la documentación y la asistencia del editor.

**Fuente:** 1.23. PHPDoc · PDF original UD2, págs. 84-85

---

## DWCS-R20-U2-111 · multi

**¿Qué afirmaciones sobre PHPDoc son correctas? Selecciona todas las correctas.**

1. Una etiqueta @param int obliga al intérprete a rechazar argumentos de otro tipo aunque no haya declaración de tipos.
2. @throws documenta excepciones que puede lanzar una función.
3. @return documenta el valor devuelto.
4. @param puede describir el tipo, nombre y finalidad del argumento.

Opciones correctas: 2, 3, 4

**Solución:** PHPDoc documenta el código y ayuda a las herramientas de desarrollo. Las tres etiquetas describen contratos y comportamiento; la comprobación efectiva de tipos depende de la firma PHP, no del comentario.

**Fuente:** 1.23. PHPDoc · PDF original UD2, págs. 84-85

---

## DWCS-R20-U2-082 · short

**¿Qué información debe contener una etiqueta @param y en qué se diferencia de @return y @throws?**

**Solución:** @param describe el tipo, nombre y significado de un parámetro. @return describe el tipo y significado del resultado. @throws documenta una excepción que puede lanzar la función. Estas etiquetas no sustituyen las declaraciones de tipos ni ejecutan validaciones.

**Fuente:** 1.23. PHPDoc · PDF original UD2, pág. 85

---

## DWCS-R20-U2-083 · short

**¿Qué diferencia hay entre include y require si el archivo que intentan incorporar no existe?**

**Solución:** include genera una advertencia y el script puede continuar. require provoca un error que impide continuar la ejecución normal. Ambos incorporan y ejecutan el código del fichero cuando la inclusión tiene éxito; require es adecuado cuando el archivo es imprescindible.

**Fuente:** 1.24. Include y require · PDF original UD2, pág. 86

---

## DWCS-R20-U2-086 · code

**Si este código está en /var/www/html/paginas/index.php, ¿qué fichero intenta cargar y qué evita require_once?**

```text
<?php
require_once __DIR__ . '/../funciones.php';
```

**Solución:** Busca /var/www/html/funciones.php. __DIR__ corresponde a /var/www/html/paginas y .. sube un directorio. require_once evita una segunda inclusión del mismo fichero durante la ejecución y detiene la ejecución normal si falta un archivo necesario.

**Fuente:** 1.24. Include y require · PDF original UD2, págs. 86-88

---

## DWCS-R20-U2-085 · short

**Diferencia __DIR__ y __FILE__. ¿Por qué resulta útil __DIR__ al construir rutas de inclusiones?**

**Solución:** __DIR__ contiene el directorio del archivo en el que aparece; __FILE__ contiene la ruta completa incluyendo el nombre del archivo. Construir la ruta con __DIR__ hace que se resuelva a partir de la ubicación del archivo actual, sin depender del directorio de trabajo.

**Fuente:** 1.24. Include y require · PDF original UD2, pág. 87

---

## DWCS-R20-U2-122 · short

**Completa la constante mágica que representa el directorio del fichero PHP actual y explica por qué resulta útil: require ____ . "/funciones.php";**

**Solución:** __DIR__. Representa el directorio del archivo en el que se escribe esa expresión. Así la inclusión se resuelve desde su ubicación y no depende del directorio de trabajo. __FILE__, en cambio, incluye también el nombre del archivo.

**Fuente:** 1.24. Include y require · PDF original UD2, pág. 87

---

## DWCS-R20-U2-084 · single

**Dos partes de un programa incluyen el mismo archivo que declara una función. ¿Qué instrucción utilizarías para exigir el archivo y evitar una segunda inclusión?**

1. include
2. require
3. include sin comprobar la existencia
4. require_once

Opciones correctas: 4

**Solución:** require_once exige el archivo y evita incluirlo de nuevo si ya se había cargado durante esa ejecución. require e include normales pueden repetir la inclusión; include_once evita repetirla, pero no tiene el mismo comportamiento de error que require si falta el archivo.

**Fuente:** 1.24. Include y require · PDF original UD2, pág. 88

---

## DWCS-R20-U2-087 · short

**¿Qué diferencia hay entre el ámbito local y el global de una variable en PHP?**

**Solución:** Una variable definida fuera de una función pertenece al ámbito global del script y no está disponible automáticamente dentro de una función. Una variable definida dentro de una función es local a ella. Para compartir datos se pueden pasar argumentos y devolver resultados o utilizar global cuando proceda.

**Fuente:** 1.25. Ámbito de las variables · PDF original UD2, págs. 89-90

---

## DWCS-R20-U2-088 · code

**¿Qué imprime este programa? Explica por qué la función no modifica la variable exterior.**

```text
<?php
$n = 10;
function cambiar() {
    $n = 3;
    echo $n . '|';
}
cambiar();
echo $n;
```

Salida esperada:
```text
3|10
```

**Solución:** Imprime 3|10. La asignación dentro de cambiar() crea o modifica una variable local distinta de la global. No se ha utilizado global ni se ha devuelto un valor para reasignar la variable exterior.

**Fuente:** 1.25. Ámbito de las variables · PDF original UD2, págs. 89-90

---

## DWCS-R20-U2-112 · multi

**¿Qué afirmaciones son correctas respecto al ámbito de las variables PHP? Selecciona todas las correctas.**

1. if y for crean siempre un ámbito local independiente.
2. global permite acceder a una variable del ámbito global desde una función.
3. Una función tiene su propio ámbito local.
4. Una variable asignada únicamente dentro de una rama puede quedar sin definir.

Opciones correctas: 2, 3, 4

**Solución:** Las funciones delimitan su propio ámbito, y global permite importar una variable del ámbito principal. Los bloques if y for no crean un ámbito local propio; aun así, una variable puede no existir si la instrucción que la asigna nunca se ejecuta.

**Fuente:** 1.25. Ámbito de las variables · PDF original UD2, págs. 89-92

---

## DWCS-R20-U2-089 · code

**¿Qué resultado obtiene la variable global después de dos llamadas?**

```text
<?php
$contador = 4;
function incrementar() {
    global $contador;
    $contador += 2;
}
incrementar();
incrementar();
echo $contador;
```

Salida esperada:
```text
8
```

**Solución:** Imprime 8. global permite acceder a la variable del ámbito principal desde la función. Cada llamada suma dos al mismo contador global: primero 6 y luego 8.

**Fuente:** 1.25. Ámbito de las variables · PDF original UD2, págs. 90-91

---

## DWCS-R20-U2-090 · code

**¿Qué valor se imprime fuera del bucle y por qué puede accederse a $i?**

```text
<?php
for ($i = 0; $i < 4; $i++) {
    $ultimo = $i;
}
echo $i . '|' . $ultimo;
```

Salida esperada:
```text
4|3
```

**Solución:** Imprime 4|3. En PHP, un for no crea un ámbito local independiente. $i conserva el valor con el que termina la condición y $ultimo el asignado en la última vuelta ejecutada.

**Fuente:** 1.25. Ámbito de las variables · PDF original UD2, pág. 91

---

## DWCS-R20-U2-091 · code

**De las variables $mensaje y $aviso, ¿cuál está definida al finalizar el condicional? ¿Qué riesgo habría al acceder directamente a $mensaje?**

```text
<?php
$nota = 3;
if ($nota >= 5) {
    $mensaje = 'Aprobado';
} else {
    $aviso = 'Suspenso';
}
```

**Solución:** Solo $aviso queda definida por las ramas del condicional, con el valor Suspenso. $mensaje no llega a asignarse porque su rama no se ejecuta. Acceder a ella directamente produce una advertencia de variable indefinida. No se trata de un ámbito local de if, sino de que la asignación nunca ocurrió.

**Fuente:** 1.25. Ámbito de las variables · PDF original UD2, pág. 92

---

## DWCS-R20-U2-092 · short

**¿Por qué strlen("María") devuelve 6 en UTF-8 cuando el nombre tiene cinco letras?**

**Solución:** strlen cuenta bytes, no caracteres Unicode. La í ocupa dos bytes en UTF-8, mientras que las otras cuatro letras ocupan uno cada una. mb_strlen("María", "UTF-8") cuenta los caracteres y devuelve 5, si la extensión está disponible.

**Fuente:** 1.26. Funciones para trabajar con cadenas · PDF original UD2, pág. 93

---

## DWCS-R20-U2-093 · code

**¿Qué valores devuelve str_contains() en estas llamadas? Explica por qué.**

```text
<?php
$texto = 'Aprendo PHP';
var_dump(str_contains($texto, 'PHP'));
var_dump(str_contains($texto, 'php'));
```

Salida esperada:
```text
bool(true)
bool(false)

```

**Solución:** Devuelve true y false respectivamente. La función busca un fragmento de texto distinguiendo mayúsculas de minúsculas; el segundo fragmento no coincide con las letras de la cadena.

**Fuente:** 1.26. Funciones para trabajar con cadenas · PDF original UD2, pág. 94

---

## DWCS-R20-U2-094 · code

**¿Qué texto conserva $texto y cuál se almacena en $nuevo?**

```text
<?php
$texto = 'PHP y PHP';
$nuevo = str_replace('PHP', 'Java', $texto);
echo $texto . '|' . $nuevo;
```

Salida esperada:
```text
PHP y PHP|Java y Java
```

**Solución:** Imprime PHP y PHP|Java y Java. str_replace devuelve una cadena con todas las apariciones sustituidas; no modifica automáticamente la variable original si no se le reasigna el resultado.

**Fuente:** 1.26. Funciones para trabajar con cadenas · PDF original UD2, pág. 94

---

## DWCS-R20-U2-095 · code

**Indica la salida entre corchetes y explica qué espacios elimina trim().**

```text
<?php
$nombre = '  ANA MARIA  ';
echo '[' . strtolower(trim($nombre)) . ']';
```

Salida esperada:
```text
[ana maria]
```

**Solución:** Imprime [ana maria]. trim elimina los espacios iniciales y finales, no el espacio entre palabras. strtolower convierte las letras ASCII a minúsculas. Para caracteres acentuados UTF-8, el temario recomienda las variantes mb_.

**Fuente:** 1.26. Funciones para trabajar con cadenas · PDF original UD2, págs. 95-96

---

## DWCS-R20-U2-096 · code

**¿Qué dos fragmentos se extraen de la cadena?**

```text
<?php
$codigo = 'DAW2026';
echo substr($codigo, 0, 3) . '|';
echo substr($codigo, 3);
```

Salida esperada:
```text
DAW|2026
```

**Solución:** Imprime DAW|2026. La primera llamada empieza en la posición 0 y extrae tres caracteres ASCII. La segunda empieza en la posición 3 y devuelve el resto de la cadena.

**Fuente:** 1.26. Funciones para trabajar con cadenas · PDF original UD2, pág. 97

---

## DWCS-R20-U2-097 · code

**Indica la salida y describe la transformación que realiza cada función.**

```text
<?php
$datos = 'PHP;HTML;CSS';
$lista = explode(';', $datos);
echo count($lista) . '|';
echo implode(' / ', $lista);
```

Salida esperada:
```text
3|PHP / HTML / CSS
```

**Solución:** Imprime 3|PHP / HTML / CSS. explode divide la cadena en tres entradas usando el punto y coma; implode vuelve a unirlas usando otro separador.

**Fuente:** 1.26. Funciones para trabajar con cadenas · PDF original UD2, págs. 98-99

---

## DWCS-R20-U2-098 · code

**Predice los tres booleanos de las comprobaciones de nombre de archivo.**

```text
<?php
$archivo = 'informe.PDF';
var_dump(str_starts_with($archivo, 'informe'));
var_dump(str_ends_with($archivo, '.pdf'));
var_dump(str_ends_with($archivo, '.PDF'));
```

Salida esperada:
```text
bool(true)
bool(false)
bool(true)

```

**Solución:** La primera y tercera devuelven true y la segunda false porque ambas funciones distinguen mayúsculas y minúsculas. Comprobar el sufijo de un archivo no garantiza que su contenido sea seguro.

**Fuente:** 1.26. Funciones para trabajar con cadenas · PDF original UD2, pág. 100

---

## DWCS-R20-U2-099 · code

**Explica por qué las dos condiciones muestran resultados diferentes aunque busquen el mismo texto.**

```text
<?php
$texto = 'PHP y SQL';
var_dump((bool) strpos($texto, 'PHP'));
var_dump(strpos($texto, 'PHP') !== false);
```

Salida esperada:
```text
bool(false)
bool(true)

```

**Solución:** La búsqueda encuentra PHP en la posición 0. Convertir ese entero a booleano produce false, mientras que compararlo estrictamente con false mediante !== produce true porque el entero 0 y el booleano false no son idénticos.

**Fuente:** 1.26. Funciones para trabajar con cadenas · PDF original UD2, págs. 101-102

---

## DWCS-R20-U2-100 · short

**¿Qué devuelve strpos() cuando encuentra el texto al principio, y cómo se debe comprobar si lo ha encontrado en cualquier posición?**

**Solución:** Devuelve el entero 0 cuando el fragmento empieza en la primera posición y false si no aparece. Para distinguirlos debe usarse una comparación estricta, por ejemplo strpos($texto, $busqueda) !== false. Una condición basada solo en la conversión a booleano confunde ambos casos.

**Fuente:** 1.26. Funciones para trabajar con cadenas · PDF original UD2, págs. 101-102

---

## DWCS-R20-U2-113 · single

**¿Qué expresión comprueba correctamente si el texto buscado aparece en cualquier posición de una cadena?**

1. strpos($texto, $busqueda) > 0
2. strpos($texto, $busqueda) !== false
3. (bool) strpos($texto, $busqueda)
4. strpos($texto, $busqueda) != false

Opciones correctas: 2

**Solución:** strpos devuelve un entero, incluido 0, o false. La comparación estricta con false conserva la distinción entre posición 0 y ausencia. Las otras opciones excluyen o confunden el caso de coincidencia al comienzo.

**Fuente:** 1.26. Funciones para trabajar con cadenas · PDF original UD2, págs. 101-102

---

## DWCS-R20-U2-123 · code

**Se recibe un POST con cantidad="3" y precio="8". ¿Qué muestra el fragmento? ¿Se mostraría el mismo resultado al visitar la página mediante GET, aunque la URL contuviese esos parámetros?**

```text
<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $cantidad = (int) ($_POST['cantidad'] ?? 0);
    $precio = (int) ($_POST['precio'] ?? 0);
    echo $cantidad * $precio;
}
```

**Solución:** Para el POST se muestra 24. Los valores llegan como cadenas y los casts los convierten a enteros antes de multiplicarlos. En GET no se ejecuta el bloque porque REQUEST_METHOD no es POST. Los casts no sustituyen la validación del formato o del rango de los datos.

**Fuente:** 1.17. Formularios HTML: GET y POST · PDF original UD2, págs. 53-56

---

## DWCS-R20-U2-124 · code

**¿Qué total muestra este programa y qué representa cada uno de los dos foreach?**

```text
<?php
$tabla = [[2, 4], [7, 8]];
$total = 0;
foreach ($tabla as $fila) {
    foreach ($fila as $valor) {
        $total += $valor;
    }
}
echo $total;
```

Salida esperada:
```text
21
```

**Solución:** Muestra 21. El primer foreach recorre las dos filas y el segundo sus valores: 2 + 4 + 7 + 8 = 21. Como el acumulador se inicializa fuera de ambos bucles, se obtiene el total de la matriz, no una suma independiente por fila.

**Fuente:** 1.15. Crear y recorrer arrays multidimensionales · PDF original UD2, págs. 45-47

---

## DWCS-R20-U2-125 · single

**Una función recibe un precio obligatorio y una cantidad opcional cuyo valor por defecto es 1. ¿Qué firma coloca correctamente los parámetros y declara un retorno decimal?**

1. function total(int $cantidad = 1, float $precio): float
2. function total(float $precio, int $cantidad = 1): float
3. function total(float $precio, int $cantidad): float
4. function total(float $precio = 1, int $cantidad): int

Opciones correctas: 2

**Solución:** La firma correcta declara primero el parámetro obligatorio float $precio y después int $cantidad = 1. El tipo de retorno float se escribe tras los paréntesis, precedido de dos puntos. Los parámetros opcionales deben situarse después de los obligatorios.

**Fuente:** 1.22. Funciones definidas por el usuario · PDF original UD2, págs. 80-82

---

## DWCS-R20-U2-126 · code

**¿Qué dos errores de documentación encuentras en este DocBlock al compararlo con la firma de la función? ¿Cambian esos errores el tipo que PHP comprueba?**

```text
<?php
/**
 * Calcula el importe de dos unidades.
 * @param int $precio Precio unitario.
 * @return int Importe total.
 */
function calcular(float $precio): float {
    return $precio * 2;
}
```

**Solución:** La etiqueta @param debería documentar float $precio, no int $precio. La etiqueta @return también debería indicar float, no int. El DocBlock documenta el contrato y ayuda al editor, pero los tipos efectivos están en la firma de la función. PHP no cambia su comprobación de tipos por estas etiquetas incorrectas.

**Fuente:** 1.23. PHPDoc · PDF original UD2, págs. 84-85

---

## DWCS-R20-U3-001 · order

**Ordena las etapas del intercambio HTTP sobre TCP que describe el temario.**

1. El cliente abre una conexión TCP.
2. El cliente envía una petición HTTP.
3. El cliente recibe y lee la respuesta HTTP.
4. Se cierra o reutiliza la conexión.

**Solución:** En el flujo HTTP sobre TCP, primero se establece la conexión, se envía la petición y se lee la respuesta. La conexión puede cerrarse o reutilizarse para más intercambios. Reutilizarla no significa que HTTP conserve automáticamente el estado de la aplicación.

**Fuente:** 1. HTTP: Protocolo sin estado · PDF original UD3, pág. 1

---

## DWCS-R20-U3-002 · develop

**¿Qué significa que HTTP sea un protocolo sin estado? Explica por qué reutilizar una conexión TCP no permite por sí solo conservar una cesta de compra.**

**Solución:** HTTP procesa cada petición de forma independiente: el protocolo no mantiene automáticamente los datos de las interacciones anteriores del cliente. Reutilizar TCP permite enviar varias peticiones sobre la misma conexión, pero no crea una cesta ni identifica de manera persistente al usuario. Para mantener información se necesitan mecanismos adicionales, como cookies y sesiones, que permiten relacionar las peticiones con el mismo contexto.

**Fuente:** 1. HTTP: Protocolo sin estado · PDF original UD3, págs. 1-3

---

## DWCS-R20-U3-003 · single

**Un navegador envía dos peticiones HTTP por la misma conexión TCP. ¿Qué puede afirmarse sobre la información de la primera petición?**

1. La segunda petición incorpora automáticamente todos los campos de la primera.
2. La reutilización de TCP crea automáticamente una sesión PHP.
3. El servidor debe guardar las variables anteriores en una cookie con todos sus datos.
4. HTTP no conserva automáticamente el estado de aplicación entre ambas peticiones.

Opciones correctas: 4

**Solución:** Reutilizar TCP evita abrir una conexión nueva, pero no modifica el carácter sin estado de HTTP. El mantenimiento de datos requiere mecanismos de aplicación, como cookies o una sesión identificada por un SID.

**Fuente:** 1. HTTP: Protocolo sin estado · PDF original UD3, págs. 1-3

---

## DWCS-R20-U3-004 · code

**Identifica el método, la ruta, la versión del protocolo y la preferencia de idioma de esta petición.**

```text
GET /catalogo HTTP/1.1
Host: ejemplo.com
Accept-Language: fr
```

**Solución:** El método es GET; la ruta solicitada es /catalogo; la versión es HTTP/1.1. Host identifica el servidor solicitado y Accept-Language indica que el cliente prefiere contenido en francés. Es una petición, no una respuesta.

**Fuente:** 1. HTTP: Protocolo sin estado · PDF original UD3, págs. 1-2

---

## DWCS-R20-U3-005 · code

**Identifica el código de estado, su significado, el tipo de contenido y el papel de Content-Length.**

```text
HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 150
```

**Solución:** 200 OK indica que la petición se ha atendido correctamente. Content-Type declara que el contenido es HTML. Content-Length indica una longitud de 150 bytes del contenido en esta respuesta; no es el número de caracteres del encabezado ni el código de estado.

**Fuente:** 1. HTTP: Protocolo sin estado · PDF original UD3, págs. 1-2

---

## DWCS-R20-U3-063 · short

**En la imagen, identifica la ruta solicitada, el método y la versión HTTP. ¿Qué indica Accept-Language?**

![Figura del temario](public/temario/dwcs-r20-peticion.png)

**Solución:** La ruta es /, el método es GET y la versión es HTTP/1.1. Accept-Language: fr indica una preferencia de idioma francés. Host identifica el servidor al que se dirige la petición; ambos campos son cabeceras.

**Fuente:** 1. HTTP: Protocolo sin estado · PDF original UD3, pág. 2

---

## DWCS-R20-U3-006 · short

**Define una cookie HTTP e indica dónde se almacena y cuándo vuelve al servidor.**

**Solución:** Una cookie es información identificada por un nombre y valor, que el servidor puede enviar al navegador mediante la cabecera Set-Cookie. El navegador la almacena y, si sigue siendo válida y se cumplen sus condiciones de envío, la incorpora a peticiones posteriores mediante la cabecera Cookie. Permite mantener preferencias o identificadores entre peticiones.

**Fuente:** 2. Cookies en PHP · PDF original UD3, págs. 3-4

---

## DWCS-R20-U3-007 · order

**Ordena las fases del ciclo de vida de una cookie creada por el servidor.**

1. El navegador solicita una página.
2. El servidor responde con Set-Cookie.
3. El navegador almacena la cookie recibida.
4. El navegador envía la cookie en una nueva petición compatible.
5. PHP recibe el valor en $_COOKIE.

**Solución:** Set-Cookie pertenece a la respuesta y Cookie a la petición posterior. PHP no recibe la cookie recién creada en $_COOKIE hasta que el navegador la envía de vuelta. Para ello debe haberla aceptado y debe cumplir las condiciones de ruta, dominio, duración y seguridad.

**Fuente:** 2. Cookies en PHP · PDF original UD3, pág. 4

---

## DWCS-R20-U3-008 · develop

**Describe el ciclo de vida completo de una cookie desde la primera petición HTTP hasta que PHP puede consultar su valor en $_COOKIE.**

**Solución:** El navegador envía una petición. El servidor decide crear una cookie y responde con una cabecera Set-Cookie que incluye su nombre, valor y atributos. El navegador almacena la cookie si la acepta. En una petición posterior compatible, la envía mediante la cabecera Cookie. El servidor recibe ese valor y PHP lo expone en $_COOKIE. Si caduca, se elimina o no cumple las condiciones, no se enviará.

**Fuente:** 2. Cookies en PHP · PDF original UD3, pág. 4

---

## DWCS-R20-U3-009 · single

**¿Qué combinación de cabeceras corresponde a la creación de una cookie y a su envío posterior al servidor?**

1. Cookie en ambas direcciones, sin ninguna otra cabecera.
2. Cookie en la respuesta y Set-Cookie en la petición.
3. Location en la respuesta y Content-Type en la petición.
4. Set-Cookie en la respuesta y Cookie en la petición.

Opciones correctas: 4

**Solución:** Set-Cookie solicita al navegador almacenar o actualizar la cookie. Cookie es la cabecera que el navegador utiliza para enviar los valores almacenados al servidor en una petición compatible.

**Fuente:** 2. Cookies en PHP · PDF original UD3, pág. 4

---

## DWCS-R20-U3-070 · short

**Completa las cabeceras HTTP: el servidor solicita almacenar una cookie mediante ____ y el navegador la devuelve en una nueva petición mediante ____.**

**Solución:** Set-Cookie en la respuesta y Cookie en la petición. El navegador almacena la cookie si la acepta y la envía posteriormente cuando sigue siendo válida y compatible con los atributos configurados.

**Fuente:** 2. Cookies en PHP · PDF original UD3, pág. 4

---

## DWCS-R20-U3-010 · short

**¿Cuáles son las dos formas de utilizar setcookie() que presentan los apuntes y qué ventaja tiene la sintaxis con array asociativo?**

**Solución:** Puede utilizarse una lista de argumentos posicionales o pasar un array asociativo de opciones después del nombre y valor. La segunda forma está disponible desde PHP 7.3 y permite identificar las opciones por su nombre e incluir samesite de manera explícita.

**Fuente:** 2.1. Creación y configuración de cookies en PHP · PDF original UD3, págs. 5-6

---

## DWCS-R20-U3-011 · code

**Clasifica las tres llamadas como cookie de sesión, persistente o solicitud de eliminación. Justifica cada caso.**

```text
<?php
setcookie('a', '1');
setcookie('b', '1', time() + 3600);
setcookie('c', '', time() - 3600);
```

**Solución:** a es una cookie de sesión del navegador porque no se especifica caducidad. b es persistente y caduca una hora después del instante actual. c solicita eliminar la cookie correspondiente porque su caducidad está en el pasado. La eliminación requiere identificar la misma cookie mediante nombre, ruta y dominio.

**Fuente:** 2.1. Creación y configuración de cookies en PHP · PDF original UD3, pág. 7

---

## DWCS-R20-U3-012 · short

**¿Qué representa el parámetro expires y qué diferencia hay entre asignarle 0, una fecha futura y una fecha pasada?**

**Solución:** expires expresa la fecha de caducidad como marca de tiempo Unix en segundos. 0 crea una cookie de sesión del navegador, que normalmente se elimina al cerrar la sesión del navegador. Una fecha futura permite persistirla hasta entonces y una pasada permite solicitar su eliminación.

**Fuente:** 2.1. Creación y configuración de cookies en PHP · PDF original UD3, pág. 7

---

## DWCS-R20-U3-066 · single

**¿Qué opción crea una cookie persistente que caduca aproximadamente una hora después de la llamada?**

1. setcookie('idioma', 'gl', 0);
2. setcookie('idioma', 'gl', time() + 3600);
3. setcookie('idioma', 'gl', time() - 3600);
4. setcookie('idioma', 'gl', 3600);

Opciones correctas: 2

**Solución:** La fecha de caducidad se expresa como marca Unix absoluta. time()+3600 suma una hora al instante actual; 3600 por sí solo representa una fecha de 1970, 0 indica una cookie de sesión y restar 3600 solicita una fecha pasada.

**Fuente:** 2.1. Creación y configuración de cookies en PHP · PDF original UD3, pág. 7

---

## DWCS-R20-U3-013 · code

**Suponiendo peticiones del mismo sitio y dominio, HTTPS y una cookie aceptada y no caducada, ¿se enviará la cookie a /tienda/productos/ y a /admin/ respectivamente?**

```text
<?php
setcookie('tema', 'oscuro', [
    'path' => '/tienda/'
]);
```

**Solución:** Se enviará a /tienda/productos/ porque pertenece a la ruta configurada, pero no a /admin/ porque está fuera de ella. path se refiere a la ruta de la URL, no al directorio del sistema de archivos del usuario.

**Fuente:** 2.1. Creación y configuración de cookies en PHP · PDF original UD3, pág. 8

---

## DWCS-R20-U3-014 · short

**Si una cookie se crea en www.ejemplo.com sin atributo domain, ¿se enviará también a tienda.ejemplo.com? ¿Qué cambiaría al indicar domain="ejemplo.com"?**

**Solución:** Sin domain, la cookie queda asociada al host que la estableció y no se envía a otro subdominio. Con domain="ejemplo.com", puede enviarse al dominio y sus subdominios, si cumple el resto de condiciones. No se puede establecer una cookie para un dominio ajeno.

**Fuente:** 2.1. Creación y configuración de cookies en PHP · PDF original UD3, pág. 8

---

## DWCS-R20-U3-015 · short

**Diferencia secure y httponly: ¿qué restringe cada opción y qué riesgo ayuda a reducir?**

**Solución:** secure restringe el envío a conexiones HTTPS, evitando transmitir la cookie por HTTP sin cifrar. httponly impide su lectura directa mediante JavaScript, reduciendo el riesgo de robo del identificador por scripts maliciosos. HttpOnly no impide que el navegador envíe la cookie ni evita por sí solo todos los ataques XSS.

**Fuente:** 2.1. Creación y configuración de cookies en PHP · PDF original UD3, pág. 9

---

## DWCS-R20-U3-016 · multi

**Selecciona todas las afirmaciones correctas sobre una cookie con secure=true y httponly=true.**

1. JavaScript no puede leerla directamente mediante document.cookie.
2. Su contenido se cifra automáticamente en el almacenamiento local.
3. El navegador deja de enviarla al servidor incluso mediante HTTPS.
4. Se restringe su envío a HTTPS en el caso habitual.

Opciones correctas: 1, 4

**Solución:** Secure controla el transporte; HttpOnly controla el acceso directo desde JavaScript. Ambas opciones pueden coexistir con el envío normal por HTTPS y ninguna cifra automáticamente el almacenamiento del navegador.

**Fuente:** 2.1. Creación y configuración de cookies en PHP · PDF original UD3, pág. 9

---

## DWCS-R20-U3-017 · develop

**Compara las políticas SameSite Strict, Lax y None. Indica qué requisito tiene None y qué tipo de ataque ayuda a reducir este atributo.**

**Solución:** Strict restringe el envío a peticiones del mismo sitio. Lax permite también determinadas navegaciones principales desde otros sitios, como seguir un enlace GET, pero restringe las peticiones POST entre sitios y otras solicitudes. None permite el envío entre sitios y requiere Secure. SameSite ayuda a reducir ataques CSRF al limitar el envío automático de cookies en peticiones originadas desde otros sitios.

**Fuente:** 2.1. Creación y configuración de cookies en PHP · PDF original UD3, pág. 9

---

## DWCS-R20-U3-061 · single

**Una cookie debe poder enviarse en contextos entre sitios según la política SameSite. ¿Qué configuración es compatible con ese objetivo?**

1. SameSite=Strict y HttpOnly=true.
2. SameSite=None y Secure=false.
3. SameSite=Lax y path=/ únicamente.
4. SameSite=None y Secure=true.

Opciones correctas: 4

**Solución:** None permite el envío entre sitios y requiere Secure. Strict es la opción más restrictiva; Lax no permite todos los contextos entre sitios. HttpOnly y path resuelven problemas distintos.

**Fuente:** 2.1. Creación y configuración de cookies en PHP · PDF original UD3, pág. 9

---

## DWCS-R20-U3-018 · code

**Interpreta todos los atributos de esta cookie y explica si puede enviarse mediante HTTP o consultarse con document.cookie.**

```text
<?php
setcookie('tema', 'oscuro', [
    'expires' => time() + 60 * 60 * 24 * 30,
    'path' => '/',
    'secure' => true,
    'httponly' => true,
    'samesite' => 'Lax'
]);
```

**Solución:** Almacena el valor oscuro con nombre tema durante 30 días; path / abarca las rutas del sitio. Secure limita su envío a HTTPS y HttpOnly impide su lectura directa desde JavaScript. Lax permite las peticiones del mismo sitio y determinadas navegaciones principales entre sitios. Se presupone que el navegador acepta la cookie y que el resto de condiciones se cumple.

**Fuente:** 2.1. Creación y configuración de cookies en PHP · PDF original UD3, pág. 10

---

## DWCS-R20-U3-019 · code

**En la primera visita no existe la cookie idioma. ¿Qué imprime este script en esa petición, y qué imprimiría si se recarga tras aceptar la cookie?**

```text
<?php
setcookie('idioma', 'gl');
echo $_COOKIE['idioma'] ?? 'sin cookie';
```

**Solución:** En la primera petición imprime sin cookie, porque setcookie prepara una cabecera de respuesta y no modifica automáticamente $_COOKIE. En la siguiente petición compatible, el navegador devuelve idioma=gl y PHP imprime gl. La primera ejecución no puede leer el dato que todavía no ha recibido.

**Fuente:** 2.2. Consulta y eliminación de cookies en PHP · PDF original UD3, pág. 11

---

## DWCS-R20-U3-020 · short

**¿Por qué redirigir mediante header("Location: index.php") puede permitir consultar una cookie recién creada y por qué se añade exit()?**

**Solución:** La redirección indica al navegador que realice otra petición. Si ha almacenado la cookie y sus atributos permiten enviarla, PHP la recibe en esa nueva petición. exit() detiene el script actual para evitar que ejecute instrucciones posteriores a la redirección.

**Fuente:** 2.2. Consulta y eliminación de cookies en PHP · PDF original UD3, pág. 11

---

## DWCS-R20-U3-064 · short

**En el esquema, ¿qué cabecera provoca que el navegador solicite una segunda URL y qué significan los códigos 301 y 200?**

![Figura del temario](public/temario/dwcs-r20-redirect.png)

**Solución:** Location indica al navegador la nueva URL. 301 Moved Permanently indica una redirección permanente; el navegador realiza otra petición a la nueva dirección, que en el ejemplo recibe 200 OK. El código 301 del diagrama es un ejemplo de redirección, no el código obligatorio de todas las llamadas PHP a header(Location).

**Fuente:** 2.2. Consulta y eliminación de cookies en PHP · PDF original UD3, pág. 11

---

## DWCS-R20-U3-021 · code

**La cookie tema se creó con path=/tienda/ y sin domain. ¿Es suficiente esta llamada para eliminarla? Explica qué parámetro debe coincidir.**

```text
<?php
setcookie('tema', '', [
    'expires' => time() - 3600,
    'path' => '/'
]);
```

**Solución:** No elimina necesariamente la cookie original: la ruta / no coincide con /tienda/. Debe usarse el mismo nombre, dominio y ruta de la cookie que se desea caducar. Se enviaría la misma llamada con path=/tienda/ y caducidad pasada, desde el host correspondiente.

**Fuente:** 2.2. Consulta y eliminación de cookies en PHP · PDF original UD3, pág. 12

---

## DWCS-R20-U3-022 · short

**¿Por qué setcookie() y header() se suelen ejecutar antes de echo o del HTML de la página?**

**Solución:** Ambas funciones modifican cabeceras HTTP de la respuesta. Una vez enviadas las cabeceras y comenzado el cuerpo, no pueden añadirse normalmente esas cabeceras. Colocarlas antes de generar salida evita el problema, salvo que el entorno esté almacenando temporalmente la salida mediante buffering.

**Fuente:** 2.2. Consulta y eliminación de cookies en PHP · PDF original UD3, pág. 12

---

## DWCS-R20-U3-023 · single

**Si setcookie() devuelve true, queda garantizado que el navegador ha almacenado la cookie. ¿Verdadero o falso?**

1. Verdadero
2. Falso

Opciones correctas: 2

**Solución:** Falso. true indica que PHP ha podido preparar la cabecera de envío. El navegador todavía puede rechazar la cookie por sus políticas, atributos o configuración. Se puede comprobar posteriormente si la envía de vuelta.

**Fuente:** 2.2. Consulta y eliminación de cookies en PHP · PDF original UD3, pág. 12

---

## DWCS-R20-U3-024 · short

**¿Qué diferencia hay entre consultar una cookie en Almacenamiento y observar las cabeceras de una petición en la pestaña Red del navegador?**

**Solución:** Almacenamiento muestra las cookies guardadas por el navegador, con sus valores y atributos. Red permite inspeccionar una petición concreta y su respuesta, incluyendo las cookies y cabeceras intercambiadas. Así se distingue si la cookie existe localmente de si se ha enviado en una petición determinada.

**Fuente:** 2.3. Cómo ver las cookies en el navegador · PDF original UD3, págs. 13-14

---

## DWCS-R20-U3-025 · short

**Según el marco normativo explicado en los apuntes, ¿qué diferencia hay entre cookies estrictamente necesarias y cookies de publicidad personalizada respecto al consentimiento?**

**Solución:** El temario distingue las cookies estrictamente necesarias para prestar un servicio solicitado, que no requieren consentimiento, de las cookies no necesarias como las de publicidad personalizada, que requieren información clara y consentimiento previo. El apartado relaciona la LSSI-CE con el uso de cookies y RGPD/LOPDGDD con el tratamiento de datos personales.

**Fuente:** 2.4. Marco normativo · PDF original UD3, pág. 15

---

## DWCS-R20-U3-026 · short

**Según el ejemplo de Firefox de los apuntes, ¿qué sucede con las cookies de seguimiento al cerrar la última ventana de navegación privada?**

**Solución:** Se eliminan las cookies de seguimiento de los sitios visitados durante esa navegación privada, junto con el historial de esa sesión privada. No significa que HTTP deje de enviar cookies mientras la ventana privada está abierta.

**Fuente:** 2.5. Navegación privada y cookies · PDF original UD3, pág. 16

---

## DWCS-R20-U3-027 · develop

**Define una sesión PHP y explica la diferencia entre almacenar el carrito de compra en una cookie y almacenarlo en una sesión.**

**Solución:** Una sesión es un contexto que permite mantener información entre peticiones HTTP durante un período de tiempo. En PHP, normalmente se guarda un SID en una cookie del navegador y los datos de la sesión en el servidor. Si se guarda el carrito directamente en una cookie, sus datos quedan en el cliente y pueden manipularse. Si se almacena en sesión, el cliente envía el identificador y el servidor recupera el carrito asociado a él.

**Fuente:** 3. Uso de sesiones en PHP · PDF original UD3, págs. 16-17

---

## DWCS-R20-U3-067 · multi

**Selecciona las afirmaciones correctas sobre el mecanismo habitual de sesiones PHP.**

1. Los datos de $_SESSION se almacenan habitualmente en el servidor.
2. El navegador conserva un identificador de sesión en una cookie.
3. PHP puede recuperar los datos asociados al SID en peticiones posteriores.
4. Toda sesión implica que el usuario está autenticado.

Opciones correctas: 1, 2, 3

**Solución:** El SID permite relacionar peticiones y recuperar los datos guardados por el servidor. La cookie no necesita contener todos los datos de sesión. También pueden existir sesiones de visitantes anónimos.

**Fuente:** 3. Uso de sesiones en PHP · PDF original UD3, págs. 16-22

---

## DWCS-R20-U3-028 · order

**Ordena los pasos del funcionamiento de una sesión PHP que utiliza cookies.**

1. El servidor crea una sesión y genera un SID.
2. El navegador recibe y almacena el SID mediante una cookie.
3. El navegador envía el SID en una nueva petición.
4. El servidor localiza y recupera los datos asociados a ese SID.

**Solución:** El SID relaciona las peticiones del mismo contexto con los datos guardados en el servidor. La cookie contiene el identificador, no necesariamente los datos de la sesión. El servidor recupera el estado a partir de ese identificador.

**Fuente:** 3. Uso de sesiones en PHP · PDF original UD3, pág. 17

---

## DWCS-R20-U3-029 · short

**¿Por qué los apuntes desaconsejan transmitir el identificador de sesión en la URL?**

**Solución:** Porque puede quedar expuesto en el historial, en los registros del servidor o en enlaces que se compartan. Quien obtenga un identificador válido podría acceder a una sesión ajena. Por ello se recomienda transmitirlo mediante cookies configuradas adecuadamente.

**Fuente:** 3. Uso de sesiones en PHP · PDF original UD3, pág. 17

---

## DWCS-R20-U3-030 · short

**¿Qué hace session_start() cuando llega una petición con un SID válido y qué ocurre si no existe un SID válido?**

**Solución:** PHP inicia o recupera una sesión. Si recibe un identificador válido asociado a datos existentes, recupera esos datos en $_SESSION. Si no existe un SID válido, inicia una sesión nueva. Debe llamarse en las páginas que necesitan utilizar la sesión, antes de enviar contenido.

**Fuente:** 3. Uso de sesiones en PHP · PDF original UD3, pág. 18

---

## DWCS-R20-U3-031 · code

**Un navegador visita por primera vez esta página sin datos de sesión anteriores y la recarga dos veces, conservando el mismo SID. ¿Qué se imprime en cada una de las tres peticiones?**

```text
<?php
session_start();
if (!isset($_SESSION['visitas'])) {
    $_SESSION['visitas'] = 0;
}
$_SESSION['visitas']++;
echo $_SESSION['visitas'];
```

**Solución:** Se imprime 1, después 2 y finalmente 3. En la primera petición no existe visitas y se inicializa a 0 antes de incrementarla. En las siguientes, session_start recupera el valor guardado y el incremento se aplica al valor anterior.

**Fuente:** 3. Uso de sesiones en PHP · PDF original UD3, págs. 18-20

---

## DWCS-R20-U3-032 · single

**La existencia de una cookie PHPSESSID demuestra que el visitante ha iniciado sesión con credenciales válidas. ¿Verdadero o falso?**

1. Verdadero
2. Falso

Opciones correctas: 2

**Solución:** Falso. Se puede crear una sesión para un visitante anónimo, por ejemplo para mantener un contador o una cesta. La autenticación exige comprobar su identidad y guardar información que indique que se ha autenticado.

**Fuente:** 3. Uso de sesiones en PHP · PDF original UD3, pág. 21

---

## DWCS-R20-U3-033 · short

**En una instalación XAMPP con el gestor de sesión files, el navegador contiene PHPSESSID=abc123. ¿Dónde buscarías los datos de sesión y qué indica visitas|i:3; dentro del fichero?**

**Solución:** En la configuración habitual de los apuntes se busca C:\xampp\tmp\sess_abc123. La representación visitas|i:3; indica una variable de sesión llamada visitas, de tipo entero, con valor 3. El navegador guarda el SID; el archivo del servidor contiene los datos asociados.

**Fuente:** 3. Uso de sesiones en PHP · PDF original UD3, págs. 21-22

---

## DWCS-R20-U3-071 · short

**Completa el nombre predeterminado de la cookie que PHP utiliza para transportar el SID y explica si contiene todos los datos de sesión.**

**Solución:** PHPSESSID. Su valor identifica la sesión. En el modelo descrito en los apuntes, los datos como usuario o visitas se almacenan en el servidor, normalmente en un fichero asociado al SID, no dentro de esa cookie.

**Fuente:** 3. Uso de sesiones en PHP · PDF original UD3, págs. 21-22

---

## DWCS-R20-U3-034 · code

**En una sesión nueva sin datos previos, ¿qué claves y valores quedan después de ejecutar este fragmento completo? ¿Se destruye la sesión?**

```text
<?php
session_start();
$_SESSION['usuario'] = 'Ana';
$_SESSION['cesta'] = [3, 5];
unset($_SESSION['cesta']);
```

**Solución:** Se elimina únicamente la clave cesta. La clave usuario conserva Ana y la sesión sigue activa. Puede emplearse para vaciar una cesta sin cerrar la sesión del usuario.

**Fuente:** 3.1. Eliminación de variables y destrucción de sesiones · PDF original UD3, págs. 23-24

---

## DWCS-R20-U3-035 · develop

**Compara unset($_SESSION["cesta"]), session_unset() y session_destroy(), incluyendo su efecto sobre el SID y las variables disponibles durante la petición.**

**Solución:** unset elimina una entrada concreta y conserva el resto. session_unset vacía todas las variables de la sesión activa, sin destruirla. session_destroy elimina los datos de la sesión actual almacenados en el servidor, pero no borra automáticamente la cookie del navegador ni garantiza que $_SESSION quede vacío durante esa ejecución. Para cerrar completamente la sesión se deben tratar también las variables en memoria y la cookie.

**Fuente:** 3.1. Eliminación de variables y destrucción de sesiones · PDF original UD3, págs. 23-24

---

## DWCS-R20-U3-062 · multi

**¿Qué afirmaciones describen correctamente session_destroy()? Selecciona todas las correctas.**

1. No elimina automáticamente la cookie PHPSESSID.
2. No garantiza que el array $_SESSION quede vacío durante el script actual.
3. Destruye los datos almacenados en el servidor para la sesión actual.
4. Elimina todos los archivos de sesión de todos los usuarios.

Opciones correctas: 1, 2, 3

**Solución:** session_destroy actúa sobre los datos de la sesión actual. No se aplica a las demás sesiones y no sustituye al vaciado de variables ni a la eliminación de la cookie del navegador.

**Fuente:** 3.1. Eliminación de variables y destrucción de sesiones · PDF original UD3, págs. 23-24

---

## DWCS-R20-U3-036 · match

**Relaciona cada función de sesión con su finalidad.**

- session_id() → Consultar o establecer el identificador
- session_name() → Consultar o establecer el nombre de la sesión
- session_save_path() → Consultar o establecer la ruta de almacenamiento
- session_status() → Consultar el estado de la sesión

**Solución:** Estas funciones permiten consultar o configurar aspectos del mecanismo de sesión. No debe confundirse session_name, que por defecto es PHPSESSID, con session_id, que identifica una sesión particular.

**Fuente:** 3.2. Funciones y directivas de sesión en PHP · PDF original UD3, pág. 25

---

## DWCS-R20-U3-037 · match

**Relaciona cada directiva PHP con su función en el mecanismo de sesiones.**

- session.name → Nombre de la cookie de identificación
- session.save_handler → Mecanismo que almacena datos de sesión
- session.save_path → Ruta de los archivos de sesión
- session.auto_start → Inicio automático de sesión
- session.cookie_lifetime → Duración de la cookie de sesión en segundos

**Solución:** Las directivas configuran aspectos diferentes. El gestor files almacena archivos en session.save_path. session.cookie_lifetime controla la cookie del navegador, no garantiza por sí sola el tiempo que se conservarán los datos en el servidor.

**Fuente:** 3.2. Funciones y directivas de sesión en PHP · PDF original UD3, pág. 26

---

## DWCS-R20-U3-038 · short

**¿Qué diferencia existe entre session.use_cookies y session.use_only_cookies?**

**Solución:** session.use_cookies indica si PHP utiliza cookies para transmitir el identificador de sesión. session.use_only_cookies restringe la transmisión del identificador a cookies, evitando otros mecanismos como la URL. Los apuntes indican que esta última está activada de forma predeterminada.

**Fuente:** 3.2. Funciones y directivas de sesión en PHP · PDF original UD3, pág. 26

---

## DWCS-R20-U3-039 · develop

**Define autenticación e identifica cinco mecanismos estudiados, explicando brevemente cómo verifica la identidad cada uno.**

**Solución:** La autenticación comprueba que un usuario o aplicación es quien afirma ser. Los mecanismos del temario son: usuario y contraseña (comprobación de credenciales); certificados digitales (acreditación mediante certificado); tokens o llaves de seguridad (elemento físico o digital); biometría (característica física o de comportamiento); autenticación federada (delegación de la comprobación en un proveedor de identidad externo).

**Fuente:** 4. Autenticación de usuarios · PDF original UD3, pág. 27

---

## DWCS-R20-U3-040 · match

**Relaciona cada situación con el mecanismo de autenticación que ejemplifica.**

- Introducir credenciales propias del sitio → Usuario y contraseña
- Usar un certificado electrónico de identidad → Certificado digital
- Utilizar una llave de seguridad USB → Token o llave de seguridad
- Identificarse por huella dactilar → Biometría
- Acceder mediante una cuenta de un proveedor externo → Autenticación federada

**Solución:** Cada caso corresponde a una forma distinta de acreditar identidad. Los mecanismos pueden combinarse para aumentar la protección cuando pertenecen a categorías de factores diferentes.

**Fuente:** 4. Autenticación de usuarios · PDF original UD3, pág. 27

---

## DWCS-R20-U3-041 · short

**¿Qué es la autenticación multifactor y cuáles son sus tres categorías de factores? Proporciona un ejemplo de dos factores diferentes.**

**Solución:** MFA combina al menos dos factores de categorías distintas: algo que se conoce (contraseña o PIN), algo que se posee (teléfono, tarjeta o llave) y algo que se es (rasgo biométrico). Una contraseña más un código temporal recibido en un teléfono combina conocimiento y posesión.

**Fuente:** 4. Autenticación de usuarios · PDF original UD3, pág. 27

---

## DWCS-R20-U3-042 · single

**¿Cuál de estas combinaciones representa dos factores de categorías distintas según los apuntes?**

1. Dos contraseñas distintas memorizadas.
2. Contraseña y segundo PIN memorizado.
3. Contraseña y código temporal recibido en el teléfono.
4. Dos preguntas secretas de conocimiento.

Opciones correctas: 3

**Solución:** La contraseña pertenece a conocimiento y el código recibido en el dispositivo demuestra posesión. Las demás combinaciones repiten la misma categoría de conocimiento, aunque soliciten dos datos diferentes.

**Fuente:** 4. Autenticación de usuarios · PDF original UD3, pág. 27

---

## DWCS-R20-U3-043 · short

**Distingue OAuth 2.0 y OpenID Connect en un sistema de identidad federada.**

**Solución:** OAuth 2.0 permite autorizar a una aplicación para acceder a determinados recursos de otro servicio con los permisos concedidos. OpenID Connect añade una capa de identidad sobre OAuth 2.0 que permite autenticar al usuario. Autorizar el acceso a recursos y verificar la identidad son objetivos distintos.

**Fuente:** 4. Autenticación de usuarios · PDF original UD3, pág. 27

---

## DWCS-R20-U3-068 · single

**Un portal permite acceder con la cuenta de otro proveedor de identidad sin crear una contraseña específica para ese portal. ¿Qué mecanismo del temario utiliza?**

1. Autorización RBAC sin autenticación.
2. Autenticación mediante una cuenta local y contraseña propia del portal.
3. Autenticación federada.
4. Autenticación exclusivamente biométrica.

Opciones correctas: 3

**Solución:** En la autenticación federada se delega la verificación de identidad en un proveedor externo. Puede utilizar OpenID Connect. RBAC decide permisos después de identificar al usuario y no es por sí solo un método de autenticación.

**Fuente:** 4. Autenticación de usuarios · PDF original UD3, pág. 27

---

## DWCS-R20-U3-044 · develop

**Explica qué es un hash de contraseña, para qué sirve una sal aleatoria y por qué dos usuarios con la misma contraseña pueden tener hashes distintos.**

**Solución:** Un hash de contraseña es un resultado calculado mediante un algoritmo diseñado para dificultar recuperar la contraseña original. La sal aleatoria se incorpora al cálculo y hace que la misma contraseña produzca normalmente resultados distintos, dificultando el uso de tablas precalculadas. Los algoritmos de contraseñas también aumentan el coste de cada comprobación. PHP genera la sal automáticamente y la incluye en el resultado de password_hash.

**Fuente:** 4. Autenticación de usuarios · PDF original UD3, págs. 28-30

---

## DWCS-R20-U3-045 · code

**Sin conocer los hashes concretos, ¿qué puede afirmarse sobre la igualdad de $h1 y $h2 y sobre las dos verificaciones?**

```text
<?php
$h1 = password_hash('demo123', PASSWORD_BCRYPT);
$h2 = password_hash('demo123', PASSWORD_BCRYPT);
var_dump(password_verify('demo123', $h1));
var_dump(password_verify('demo123', $h2));
```

Salida esperada:
```text
bool(true)
bool(true)

```

**Solución:** Los hashes normalmente son diferentes porque cada llamada genera una sal aleatoria. Las dos verificaciones devuelven bool(true), pues password_verify utiliza los datos del hash almacenado para comprobar la contraseña original sin descifrarlo.

**Fuente:** 4. Autenticación de usuarios · PDF original UD3, págs. 28-30

---

## DWCS-R20-U3-069 · single

**¿Cuál es el procedimiento adecuado para comprobar una contraseña de acceso almacenada como hash bcrypt?**

1. Comparar directamente el texto introducido con la cadena del hash.
2. Descifrar el hash para obtener la contraseña original.
3. Generar un nuevo hash con una sal aleatoria y comparar ambas cadenas con ===.
4. Recuperar el hash almacenado y utilizar password_verify(contraseña introducida, hash).

Opciones correctas: 4

**Solución:** password_verify interpreta la información del hash y comprueba la contraseña sin descifrarla. Un nuevo password_hash suele utilizar una sal distinta, por lo que la comparación literal de hashes no es el método correcto.

**Fuente:** 4. Autenticación de usuarios · PDF original UD3, págs. 28-29

---

## DWCS-R20-U3-046 · short

**¿Por qué no se debe generar un nuevo password_hash() en cada intento de login y comparar literalmente ese resultado con el hash almacenado?**

**Solución:** El nuevo hash utiliza normalmente una sal aleatoria diferente, por lo que dos hashes de la misma contraseña pueden no coincidir como cadenas. Se debe buscar el hash almacenado y llamar a password_verify con la contraseña introducida y dicho hash.

**Fuente:** 4. Autenticación de usuarios · PDF original UD3, pág. 29

---

## DWCS-R20-U3-065 · short

**Observa la estructura del hash bcrypt de la imagen. ¿Qué información contiene además del resultado del hash y para qué sirve al verificar la contraseña?**

![Figura del temario](public/temario/dwcs-r20-bcrypt.png)

**Solución:** Incluye el identificador del algoritmo, opciones como el coste y la sal, además del resultado derivado de la contraseña. password_verify utiliza estos datos para comprobar la contraseña introducida sin recuperar la original ni generar una sal nueva para comparar cadenas. La sal no requiere un campo separado en este formato.

**Fuente:** 4. Autenticación de usuarios · PDF original UD3, pág. 29

---

## DWCS-R20-U3-047 · code

**Se supone que la sesión está iniciada y que la contraseña introducida es correcta. Si el nombre de usuario no coincide, ¿qué rama se ejecuta y por qué?**

```text
<?php
if ($usuarioIntroducido === $usuarioRegistrado &&
    password_verify($passwordIntroducida, $hash)) {
    $_SESSION['usuario'] = $usuarioRegistrado;
    echo 'Correcto';
} else {
    echo 'Credenciales incorrectas';
}
```

**Solución:** Se ejecuta else y se imprime Credenciales incorrectas. El operador && exige que coincidan ambas condiciones; si el nombre no coincide, el conjunto es falso y PHP no necesita evaluar la segunda condición. No se guarda el usuario como autenticado en esta rama.

**Fuente:** 4.1. Ejemplo simplificado de autenticación · PDF original UD3, págs. 31-33

---

## DWCS-R20-U3-048 · match

**Relaciona los archivos de la aplicación de autenticación del temario con su responsabilidad.**

- login.php → Mostrar el formulario de acceso
- validar.php → Comprobar credenciales y decidir el destino
- usuarios.php → Buscar los usuarios en el almacenamiento
- usuarios.json → Almacenar identificadores, nombres y hashes
- privada.php → Comprobar acceso y mostrar contenido protegido
- logout.php → Cerrar la sesión

**Solución:** La aplicación separa presentación, lógica y acceso a datos. El formulario no autentica por sí solo; validar.php coordina la comprobación; usuarios.php abstrae el acceso a los datos y las páginas protegidas verifican la sesión.

**Fuente:** 4.2. Aplicación de ejemplo: autenticación de usuarios en PHP · PDF original UD3, págs. 33-34

---

## DWCS-R20-U3-049 · short

**¿Qué ventaja tiene mantener la búsqueda de usuarios en usuarios.php en lugar de leer usuarios.json directamente desde todas las páginas?**

**Solución:** Se concentra el acceso al almacenamiento en un componente. Si se cambia JSON por una base de datos, puede adaptarse la función de búsqueda manteniendo su interfaz, sin cambiar la lógica general de autenticación ni las páginas de presentación.

**Fuente:** 4.2. Aplicación de ejemplo: autenticación de usuarios en PHP · PDF original UD3, pág. 34

---

## DWCS-R20-U3-050 · short

**En login.php, ¿por qué se recupera un mensaje de error desde $_SESSION y se elimina con unset() después de mostrarlo?**

**Solución:** El mensaje se guarda en la sesión para sobrevivir a la redirección desde validar.php hacia el formulario. login.php recupera la sesión, muestra el mensaje y elimina únicamente esa clave para que no se repita en futuras cargas.

**Fuente:** 4.3. login.php · PDF original UD3, pág. 35

---

## DWCS-R20-U3-051 · code

**El fichero usuarios.json contiene una lista válida de objetos de usuario con el campo usuario, tal como aparece en el temario. ¿Qué devuelve buscar() si no encuentra el nombre solicitado? ¿Qué efecto tiene el segundo argumento true de json_decode()?**

```text
<?php
function buscar($nombre) {
    $datos = file_get_contents('usuarios.json');
    $usuarios = json_decode($datos, true);
    foreach ($usuarios as $usuario) {
        if ($usuario['usuario'] === $nombre) {
            return $usuario;
        }
    }
    return null;
}
```

**Solución:** Devuelve null al finalizar la búsqueda sin coincidencias. El argumento true indica a json_decode que los objetos JSON deben convertirse en arrays asociativos PHP, permitiendo acceder a los campos mediante claves como usuario. Si hay coincidencia, retorna los datos del usuario inmediatamente.

**Fuente:** 4.3. Acceso a los datos: usuarios.php · PDF original UD3, pág. 36

---

## DWCS-R20-U3-052 · short

**¿Por qué validar.php comprueba que la petición sea POST, que existan usuario y password y que ambos sean cadenas, aunque el formulario HTML tenga validaciones?**

**Solución:** El servidor no puede confiar únicamente en la interfaz, porque los datos de la petición pueden no cumplir las condiciones del formulario. Se comprueba el método esperado, la presencia de los campos y su tipo antes de utilizarlos en la búsqueda del usuario o la verificación de la contraseña.

**Fuente:** 4.4. Validación de usuario · PDF original UD3, págs. 37-40

---

## DWCS-R20-U3-053 · code

**¿Por qué se evalúa $usuario !== null antes de llamar a password_verify()? ¿Qué sucede si no existe el usuario?**

```text
<?php
$usuario = getUsuarioByUserName($username);
if ($usuario !== null && password_verify($password, $usuario['password'])) {
    echo 'Acceso correcto';
} else {
    echo 'Credenciales incorrectas';
}
```

**Solución:** La búsqueda puede devolver null. Gracias al cortocircuito de &&, si el usuario no existe no se evalúa password_verify ni se intenta acceder a la clave password de null. Se ejecuta else y se muestra Credenciales incorrectas.

**Fuente:** 4.4. Validación de usuario · PDF original UD3, págs. 38-40

---

## DWCS-R20-U3-054 · short

**Después de autenticar correctamente a un usuario, ¿qué datos conserva el ejemplo en $_SESSION y qué dato no debe almacenarse allí?**

**Solución:** Se guarda el identificador del usuario y su nombre, por ejemplo id_usuario y usuario. Permiten identificarlo en futuras peticiones. No se debe guardar su contraseña en la sesión. En una aplicación con roles puede mantenerse también la información de autorización necesaria.

**Fuente:** 4.4. Validación de usuario · PDF original UD3, págs. 40-41

---

## DWCS-R20-U3-055 · code

**Una persona sin autenticarse escribe directamente la URL de privada.php. ¿Qué hace este código y por qué se utiliza exit?**

```text
<?php
session_start();
if (!isset($_SESSION['id_usuario'])) {
    header('Location: login.php');
    exit;
}
?>
<h1>Zona privada</h1>
```

**Solución:** Recupera o inicia la sesión y comprueba si contiene id_usuario. Si no existe, envía una redirección al formulario y exit detiene el script, por lo que no se genera el contenido privado. Ocultar el enlace en la interfaz no sería suficiente; la comprobación debe hacerse en el servidor.

**Fuente:** 4.5. Protección de páginas: privada.php · PDF original UD3, págs. 42-44

---

## DWCS-R20-U3-056 · develop

**Explica las tres operaciones principales del cierre de sesión completo del temario y qué finalidad tiene recuperar los parámetros de la cookie.**

**Solución:** Primero se recupera la sesión y se vacían sus variables en memoria con $_SESSION = []. Después, si se usan cookies, se solicita caducar la cookie identificadora mediante setcookie con el mismo nombre, ruta y dominio y una fecha pasada. session_get_cookie_params recupera los atributos utilizados. Finalmente session_destroy elimina los datos de la sesión en el servidor y se redirige al formulario. Cada operación actúa sobre una parte distinta del estado.

**Fuente:** 4.6. Cierre de sesión · PDF original UD3, págs. 44-47

---

## DWCS-R20-U3-057 · code

**¿Es suficiente este fragmento para cerrar completamente la sesión del ejemplo? Identifica lo que falta.**

```text
<?php
session_start();
session_destroy();
header('Location: login.php');
exit;
```

**Solución:** Destruye los datos de la sesión en el servidor y redirige, pero no elimina automáticamente la cookie PHPSESSID ni vacía necesariamente $_SESSION durante la ejecución. El cierre completo descrito en el temario también vacía las variables en memoria y solicita caducar la cookie con sus parámetros originales.

**Fuente:** 4.6. Cierre de sesión · PDF original UD3, págs. 45-47

---

## DWCS-R20-U3-058 · develop

**Diferencia autenticación y autorización y explica cómo se relacionan usuarios, roles y permisos en RBAC.**

**Solución:** Autenticación verifica la identidad; autorización determina qué recursos u operaciones puede utilizar esa identidad. En RBAC se asignan roles a los usuarios y permisos a los roles. Por ejemplo, un editor puede consultar y modificar mientras un administrador puede disponer además de permisos para crear y eliminar. Las comprobaciones de autorización deben ejecutarse en el servidor ante cada acceso protegido.

**Fuente:** 5. Autorización y control de acceso · PDF original UD3, págs. 48-49

---

## DWCS-R20-U3-059 · single

**Una usuaria autenticada con rol Editor intenta eliminar un registro. Según la tabla de permisos de los apuntes, ¿qué debe hacer la aplicación?**

1. Denegar la operación porque el rol Editor solo permite consultar y modificar.
2. Permitir la eliminación porque la usuaria está autenticada.
3. Permitirla si el botón de eliminar estaba oculto previamente.
4. Denegar la autenticación y borrar necesariamente todas las cuentas.

Opciones correctas: 1

**Solución:** La identidad ya está autenticada, pero la autorización depende de los permisos del rol. La tabla atribuye a Editor consultar y modificar, no eliminar. El servidor debe comprobar esa autorización aunque la interfaz no muestre el botón.

**Fuente:** 5. Autorización y control de acceso · PDF original UD3, págs. 48-49

---

## DWCS-R20-U3-060 · code

**La petición incluye un SID válido de una sesión que contiene id_usuario=7 y rol="usuario". El script aún no ha recuperado la sesión. ¿A qué página redirige y qué comprobaciones realiza?**

```text
<?php
session_start();
if (!isset($_SESSION['id_usuario'])) {
    header('Location: login.php');
    exit;
}
if (($_SESSION['rol'] ?? '') !== 'admin') {
    header('Location: privada.php');
    exit;
}
echo 'Administración';
```

**Solución:** El primer if no se ejecuta porque existe id_usuario. El segundo sí se ejecuta porque usuario no es admin; redirige a privada.php y finaliza. La primera comprobación exige autenticación y la segunda autorización por rol. No basta con ocultar enlaces a administración.

**Fuente:** 5. Autorización y control de acceso · PDF original UD3, págs. 48-49

---

## DWCS-R20-U3-072 · develop

**Una tienda quiere recordar el idioma de un visitante y conservar su cesta entre peticiones. Explica por qué HTTP no basta para recordar esos datos y cómo utilizarías cookies y sesiones para resolver cada necesidad.**

**Solución:** HTTP no conserva por sí mismo el contexto de las peticiones anteriores. Una cookie puede almacenar una pequeña preferencia de idioma en el navegador y enviarla en cada petición compatible. Para la cesta, una sesión permite mantener los datos en el servidor; el navegador conserva normalmente una cookie con el SID que permite recuperar esos datos. El visitante puede modificar sus cookies, por lo que no conviene confiar directamente en ellas para información importante como los precios de una compra.

**Fuente:** 3. Uso de sesiones en PHP · PDF original UD3, págs. 16-17

---

## DWCS-R20-U3-073 · single

**Un servidor acaba de enviar Set-Cookie por primera vez y el navegador acepta la cookie. ¿En qué momento puede PHP leer el valor recibido mediante $_COOKIE?**

1. Al ejecutar setcookie(), antes de enviar la respuesta.
2. Al recibir la cabecera Set-Cookie, dentro del mismo script que la generó.
3. Cuando llega una nueva petición del navegador que incluye esa cookie.
4. Únicamente después de reiniciar el servidor.

Opciones correctas: 3

**Solución:** La cabecera Set-Cookie se envía en la respuesta. El navegador almacena la cookie y la devuelve en la cabecera Cookie de una petición posterior compatible. PHP rellena $_COOKIE con las cookies recibidas en la petición, no con las que prepara para la respuesta.

**Fuente:** 2. Cookies en PHP · PDF original UD3, pág. 4

---

## DWCS-R20-U3-074 · multi

**Selecciona los mecanismos que permiten verificar una identidad, según el temario, en lugar de asignar permisos o mantener estado.**

1. Certificado digital de identidad.
2. Asignación de permisos a un rol RBAC.
3. Contraseña contrastada con las credenciales registradas.
4. Existencia de una cookie PHPSESSID, sin comprobación de identidad.
5. Reconocimiento de huella dactilar.

Opciones correctas: 1, 3, 5

**Solución:** Un certificado digital, una contraseña y una característica biométrica son mecanismos de autenticación. RBAC establece permisos por roles; una cookie con un SID permite recuperar una sesión, pero su mera existencia no demuestra que el visitante se haya autenticado.

**Fuente:** 4. Autenticación de usuarios · PDF original UD3, pág. 27

---

## DWCS-R20-U3-075 · code

**El navegador envía un SID válido de una sesión que contiene las claves usuario, idioma y cesta. El script todavía no ha recuperado la sesión. ¿Qué datos se conservan tras ejecutar el fragmento? ¿Sigue existiendo la sesión?**

```text
<?php
session_start();
unset($_SESSION['cesta']);
```

**Solución:** Se elimina exclusivamente la clave cesta. Las claves usuario e idioma conservan sus valores y la sesión sigue activa. unset sobre una entrada de $_SESSION no destruye el almacenamiento de toda la sesión ni elimina la cookie que transporta el SID.

**Fuente:** 3.1. Eliminación de variables y destrucción de sesiones · PDF original UD3, págs. 23-24

---
