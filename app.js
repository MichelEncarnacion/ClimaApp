import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import hbs from "hbs";
import dotenv from "dotenv";

// Importamos los modelos
// Nota: Asegúrate de que el archivo se llame 'busquedas.js' en la carpeta 'modelos'
import { Busquedas, Clima } from "./modelos/busquedas.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT;

// Instancias de las clases para usar sus métodos
const busquedas = new Busquedas();
const climaService = new Clima();

// --- Configuraciones (Setup) ---
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true })); // Para leer formularios POST
app.set("view engine", "hbs");
hbs.registerPartials(path.join(__dirname, "views", "partials"));

// --- Rutas ---

// 1. Página principal
app.get("/", (req, res) => {
  res.render("home", {
    titulo: "Buscador de Clima",
    nombre: "Michel Encarnacion",
  });
});

// 2. Historial de búsquedas
app.get("/historial", (req, res) => {
  res.render("historial", {
    titulo: "Historial de Búsquedas",
    nombre: "Michel Encarnacion",
    historial: busquedas.historialCapitalizado,
  });
});

// 3. Buscar ciudades (Paso 1: Desplegar opciones)
app.post("/buscar", async (req, res) => {
  const { ciudad } = req.body;

  if (!ciudad || ciudad.length === 0) {
    return res.render("home", {
      titulo: "Buscador de Clima",
      nombre: "Michel Encarnacion",
      error: "Por favor, escribe el nombre de una ciudad.",
    });
  }

  try {
    const lugares = await busquedas.ciudad(ciudad);

    if (lugares.length === 0) {
      return res.render("home", {
        titulo: "Buscador de Clima",
        nombre: "Michel Encarnacion",
        error: "No se encontró ningún resultado para esa búsqueda.",
      });
    }

    // Renderizamos la misma página pero enviando la lista de 'lugares'
    res.render("home", {
      titulo: "Seleccione una ubicación",
      nombre: "Michel Encarnacion",
      lugares,
    });
  } catch (error) {
    console.error("Error al buscar ciudad:", error);
    res.render("home", {
      titulo: "Error",
      nombre: "Michel Encarnacion",
      error: "Hubo un problema con el servicio de mapas.",
    });
  }
});

// 4. Obtener clima (Paso 2: Al seleccionar una ciudad de la lista)
// Usamos parámetros en la URL para recibir los datos de la selección
app.get("/clima/:lat/:lon/:nombre", async (req, res) => {
  const { lat, lon, nombre } = req.params;

  try {
    // Agregamos al historial el nombre seleccionado
    busquedas.agregarHistorial(nombre);

    // Obtenemos el clima usando las coordenadas
    const infoClima = await climaService.clima(lat, lon);

    res.render("home", {
      titulo: "Resultado del Clima",
      nombre: "Michel Encarnacion",
      resultado: {
        lugar: nombre,
        temp: infoClima.temperatura,
        min: infoClima.tempMin,
        max: infoClima.tempMax,
        sensacion: infoClima.sensacion,
        estado: infoClima.clima,
      },
    });
  } catch (error) {
    console.error("Error al obtener clima:", error);
    res.render("home", {
      titulo: "Buscador de Clima",
      nombre: "Michel Encarnacion",
      error: "No se pudo obtener el clima para esta ubicación.",
    });
  }
});

// 5. Manejo de error 404 (Debe ir al final de las rutas)
app.get(/.*/, (req, res) => {
  res.status(404).sendFile(path.join(__dirname, "public", "404.html"));
});

// --- Inicio del servidor ---
app.listen(port, () => {
  console.log(`\nServidor listo y escuchando en: http://localhost:${port}`);
});
