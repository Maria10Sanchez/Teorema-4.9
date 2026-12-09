// Contrato de la vista principal de liquidación (Bootstrap o HTML plano).
export interface iPlataforma {
  onNuevoContenido(callback: () => void): void;

  // Renderiza el resultado del contenido recién procesado y actualiza el resumen mensual.
  // Recibe código, título, tipo, ingreso, alcance, pago total, promedio y mayor alcance.
  reportar(datos: {
    codigo: string;
    titulo: string;
    tipo: string;
    ingreso: number;
    alcance: number;
    pagoTotal: number;
    promedioIngreso: number;
    codigoMayorAlcance: string;
  }): void;
}
