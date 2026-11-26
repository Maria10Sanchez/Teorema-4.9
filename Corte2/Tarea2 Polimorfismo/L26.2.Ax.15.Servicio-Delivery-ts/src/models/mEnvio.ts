//Metodo Envio (Clase menor)
export abstract class mEnvio {
    protected _guia: string = "";
    protected _montoPedido: number = 0;

    constructor({guia, montoPedido}: {guia:string, montoPedido:number}) {
        this.guia = guia.trim();
        this.montoPedido =+ montoPedido;
    }

//Número de Guía
    set guia(guia:string) {
        this._guia = guia.trim();
    }
    get guia() {
        return this._guia;
    }

//Monto del Pedido
    set montoPedido(montoPedido:number) {
        this._montoPedido =+ montoPedido;
    }
    get montoPedido() {
        return this._montoPedido;
    }

//Tarifa Base de Envio
    protected get tarifaBase() {
        return 2;
    }

//Tiempo Base de Preparación
    protected get tiempoBase() {
        return 10;
    }

//Monto Envio
    abstract montoEnvio():number;

//Tiempo Estimado
    abstract tiempoEstimado():number;
}