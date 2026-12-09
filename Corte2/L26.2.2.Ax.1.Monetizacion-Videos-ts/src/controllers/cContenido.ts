// CONTROLADOR MENOR — cContenido.ts
// Coordina la vista del formulario y construye instancias polimórficas de mVideoLargo o mShort.

import { iContenido } from "../interfaces/iContenido.js";
import { mContenido } from "../models/mContenido.js";
import { mVideoLargo } from "../models/mVideoLargo.js";
import { mShort } from "../models/mShort.js";

// Controlador responsable de gestionar la captura de datos de cada nueva publicación monetizada.
// Instancia la subclase correspondiente según el formato seleccionado y la entrega vía callback.
export default class cContenido {
  private vista: iContenido;

  // Guarda la función de retorno suministrada por cPlataforma al solicitar un contenido.
  // Recibe el objeto mContenido creado al aceptar o null cuando el usuario cancela.
  private callback!: (contenido: mContenido | null) => void;

  // Inicializa el controlador inyectando la vista concreta del formulario de contenido.
  // Conecta los eventos de los botones Cancelar y Registrar con sus manejadores internos.
  constructor(vista: iContenido) {
    this.vista = vista;
    this.vista.onCancelar(() => this.btCancelarOnClick());
    this.vista.onAceptar(() => this.btAceptarOnClick());
  }

  // Abre el formulario para capturar una nueva publicación y almacena el callback de respuesta.
  // Una vez que el usuario confirme o cancele, se invocará dicho callback con el resultado.
  solicitarContenido(callback: (contenido: mContenido | null) => void): void {
    this.callback = callback;
    this.vista.mostrar();
  }

  private btCancelarOnClick(): void {
    this.callback(null);
    this.vista.ocultar();
  }

  // Atiende el clic sobre el botón Registrar construyendo el objeto mVideoLargo o mShort.
  // Entrega la instancia creada al controlador mayor mediante el callback y oculta la vista.
  private btAceptarOnClick(): void {
    const datos = {
      codigo: this.vista.codigo,
      titulo: this.vista.titulo,
      reproducciones: this.vista.reproducciones,
    };

    let contenido: mContenido;

    if (this.vista.tipo === "videoLargo") {
      contenido = new mVideoLargo({ ...datos, duracion: this.vista.duracion });
    } else {
      contenido = new mShort({ ...datos, esTendencia: this.vista.esTendencia });
    }

    this.callback(contenido);
    this.vista.ocultar();
  }
}
