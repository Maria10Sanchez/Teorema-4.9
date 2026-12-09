import { iContenido } from "../interfaces/iContenido.js";
declare var bootstrap: any;

// Vista concreta que implementa iContenido usando un modal interactivo de Bootstrap 5.
// Muestra dinámicamente el campo de duración o la casilla de tendencia según el formato elegido.
export default class vContenidoBootstrap implements iContenido {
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
  private modal: any;

  constructor() {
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
    const elementoModal = document.getElementById("contenido");
    this.modal = new bootstrap.Modal(elementoModal);

    this.selTipo.onchange = () => this.actualizarCampos();
  }

  // Alterna la visibilidad de las filas de duración y tendencia según el formato seleccionado.
  // Muestra duración cuando es Video Largo y la casilla de tendencia cuando es Short.
  private actualizarCampos(): void {
    if (this.selTipo.value === "videoLargo") {
      this.rowDuracion.hidden = false;
      this.rowTendencia.hidden = true;
    } else {
      this.rowDuracion.hidden = true;
      this.rowTendencia.hidden = false;
    }
  }

  // Devuelve el código de publicación ingresado en el modal eliminando espacios sobrantes.
  // Es consultado por cContenido al confirmar la creación del modelo correspondiente.
  get codigo(): string {
    return this.inCodigo.value.trim();
  }

  // Devuelve el título del contenido escrito por el usuario sin espacios a los extremos.
  // Se transfiere al constructor del modelo para su posterior visualización en pantalla.
  get titulo(): string {
    return this.inTitulo.value.trim();
  }

  // Retorna la cantidad de reproducciones válidas convertida a número.
  // Si el control no está disponible o queda vacío, devuelve cero como respaldo seguro.
  get reproducciones(): number {
    return this.inReproducciones ? +this.inReproducciones.value : 0;
  }

  // Devuelve el formato de monetización elegido en el selector (ej. "videoLargo" o "short").
  // Al retornar string permite escalar fácilmente si se agregan nuevos formatos en el futuro.
  get tipo(): string {
    return this.selTipo.value;
  }

  // Retorna la duración en minutos ingresada para un Video Largo convertida a número.
  // Si el campo está vacío o no existe, devuelve cero para evitar valores NaN.
  get duracion(): number {
    return this.inDuracion ? +this.inDuracion.value : 0;
  }

  // Devuelve el estado de la casilla de audio en tendencia para contenidos tipo Short.
  // Retorna true si el usuario la marcó y false cuando no pertenece a tendencias oficiales.
  get esTendencia(): boolean {
    return this.chkTendencia.checked;
  }

  // Asocia la función callback al evento clic del botón Registrar del formulario modal.
  // Permite que cContenido procese los datos capturados cuando el usuario confirma.
  onAceptar(callback: () => void): void {
    this.btAceptar.onclick = callback;
  }

  // Asocia la función callback al evento clic del botón Cancelar del formulario modal.
  // Permite abortar el registro actual y ocultar el modal sin modificar el modelo mayor.
  onCancelar(callback: () => void): void {
    this.btCancelar.onclick = callback;
  }

  // Reinicia todos los campos del formulario a su estado inicial y abre la ventana modal.
  // Actualiza los campos visibles para comenzar siempre con la opción de Video Largo.
  mostrar(): void {
    this.inCodigo.value = "";
    this.inTitulo.value = "";
    this.inReproducciones.value = "";
    this.selTipo.value = "videoLargo";
    this.inDuracion.value = "";
    this.chkTendencia.checked = false;
    this.actualizarCampos();
    this.modal.show();
  }

  ocultar(): void {
    this.modal.hide();
  }
}
