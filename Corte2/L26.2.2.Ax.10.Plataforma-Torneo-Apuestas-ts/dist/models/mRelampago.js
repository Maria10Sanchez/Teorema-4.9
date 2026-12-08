//Modelo Relampago (Clase Heredada)
import { mInscripcion } from "./mInscripcion.js";
export default class mRelampago extends mInscripcion {
    _capitanDoble = false;
    constructor({ usuario, capitanDoble }) {
        super({ usuario });
        this.capitanDoble = capitanDoble;
    }
    set capitanDoble(capitanDoble) {
        this._capitanDoble = capitanDoble;
    }
    get capitanDoble() {
        return this._capitanDoble;
    }
    //Emparejamiento directo
    get emparejar() {
        return 3;
    }
    //Uso comodin Capitan Doble
    get comodin() {
        return 2.5;
    }
    //Xp Base Relampago
    get xpRelampago() {
        return 120;
    }
    //Xp Adicional por Capitan Doble
    get xpCapitanDoble() {
        return 30;
    }
    //Activación de Comodin Capitan Doble
    adicionalCapitan() {
        if (this.capitanDoble === true) {
            return this.comodin;
        }
        else {
            return 0;
        }
    }
    xpGanado() {
        if (this.capitanDoble === true) {
            return this.xpRelampago + this.xpCapitanDoble;
        }
        else {
            return this.xpRelampago;
        }
    }
    montoEntrada() {
        return this.cuotaBase + this.emparejar + this.adicionalCapitan();
    }
}
//# sourceMappingURL=mRelampago.js.map