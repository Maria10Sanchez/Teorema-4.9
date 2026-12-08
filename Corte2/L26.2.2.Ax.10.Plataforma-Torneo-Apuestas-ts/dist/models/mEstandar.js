//Modelo Estandar (Clase Heredada)
import { mInscripcion } from "./mInscripcion.js";
export default class mEstandar extends mInscripcion {
    constructor({ usuario }) {
        super({ usuario });
    }
    //Xp Base Estandar
    get xpEstandar() {
        return 50;
    }
    xpGanado() {
        return this.xpEstandar;
    }
    montoEntrada() {
        return this.cuotaBase;
    }
}
//# sourceMappingURL=mEstandar.js.map