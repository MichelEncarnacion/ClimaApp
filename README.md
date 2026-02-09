🌦️ Weather Search App (Node.js + Express)
Una aplicación web moderna y eficiente para consultar el clima en tiempo real de cualquier ciudad del mundo. Utiliza Handlebars para el renderizado dinámico, Mapbox para la geolocalización precisa y OpenWeatherMap para obtener datos meteorológicos detallados.

✨ Características
Búsqueda Inteligente: Encuentra ciudades exactas utilizando la API de Geocoding de Mapbox.

Selección de Ubicación: Si hay varios lugares con el mismo nombre, la app permite elegir el correcto de una lista desplegable.

Datos en Tiempo Real: Proporciona temperatura actual, sensación térmica, temperaturas mínimas/máximas y el estado del cielo.

Historial de Búsquedas: Almacena de forma persistente las últimas ciudades consultadas en un archivo JSON local.

Interfaz Responsiva: Diseño limpio y adaptativo con estilos modernos.

🛠️ Tecnologías Utilizadas
Backend: Node.js & Express.

Frontend: Handlebars (HBS) con Partials y CSS3.

APIs: * Mapbox API (Geolocalización).

OpenWeatherMap API (Clima).

Persistencia: File System (FS) para almacenamiento en base de datos JSON.

Gestión de Entorno: Dotenv para la seguridad de las API Keys.

🚀 Instalación y Configuración
Clonar el repositorio:

Bash
git clone https://github.com/tu-usuario/nombre-de-tu-repo.git
cd nombre-de-tu-repo
Instalar dependencias:

Bash
npm install
Configurar variables de entorno: Crea un archivo .env en la raíz del proyecto y añade tus credenciales:

Fragmento de código
PORT=3000
MAPBOX_KEY=tu_token_de_mapbox
OPENWHETER=tu_token_de_openweathermap
Ejecutar la aplicación:

Bash
npm start
Luego, abre tu navegador en http://localhost:8080.

📂 Estructura del Proyecto
app.js: Servidor Express y manejo de rutas.

/modelos: Lógica de clases para búsquedas y consultas de API.

/views: Plantillas de Handlebars (HBS) y fragmentos (partials).

/public: Archivos estáticos (CSS, Imágenes).

/db: Almacenamiento persistente del historial.

Desarrollado por Michel Encarnacion 🚀
