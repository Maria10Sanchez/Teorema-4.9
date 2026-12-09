// VISTA MENOR HTML PLANO — vContenidoPlain.ts
// Implementa el formulario en HTML plano para registrar un Video Largo o un Short.

import { iContenido } from "../interfaces/iContenido.js";

// Vista en HTML plano del formulario de registro de contenido.
export default class vContenidoPlain implements iContenido {
  private vista: HTMLElement;
  private inCodigo: HTMLInputElement;
  private inTitulo: HTMLInputElement;
  private inReproducciones: HTMLInputElement;
  private selTipo: HTMLSelectElement;
  private inDuracion: HTMLInputElement;
  private chkTendencia: HTMLInputElement;
  private rowDuracion: HTMLElement;
  private rowTendencia: HTMLElement;
  private btCancelar: HTMLButtonElement;
  private btAceptar: HTMLButtonElement;

  constructor() {
    this.vista = document.getElementById("contenido") as HTMLElement;
    this.inCodigo = document.getElementById("cont_inCodigo") as HTMLInputElement;
    this.inTitulo = document.getElementById("cont_inTitulo") as HTMLInputElement;
    this.inReproducciones = document.getElementById("cont_inReproducciones") as HTMLInputElement;
    this.selTipo = document.getElementById("cont_selTipo") as HTMLSelectElement;
    this.inDuracion = document.getElementById("cont_inDuracion") as HTMLInputElement;
    this.chkTendencia = document.getElementById("cont_chkTendencia") as HTMLInputElement;
    this.rowDuracion = document.getElementById("cont_rowDuracion") as HTMLElement;
    this.rowTendencia = document.getElementById("cont_rowTendencia") as HTMLElement;
    this.btCancelar = document.getElementById("cont_btCancelar") as HTMLButtonElement;
    this.btAceptar = document.getElementById("cont_btAceptar") as HTMLButtonElement;

    this.selTipo.onchange = () => this.actualizarCampos();
  }

  // Muestra u oculta los campos específicos de cada formato de monetización en el formulario.
  // Deja visible la duración para Video Largo y la casilla de tendencia para Short.
  private actualizarCampos(): void {
    if (this.selTipo.value === "videoLargo") {
      this.rowDuracion.hidden = false;
      this.rowTendencia.hidden = true;
    } else {
      this.rowDuracion.hidden = true;
      this.rowTendencia.hidden = false;
    }
  }

  // Devuelve el código de publicación ingresado en el formulario sin espacios externos.
  // Permite que el controlador cContenido instancie el modelo con un código limpio.
  get codigo(): string {
    return this.inCodigo.value.trim();
  }

  // Devuelve el título ingresado por el usuario eliminando espacios sobrantes.
  // Se utiliza al construir la instancia de mVideoLargo o mShort en el controlador.
  get titulo(): string {
    return this.inTitulo.value.trim();
  }

  // Retorna el número de reproducciones válidas ingresado en el campo numérico.
  // Devuelve cero si el campo no existe o se dejó vacío para proteger los cálculos.
  get reproducciones(): number {
    return this.inReproducciones ? +this.inReproducciones.value : 0;
  }

  // Devuelve el formato de monetización seleccionado por el usuario (ej. "videoLargo" o "short").
  // Al retornar string facilita incorporar nuevos tipos de contenido sin cambiar el contrato.
  get tipo(): string {
    return this.selTipo.value;
  }

  // Retorna la duración del Video Largo en minutos convertida en valor numérico.
  // Devuelve cero por defecto si el campo no cuenta con un valor ingresado.
  get duracion(): number {
    return this.inDuracion ? +this.inDuracion.value : 0;
  }

  // Retorna el valor booleano de la casilla que indica si el Short es tendencia oficial.
  // Se pasa directamente al constructor de mShort al confirmar el registro.
  get esTendencia(): boolean {
    return this.chkTendencia.checked;
  }

  // Registra el callback que se ejecutará al hacer clic en el botón Registrar.
  // Permite al controlador cContenido capturar y procesar la nueva publicación.
  onAceptar(callback: () => void): void {
    this.btAceptar.onclick = callback;
  }

  onCancelar(callback: () => void): void {
    this.btCancelar.onclick = callback;
  }

  // Limpia todos los campos, restablece el formato inicial y muestra la sección del formulario.
  // Valida que la referencia del contenedor exista antes de cambiar su propiedad hidden.
  mostrar(): void {
    if (this.vista === null) return;
    this.inCodigo.value = "";
    this.inTitulo.value = "";
    this.inReproducciones.value = "";
    this.selTipo.value = "videoLargo";
    this.inDuracion.value = "";
    this.chkTendencia.checked = false;
    this.actualizarCampos();
    this.vista.hidden = false;
  }

  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}
