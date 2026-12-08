//Modelo MegaTorneo (Clase Heredada)
import { mInscripcion } from "./mInscripcion.js";
export default class mMegaTorneo extends mInscripcion {
    _multiEntry = false;
    constructor({ usuario, multiEntry }) {
        super({ usuario });
        this.multiEntry = multiEntry;
    }
    //Multi-entry
    set multiEntry(multiEntry) {
        this._multiEntry = multiEntry;
    }
    get multiEntry() {
        return this._multiEntry;
    }
    //Xp Base Mega Torneo
    get xpMegaTorneo() {
        return 200;
    }
    //Se duplica la cuota base
    montoMegaTorneo() {
        return 2 * this.cuotaBase;
    }
    //Descuento al tener más de un multi-entry
    descuentoMegaTorneo() {
        if (this.multiEntry === true) {
            return this.montoMegaTorneo() * 0.15;
        }
        else {
            return 0;
        }
    }
    xpGanado() {
        return this.xpMegaTorneo;
    }
    montoEntrada() {
        return this.montoMegaTorneo() - this.descuentoMegaTorneo();
    }
}
//# sourceMappingURL=mMegaTorneo.js.map