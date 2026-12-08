//Modelo Sesion (Clase Base)
export abstract class mSesion {
    protected _codigo: string = "";
    protected _materia: string = "";
    protected _horas: number = 0;

    constructor({
        codigo, 
        materia, 
        horas
    }:{
        codigo:string, 
        materia:string, 
        horas:number
    }) {
        this.codigo = codigo.trim();
        this.materia = materia.trim();
        this.horas =+ horas;
    }

//Codigo
    set codigo(codigo:string) {
        this._codigo = codigo.trim();
    }
    get codigo() {
        return this._codigo;
    }

//Materia
    set materia(materia:string) {
        this._materia = materia.trim();
    }
    get materia() {
        return this._materia;
    }

//Horas
    set horas(horas:number) {
        this._horas =+ horas;
    }
    get horas() {
        return this._horas;
    }

//Tarifa Base
    tarifaBase():number {
        return 6 * this.horas;
    }

//Comision de la Plataforma (15%)
    comisionApp():number {
        return this.montoTotal() * 0.15;
    }

//Ganancia del Tutor (85%)
    gananciaTutor():number {
        return this.montoTotal() * 0.85;
    }

//Monto Total
    abstract montoTotal():number;
}