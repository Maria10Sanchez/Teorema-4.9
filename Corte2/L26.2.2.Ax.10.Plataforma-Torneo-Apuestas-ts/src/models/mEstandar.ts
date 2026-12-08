//Modelo Estandar (Clase Heredada)
import {mInscripcion} from "./mInscripcion.js";

export default class mEstandar extends mInscripcion {
    constructor({
        usuario
    }:{
        usuario:string
    }) {
        super({usuario});
    }

//Xp Base Estandar
    protected get xpEstandar():number {
        return 50;
    }

    override xpGanado():number {
        return this.xpEstandar;
    }

    override montoEntrada():number {
        return this.cuotaBase
    }
}