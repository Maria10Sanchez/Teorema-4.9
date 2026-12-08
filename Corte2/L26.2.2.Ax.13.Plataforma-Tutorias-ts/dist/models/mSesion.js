//Modelo Sesion (Clase Base)
export class mSesion {
    _codigo = "";
    _materia = "";
    _horas = 0;
    constructor({ codigo, materia, horas }) {
        this.codigo = codigo.trim();
        this.materia = materia.trim();
        this.horas = +horas;
    }
    //Codigo
    set codigo(codigo) {
        this._codigo = codigo.trim();
    }
    get codigo() {
        return this._codigo;
    }
    //Materia
    set materia(materia) {
        this._materia = materia.trim();
    }
    get materia() {
        return this._materia;
    }
    //Horas
    set horas(horas) {
        this._horas = +horas;
    }
    get horas() {
        return this._horas;
    }
    //Tarifa Base
    tarifaBase() {
        return 6 * this.horas;
    }
    //Comision de la Plataforma (15%)
    comisionApp() {
        return this.montoTotal() * 0.15;
    }
    //Ganancia del Tutor (85%)
    gananciaTutor() {
        return this.montoTotal() * 0.85;
    }
}
//# sourceMappingURL=mSesion.js.map