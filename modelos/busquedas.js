import fs from "fs";
import axios from "axios";

export class Busquedas {
  historial = [];
  dbPath = "./db/database.json";

  constructor() {
    this.leerDB();
  }

  // Getter para capitalizar el historial
  get historialCapitalizado() {
    return this.historial.map((lugar) => {
      let palabras = lugar.split(" ");
      palabras = palabras.map((p) => p[0].toUpperCase() + p.substring(1));
      return palabras.join(" ");
    });
  }

  async ciudad(lugar = "") {
    try {
      const consulta = axios.create({
        baseURL: "https://api.mapbox.com/search/geocode/v6/forward",
        params: {
          q: lugar,
          access_token: process.env.MAPBOX_KEY,
          language: "es",
          limit: 5,
        },
      });
      const { data } = await consulta.get();

      // Mapeo de la respuesta de Mapbox
      return data.features.map((ubicacion) => ({
        id: ubicacion.id,
        nombre: ubicacion.properties.full_address,
        lon: ubicacion.geometry.coordinates[0],
        lat: ubicacion.geometry.coordinates[1],
      }));
    } catch (error) {
      console.log("Error al buscar ciudad:", error);
      return [];
    }
  }

  agregarHistorial(lugar = "") {
    if (this.historial.includes(lugar.toLocaleLowerCase())) return;

    // Mantener solo los últimos 5
    this.historial = this.historial.slice(0, 5);
    this.historial.unshift(lugar.toLocaleLowerCase());

    this.guardarDB();
  }

  guardarDB() {
    const payload = {
      historial: this.historial,
    };

    if (!fs.existsSync("./db")) {
      fs.mkdirSync("./db");
    }

    fs.writeFileSync(this.dbPath, JSON.stringify(payload));
  }

  leerDB() {
    if (!fs.existsSync(this.dbPath)) return;

    try {
      const info = fs.readFileSync(this.dbPath, { encoding: "utf-8" });
      if (info.length > 0) {
        const data = JSON.parse(info);
        this.historial = data.historial;
      }
    } catch (error) {
      console.log("Error leyendo la base de datos, reseteando historial...");
      this.historial = [];
    }
  }
}

export class Clima {
  async clima(lat, lon) {
    try {
      const consulta = axios.create({
        baseURL: "https://api.openweathermap.org/data/2.5/weather",
        params: {
          lat,
          lon,
          appid: process.env.OPENWHETER, // Asegúrate de que así esté en tu .env
          units: "metric",
          lang: "es",
        },
      });
      const { data } = await consulta.get();
      return {
        clima: data.weather[0].description,
        temperatura: data.main.temp,
        sensacion: data.main.feels_like,
        tempMin: data.main.temp_min,
        tempMax: data.main.temp_max,
      };
    } catch (error) {
      console.log("Error al obtener clima:", error);
      throw error;
    }
  }
}
