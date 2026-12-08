//Modelo Tutoria Grupal (Clase heredada)
import { mSesion } from "./mSesion.js";
export default class mGrupal extends mSesion {
    _asisten = 0;
    _guiaPdf = false;
    constructor({ codigo, materia, horas, asisten, guiaPdf }) {
        super({ codigo, materia, horas });
        this.asisten = asisten;
        this.guiaPdf = guiaPdf;
    }
    //asisten
    set asisten(asisten) {
        this._asisten = asisten;
    }
    get asisten() {
        return this._asisten;
    }
    //Requiere Guia en Pdf
    set guiaPdf(guiaPdf) {
        this._guiaPdf = guiaPdf;
    }
    get guiaPdf() {
        return this._guiaPdf;
    }
    //Tarifa por asisten
    get tarifaasisten() {
        return 4;
    }
    //Tarifa por asisten
    get tarifaGuiaPdf() {
        return 1.5;
    }
    //Metodos
    tarifaGrupal() {
        return this.tarifaasisten * this.horas * this.asisten;
    }
    costoGuiaPdf() {
        if (this.guiaPdf === true) {
            return this.tarifaGuiaPdf * this.asisten;
        }
        else {
            return 0;
        }
    }
    montoTotal() {
        return this.tarifaGrupal() + this.costoGuiaPdf();
    }
}
//# sourceMappingURL=mGrupal.js.map