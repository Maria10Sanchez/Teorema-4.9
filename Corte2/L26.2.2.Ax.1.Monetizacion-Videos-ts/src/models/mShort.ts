import { mContenido } from "./mContenido.js";

export class mShort extends mContenido {
  private _esTendencia: boolean;

  constructor({
    codigo,
    titulo,
    reproducciones,
    esTendencia,
  }: {
    codigo: string;
    titulo: string;
    reproducciones: number;
    esTendencia: boolean;
  }) {
    super({ codigo, titulo, reproducciones });
    this._esTendencia = esTendencia;
  }

  set esTendencia(valor: boolean) {
    this._esTendencia = valor;
  }

  get esTendencia(): boolean {
    return this._esTendencia;
  }

  // Calcula el ingreso monetario del Short pagando $0.001 por cada reproducción válida.
  // Si el audio pertenece a tendencias oficiales, suma un incentivo fijo de $5.00 al monto base.
  override ingreso(): number {
    const montoBase = this.reproducciones * 0.001;
    if (this.esTendencia) {
      return +(montoBase + 5).toFixed(2);
    }
    return +montoBase.toFixed(2);
  }

  // Calcula el alcance ponderado del Short otorgando 1 punto por cada 100 reproducciones.
  // Si el audio es tendencia oficial, suma 20 puntos extra al alcance base calculado.
  override alcancePonderado(): number {
    const alcanceBase = (this.reproducciones / 100) * 1;
    if (this.esTendencia) {
      return +(alcanceBase + 20).toFixed(2);
    }
    return +alcanceBase.toFixed(2);
  }
}
