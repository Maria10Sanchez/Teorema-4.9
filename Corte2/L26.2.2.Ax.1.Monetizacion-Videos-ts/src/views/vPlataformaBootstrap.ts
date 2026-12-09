// VISTA MAYOR BOOTSTRAP — vPlataformaBootstrap.ts
// Implementa el panel principal con Bootstrap 5 para mostrar la liquidación de contenidos.

import { iPlataforma } from "../interfaces/iPlataforma.js";
export default class vPlataformaBootstrap implements iPlataforma {
  private btNuevoContenido: HTMLButtonElement;
  private tbContenidos: HTMLElement;
  private lblPagoTotal: HTMLElement;
  private lblPromedioIngreso: HTMLElement;
  private lblMayorAlcance: HTMLElement;

  constructor() {
    this.btNuevoContenido = document.getElementById("body_btNuevoContenido") as HTMLButtonElement;
    this.tbContenidos = document.getElementById("body_tbContenidos") as HTMLElement;
    this.lblPagoTotal = document.getElementById("body_lblPagoTotal") as HTMLElement;
    this.lblPromedioIngreso = document.getElementById("body_lblPromedioIngreso") as HTMLElement;
    this.lblMayorAlcance = document.getElementById("body_lblMayorAlcance") as HTMLElement;
  }

  onNuevoContenido(callback: () => void): void {
    this.btNuevoContenido.onclick = callback;
  }

  // Inserta una nueva fila en la tabla con los resultados del contenido y actualiza el resumen.
  // Formatea los montos monetarios con dos decimales y el alcance en puntos limpios.
  // Agrega la fila del contenido procesado y actualiza el resumen mensual.
  reportar({
    codigo,
    titulo,
    tipo,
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
    // Crea la fila HTML para la publicación procesada con ingreso en dólares y alcance en pts.
    // La agrega al final de la tabla conservando el orden de registro del usuario.
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${codigo}</td>
      <td>${titulo}</td>
      <td>${tipo}</td>
      <td class="text-end">$${ingreso.toFixed(2)}</td>
      <td class="text-end">${Number(alcance.toFixed(2))} pts</td>
    `;
    this.tbContenidos.appendChild(fila);
    this.lblPagoTotal.innerHTML = `$${pagoTotal.toFixed(2)}`;
    this.lblPromedioIngreso.innerHTML = `$${promedioIngreso.toFixed(2)}`;
    this.lblMayorAlcance.innerHTML = codigoMayorAlcance;
  }
}
