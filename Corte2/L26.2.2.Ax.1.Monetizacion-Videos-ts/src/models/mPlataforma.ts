import { mContenido } from "./mContenido.js";

// Modelo mayor: liquida ingresos mensuales y rastrea el contenido con mayor alcance.
export default class mPlataforma {
  private acPagoTotal: number;
  private cntPublicaciones: number;

  // Almacena el mayor puntaje de alcance ponderado encontrado hasta el momento.
  // Inicia en -Infinity para asegurar que la primera publicación procesada establezca el máximo.
  private mayorAlcance: number;
  private auxCodigoMayorAlcance: string;

  constructor() {
    this.acPagoTotal = 0;
    this.cntPublicaciones = 0;
    this.mayorAlcance = -Infinity;
    this.auxCodigoMayorAlcance = "";
  }

  // Procesa cualquier contenido hijo de mContenido invocando polimórficamente ingreso() y alcancePonderado().
  // Actualiza el pago total al creador, la cantidad de publicaciones y el video de mayor alcance.
  procesar(c: mContenido): void {
    const ingresoContenido = c.ingreso();
    const alcanceContenido = c.alcancePonderado();

    this.acPagoTotal = +(this.acPagoTotal + ingresoContenido).toFixed(2);
    this.cntPublicaciones++;

    // Compara el alcance ponderado actual contra el mayor registrado hasta ahora.
    // Si resulta superior, guarda el nuevo puntaje máximo junto con el código de ese video.
    if (alcanceContenido > this.mayorAlcance) {
      this.mayorAlcance = alcanceContenido;
      this.auxCodigoMayorAlcance = c.codigo;
    }
  }

  // Retorna el pago total acumulado en dólares que corresponde liquidar al creador.
  // Es consultado por el controlador principal para reportar el total en la vista.
  get pagoTotal(): number {
    return this.acPagoTotal;
  }

  get cantidadPublicaciones(): number {
    return this.cntPublicaciones;
  }

  get codigoMayorAlcance(): string {
    return this.auxCodigoMayorAlcance;
  }

  // Calcula el promedio de ingreso monetario por publicación dividiendo el total entre la cantidad.
  // Retorna cero cuando no existen publicaciones procesadas para evitar divisiones por cero.
  promedioIngreso(): number {
    if (this.cntPublicaciones === 0) return 0;
    else {
    return +(this.acPagoTotal / this.cntPublicaciones).toFixed(2);
  }
}
}