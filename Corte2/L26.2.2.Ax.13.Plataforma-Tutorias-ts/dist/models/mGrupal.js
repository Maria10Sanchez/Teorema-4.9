//Metodo Tutoria Grupal (Clase heredada)
import { mSesion } from "./mSesion.js";
export default class mGrupal extends mSesion {
    _asistencia = 0;
    _guiaPdf = false;
    constructor({ codigo, materia, horas, asistencia, guiaPdf }) {
        super({ codigo, materia, horas });
        this.asistencia = asistencia;
        this.guiaPdf = guiaPdf;
    }
    //Asistencia
    set asistencia(asistencia) {
        this._asistencia = asistencia;
    }
    get asistencia() {
        return this._asistencia;
    }
    //Requiere Guia en Pdf
    set guiaPdf(guiaPdf) {
        this._guiaPdf = guiaPdf;
    }
    get guiaPdf() {
        return this._guiaPdf;
    }
    //Tarifa por Asistencia
    get tarifaAsistencia() {
        return 4;
    }
    //Tarifa por Asistencia
    get tarifaGuiaPdf() {
        return 1.5;
    }
    //Metodos
    tarifaGrupal() {
        return this.tarifaAsistencia * this.horas * this.asistencia;
    }
    costoGuiaPdf() {
        if (this.guiaPdf === true) {
            return this.tarifaGuiaPdf * this.asistencia;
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