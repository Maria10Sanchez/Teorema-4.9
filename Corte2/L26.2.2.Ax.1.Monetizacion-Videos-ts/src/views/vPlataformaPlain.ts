import { iPlataforma } from "../interfaces/iPlataforma.js";

// Vista concreta que implementa iPlataforma usando HTML plano sin dependencias externas.
// Imprime cada contenido en el formato "Código (Título) -> Ingreso: $X.XX | Alcance: Y pts".
export default class vPlataformaPlain implements iPlataforma {
  private vista: HTMLElement | null;
  private btNuevoContenido: HTMLButtonElement;
  private listaContenidos: HTMLElement;
  private lblPagoTotal: HTMLElement;
  private lblPromedioIngreso: HTMLElement;
  private lblMayorAlcance: HTMLElement;

  // Enlaza los elementos del documento HTML plano buscando cada uno por su ID en el DOM.
  // Prepara el contenedor principal, el botón de acción, la lista y las etiquetas del resumen.
  constructor() {
    this.vista = document.getElementById("body");
    this.btNuevoContenido = document.getElementById("body_btNuevoContenido") as HTMLButtonElement;
    this.listaContenidos = document.getElementById("body_listaContenidos") as HTMLElement;
    this.lblPagoTotal = document.getElementById("body_lblPagoTotal") as HTMLElement;
    this.lblPromedioIngreso = document.getElementById("body_lblPromedioIngreso") as HTMLElement;
    this.lblMayorAlcance = document.getElementById("body_lblMayorAlcance") as HTMLElement;
  }

  // Suscribe la función callback al evento clic del botón Nuevo Contenido de la vista plana.
  // Permite que el controlador cPlataforma abra el formulario para registrar una publicación.
  onNuevoContenido(callback: () => void): void {
    this.btNuevoContenido.onclick = callback;
  }

  // Agrega en pantalla la línea exacta de la publicación procesada y actualiza el resumen.
  // Respeta el formato solicitado en el enunciado tanto en ingresos como en alcance ponderado.
  reportar({
    codigo,
    titulo,
    ingreso,
    alcance,
    pagoTotal,
    promedioIngreso,
    codigoMayorAlcance,
  }: {
    codigo: string;
    titulo: string;
    tipo: string;
    ingreso: number;
    alcance: number;
    pagoTotal: number;
    promedioIngreso: number;
    codigoMayorAlcance: string;
  }): void {
    // Crea un nuevo elemento div con el formato "Código (Título) -> Ingreso: $X.XX | Alcance: Y pts".
    // Lo añade al listado visible para conservar el historial de contenidos liquidados.
    const item = document.createElement("div");
    item.innerHTML = `${codigo} (${titulo}) -&gt; Ingreso: <strong>$${ingreso.toFixed(2)}</strong> | Alcance: <strong>${Number(alcance.toFixed(2))} pts</strong>`;
    this.listaContenidos.appendChild(item);

    this.lblPagoTotal.innerHTML = `$${pagoTotal.toFixed(2)}`;
    this.lblPromedioIngreso.innerHTML = `$${promedioIngreso.toFixed(2)}`;
    this.lblMayorAlcance.innerHTML = codigoMayorAlcance;
  }

  // Hace visible la sección principal de la aplicación en el documento HTML plano.
  // Comprueba que el elemento contenedor exista antes de modificar su propiedad hidden.
  mostrar(): void {
    if (this.vista === null) return;
    this.vista.hidden = false;
  }

  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}
