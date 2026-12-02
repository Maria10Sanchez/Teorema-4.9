//Metodo Tutoria Invididual (Clase heredada)
import { mSesion } from "./mSesion.js";
export default class mIndividual extends mSesion {
    _esUrgente = false;
    constructor({ codigo, materia, horas, esUrgente }) {
        super({ codigo, materia, horas });
        this.esUrgente = esUrgente;
    }
    //Urgencia 
    set esUrgente(esUrgente) {
        this._esUrgente = esUrgente;
    }
    get esUrgente() {
        return this._esUrgente;
    }
    //Metodos
    tarifaUrgencia() {
        if (this.esUrgente === true) {
            return (this.tarifaBase * this.horas) * 0.25;
        }
        else {
            return 0;
        }
    }
    montoTotal() {
        return (this.tarifaBase * this.horas) + this.tarifaUrgencia();
    }
}
//# sourceMappingURL=mIndividual.js.map