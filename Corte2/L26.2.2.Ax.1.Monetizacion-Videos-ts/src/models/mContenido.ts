export abstract class mContenido {
  // Es protegido para ser accesible desde esta clase base y sus subclases especializadas.
  protected _codigo: string;
  protected _titulo: string;
  protected _reproducciones: number;

  constructor({
    codigo,
    titulo,
    reproducciones,
  }: {
    codigo: string;
    titulo: string;
    reproducciones: number;
  }) {
    this._codigo = codigo.trim();
    this._titulo = titulo.trim();
    this._reproducciones = +reproducciones;
  }

  set codigo(valor: string) {
    this._codigo = valor.trim();
  }

  get codigo(): string {
    return this._codigo;
  }

  set titulo(valor: string) {
    this._titulo = valor.trim();
  }

  get titulo(): string {
    return this._titulo;
  }

  set reproducciones(valor: number) {
    this._reproducciones = +valor;
  }

  get reproducciones(): number {
    return this._reproducciones;
  }

  // Contrato polimórfico que exige a cada formato calcular el ingreso monetario generado.
  // Cada clase hija implementa su propia tarifa por reproducción y bonificaciones aplicables.
  abstract ingreso(): number;

  // Contrato polimórfico que exige a cada formato calcular su alcance ponderado en puntos.
  // Cada subclase aplica su regla específica de puntos por cada 100 reproducciones y extras.
  abstract alcancePonderado(): number;
}
