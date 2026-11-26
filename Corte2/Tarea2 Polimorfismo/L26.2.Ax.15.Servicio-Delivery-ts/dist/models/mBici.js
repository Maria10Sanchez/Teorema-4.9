//Metodo Bici (Clase menor Derivada)
import { mEnvio } from "./mEnvio.js";
export default class mBici extends mEnvio {
    _esBolsaTerm = false;
    _esHoraPico = false;
    constructor({ guia, montoPedido, esBolsaTerm, esHoraPico }) {
        super({ guia, montoPedido });
        this.esBolsaTerm = esBolsaTerm;
        this.esHoraPico = esHoraPico;
    }
    //Bolsa Termica
    set esBolsaTerm(esBolsaTerm) {
        this._esBolsaTerm = esBolsaTerm;
    }
    get esBolsaTerm() {
        return this._esBolsaTerm;
    }
    //Hora Pico
    set esHoraPico(esHoraPico) {
        this._esHoraPico = esHoraPico;
    }
    get esHoraPico() {
        return this._esHoraPico;
    }
    //Metodos
    tarifaBolsa() {
        if (this.esBolsaTerm === true) {
            return 1;
        }
        else {
            return 0;
        }
    }
    tarifaHora() {
        if (this.esHoraPico === true) {
            return 1.25;
        }
        else {
            return 0;
        }
    }
    montoEnvio() {
        return this.tarifaBase + this.tarifaBolsa() + this.tarifaHora();
    }
    tiempoTraslado() {
        return 12;
    }
    esTiempoHoraPico() {
        if (this.esHoraPico === true) {
            return 5;
        }
        else {
            return 0;
        }
    }
    esTiempoBolsa() {
        if (this.esBolsaTerm === true) {
            return 2;
        }
        else {
            return 0;
        }
    }
    tiempoEstimado() {
        return this.tiempoBase + this.tiempoTraslado() + this.esTiempoHoraPico() + this.esTiempoBolsa();
    }
}
//# sourceMappingURL=mBici.js.map