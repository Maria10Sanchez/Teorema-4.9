//Metodo de Moto (Clase menor Derivada)
import { mEnvio } from "./mEnvio.js";
export default class mMoto extends mEnvio {
    _kilometro = 0;
    constructor({ guia, montoPedido, kilometro }) {
        super({ guia, montoPedido });
        this.kilometro = kilometro;
    }
    //Kilometro
    set kilometro(kilometro) {
        this._kilometro = kilometro;
    }
    get kilometro() {
        return this._kilometro;
    }
    //Metodo
    kilometroRecorrido() {
        return this.kilometro * 0.50;
    }
    tarifaEnvio() {
        return this.tarifaBase + this.kilometroRecorrido();
    }
    montoEnvio() {
        if (this.montoPedido > 25) {
            return this.tarifaEnvio() - 1.50;
        }
        else {
            return this.tarifaEnvio();
        }
    }
    tiempoKm() {
        return this.kilometro * 1.5;
    }
    esPrioridad() {
        if (this.montoPedido > 25) {
            return -2;
        }
        else {
            return 0;
        }
    }
    tiempoEstimado() {
        return this.tiempoBase + this.tiempoKm() + this.esPrioridad();
    }
}
//# sourceMappingURL=mMoto.js.map