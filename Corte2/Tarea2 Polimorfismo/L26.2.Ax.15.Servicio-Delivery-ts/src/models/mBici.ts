//Metodo Bici (Clase menor Derivada)
import {mEnvio} from "./mEnvio.js";

export default class mBici extends mEnvio {
    private _esBolsaTerm:boolean = false;
    private _esHoraPico:boolean = false;

    constructor({
        guia,
        montoPedido,
        esBolsaTerm,
        esHoraPico
    }:{
        guia:string,
        montoPedido:number,
        esBolsaTerm:boolean,
        esHoraPico:boolean
    }) {
        super({guia, montoPedido});
            this.esBolsaTerm = esBolsaTerm;
            this.esHoraPico = esHoraPico;
        }
    
//Bolsa Termica
    set esBolsaTerm(esBolsaTerm:boolean) {
        this._esBolsaTerm = esBolsaTerm;
    }
    get esBolsaTerm():boolean {
        return this._esBolsaTerm;
    }

//Hora Pico
    set esHoraPico(esHoraPico:boolean) {
        this._esHoraPico = esHoraPico;
    }
    get esHoraPico():boolean {
        return this._esHoraPico;
    }

//Metodos
    tarifaBolsa():number {
        if(this.esBolsaTerm === true) {
            return 1;
        } else {
            return 0;
        }
    }

    tarifaHora():number {
        if(this.esHoraPico === true) {
            return 1.25;
        } else {
            return 0;
        }
    }

    override montoEnvio():number {
        return this.tarifaBase + this.tarifaBolsa() + this.tarifaHora();
    }

    tiempoTraslado():number {
        return 12;
    }

    esTiempoHoraPico():number {
        if(this.esHoraPico === true) {
            return 5;
        } else {
            return 0;
        }
    }

    esTiempoBolsa():number {
        if(this.esBolsaTerm === true) {
            return 2;
        } else {
            return 0;
        }
    }

    override tiempoEstimado():number {
        return this.tiempoBase + this.tiempoTraslado() + this.esTiempoHoraPico() + this.esTiempoBolsa();
    }
}