//Modelo MegaTorneo (Clase Heredada)
import {mInscripcion} from "./mInscripcion.js";

export default class mMegaTorneo extends mInscripcion {
    private _multiEntry:boolean = false;

    constructor({
        usuario,
        multiEntry
    }:{
        usuario:string,
        multiEntry:boolean
    }) {
        super({usuario});
            this.multiEntry = multiEntry;
    }

//Multi-entry
    set multiEntry(multiEntry:boolean) {
        this._multiEntry = multiEntry;
    }
    get multiEntry():boolean {
        return this._multiEntry;
    }

//Xp Base Mega Torneo
    protected get xpMegaTorneo():number {
        return 200;
    }

//Se duplica la cuota base
    montoMegaTorneo() {
        return 2 * this.cuotaBase;
    }

//Descuento al tener más de un multi-entry
    descuentoMegaTorneo() {
        if(this.multiEntry === true) {
            return this.montoMegaTorneo() * 0.15;
        } else {
            return 0;
        }
    }

    override xpGanado():number {
        return this.xpMegaTorneo;
    }

    override montoEntrada():number {
        return this.montoMegaTorneo() - this.descuentoMegaTorneo();
    }
}