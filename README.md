# GestionGDE

Sitio web informativo para **Gestión y Desarrollo Empresarial (GDE)**, una firma de consultoría de Neiva (Colombia) especializada en sistemas de gestión integrados (ISO 9001, ISO 14001, ISO 45001), auditorías, formación y desarrollo del talento humano. El objetivo de GDE es acompañar a las empresas a ser más organizadas, cumplidas y sostenibles a largo plazo.

## Sobre el Proyecto

Este proyecto es una página web estática con funcionalidades de Single Page Application (SPA), desarrollada para presentar la propuesta de valor de GDE. El sitio detalla los servicios de la empresa, su misión, visión y valores, e incluye un formulario para que los potenciales clientes puedan solicitar cotizaciones.

La navegación se gestiona de forma dinámica mediante JavaScript para mostrar y ocultar las diferentes secciones (`Inicio`, `Servicios`, `Nosotros`) sin necesidad de recargar la página, ofreciendo una experiencia de usuario fluida.

## Líneas de Negocio

GDE se especializa en fortalecer procesos, potenciar personas y generar un impacto sostenible en las organizaciones a través de las siguientes soluciones:

1.  **Consultoría en Sistemas de Gestión Integrados:** Diseño, implementación y fortalecimiento de sistemas alineados a estándares como ISO 9001, ISO 14001, ISO 45001, RUC, entre otros.
2.  **Auditorías y Evaluación de Conformidad:** Auditorías internas integradas con un enfoque técnico y orientado a la mejora continua.
3.  **Formación Especializada:** Programas de formación de alto nivel para auditores internos, líderes de proceso y equipos directivos.
4.  **Cumplimiento Legal y Riesgo Corporativo:** Estructuración de programas de cumplimiento (SAGRILAFT, PTEE) para fortalecer la gobernanza.
5.  **Evaluaciones Diagnósticas:** Estudios técnicos en seguridad, ambiente y talento humano (riesgo psicosocial, estudios higiénicos).
6.  **Desarrollo del Talento Humano:** Procesos de selección, evaluación de desempeño y desarrollo de competencias.

## Tecnologías Utilizadas

El sitio está construido utilizando tecnologías web estándar, sin depender de frameworks complejos para facilitar su mantenimiento.

-   **HTML5:** Para la estructura semántica del contenido.
-   **CSS3:** Para el diseño y la presentación, utilizando variables CSS para una fácil tematización y un diseño responsive para la adaptabilidad a diferentes dispositivos.
-   **JavaScript (Vanilla):** Para la interactividad del sitio, incluyendo:
    -   Navegación entre páginas virtuales.
    -   Manejo del menú móvil.
    -   Funcionalidad del carrusel de servicios.
    -   Apertura y gestión del modal de cotización.
    -   Validación de formularios.
-   **EmailJS:** Integración para el envío de correos electrónicos desde el formulario de cotización sin necesidad de un backend propio.
-   **SweetAlert2:** Para mostrar notificaciones y alertas de forma elegante tras el envío del formulario.
-   **Google Fonts:** Para la tipografía del sitio (`Poppins` e `Inter`).

## Cómo Ponerlo a Correr

Al ser un proyecto web estático, no requiere un proceso de compilación ni dependencias complejas.

### Prerrequisitos

-   Un navegador web moderno (Chrome, Firefox, Safari, Edge).
-   Opcional: Un servidor web local para evitar posibles problemas de CORS con las peticiones a APIs (como EmailJS). La extensión **Live Server** para Visual Studio Code es una excelente opción.

### Pasos para la ejecución

1.  **Clonar el repositorio (si está en Git) o descargar los archivos.**

2.  **Abrir el proyecto:**
    -   **Opción 1 (Simple):** Navega hasta la carpeta del proyecto y abre el archivo `index.html` directamente en tu navegador.
    -   **Opción 2 (Recomendada):** Abre la carpeta del proyecto en un editor de código como Visual Studio Code y utiliza la extensión `Live Server` para lanzar el sitio. Esto creará un entorno de desarrollo más robusto.

3.  **Configurar el formulario de contacto:**
    Para que el formulario de cotización funcione, necesitas una cuenta de EmailJS. Una vez creada:
    -   Crea un nuevo servicio de correo (ej. Gmail).
    -   Crea una plantilla de correo con las variables del formulario.
    -   Obtén tu `Service ID`, `Template ID` y `Public Key`.
    -   Actualiza estos valores en el archivo `JS/EmailCotiza.js`.

## Contacto

Para consultas sobre el proyecto o la empresa:
**Correo:** info@gestionydesarrolloempresarial.com
