import { mContenido } from "./mContenido.js";

// Subclase especializada de mContenido que modela publicaciones en formato Video Largo.
// Incorpora la duración en minutos para determinar si aplica el bono por anuncios intermedios.
export class mVideoLargo extends mContenido {
  // Almacena la duración total del video largo expresada en minutos.
  // Si supera los 10 minutos, habilita el bono adicional del 25% sobre el monto base.
  private _duracion: number;

  // Inicializa un Video Largo enviando los datos comunes al constructor de mContenido.
  // Convierte y almacena la duración recibida en minutos como atributo propio de la clase.
  constructor({
    codigo,
    titulo,
    reproducciones,
    duracion,
  }: {
    codigo: string;
    titulo: string;
    reproducciones: number;
    duracion: number;
  }) {
    super({ codigo, titulo, reproducciones });
    this._duracion = +duracion;
  }

  set duracion(valor: number) {
    this._duracion = +valor;
  }

  get duracion(): number {
    return this._duracion;
  }

  // Calcula el ingreso monetario del video largo a razón de $0.004 por reproducción válida.
  // Si la duración supera los 10 minutos, añade un bono del 25% sobre el monto base generado.
  override ingreso(): number {
    const montoBase = this.reproducciones * 0.004;
    if (this.duracion > 10) {
      return +(montoBase * 1.25).toFixed(2);
    }
    return +montoBase.toFixed(2);
  }

  // Calcula el alcance ponderado del video largo otorgando 3 puntos por cada 100 reproducciones.
  // Redondea a dos decimales para devolver un puntaje limpio sin imprecisiones flotantes.
  override alcancePonderado(): number {
    return +((this.reproducciones / 100) * 3).toFixed(2);
  }
}
