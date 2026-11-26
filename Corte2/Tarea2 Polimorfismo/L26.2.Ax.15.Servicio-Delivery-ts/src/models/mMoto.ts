//Metodo de Moto (Clase menor Derivada)
import {mEnvio} from "./mEnvio.js";

export default class mMoto extends mEnvio {
    private _kilometro:number = 0;

    constructor({
        guia,
        montoPedido,
        kilometro
    }:{
        guia:string,
        montoPedido:number,
        kilometro:number
    }) {
        super({guia, montoPedido});
            this.kilometro = kilometro;
        }

//Kilometro
    set kilometro(kilometro:number) {
        this._kilometro = kilometro;
    }
    get kilometro():number {
        return this._kilometro;
    }

//Metodo
    kilometroRecorrido():number {
        return this.kilometro * 0.50
    }

    tarifaEnvio():number {
        return this.tarifaBase + this.kilometroRecorrido();
    }

    override montoEnvio():number {
        if(this.montoPedido > 25) {
            return this.tarifaEnvio() - 1.50;
        } else {
            return this.tarifaEnvio();
        }
    }

    tiempoKm():number {
        return this.kilometro * 1.5;
    }

    esPrioridad():number {
        if(this.montoPedido > 25) {
            return - 2;
        } else {
            return 0;
        }
    }

    override tiempoEstimado():number {
        return this.tiempoBase + this.tiempoKm() + this.esPrioridad();
    }
}