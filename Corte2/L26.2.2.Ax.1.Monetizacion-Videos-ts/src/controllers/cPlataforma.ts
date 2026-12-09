
import mPlataforma from "../models/mPlataforma.js";
import { mVideoLargo } from "../models/mVideoLargo.js";
import { iPlataforma } from "../interfaces/iPlataforma.js";
import cContenido from "./cContenido.js";

// Controlador mayor que coordina el modelo mPlataforma, la vista principal y cContenido.
// Orquesta el registro de cada publicación monetizada y envía los resultados a pantalla.
export default class cPlataforma {
  // Instancia del modelo mayor que acumula los pagos totales y el mayor alcance del canal.
  // Conserva los totales consolidados durante toda la sesión de liquidación mensual.
  private mPlataforma: mPlataforma = new mPlataforma();
  private vPlataforma: iPlataforma;
  private cContenido: cContenido;

  // Inicializa el controlador principal inyectando la vista mayor y el controlador de contenido.
  // Suscribe el evento del botón Nuevo Contenido para ejecutar procesar1Contenido().
  constructor(vistaPlataforma: iPlataforma, controladorContenido: cContenido) {
    this.vPlataforma = vistaPlataforma;
    this.cContenido = controladorContenido;

    this.vPlataforma.onNuevoContenido(() => this.procesar1Contenido());
  }

  // Solicita un nuevo contenido mediante cContenido y, si no fue cancelado, lo procesa en mPlataforma.
  // Reporta a la vista el ingreso y alcance de esa publicación junto al resumen actualizado.
  private procesar1Contenido(): void {
    this.cContenido.solicitarContenido((contenido) => {
      if (contenido !== null) {
        this.mPlataforma.procesar(contenido);

        const tipo = contenido instanceof mVideoLargo ? "Video Largo" : "Short";

        this.vPlataforma.reportar({
          codigo: contenido.codigo,
          titulo: contenido.titulo,
          tipo: tipo,
          ingreso: contenido.ingreso(),
          alcance: contenido.alcancePonderado(),
          pagoTotal: this.mPlataforma.pagoTotal,
          promedioIngreso: this.mPlataforma.promedioIngreso(),
          codigoMayorAlcance: this.mPlataforma.codigoMayorAlcance,
        });
      }
    });
  }
}
