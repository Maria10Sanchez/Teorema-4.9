//Metodo Tutoria Grupal (Clase heredada)
import {mSesion} from "./mSesion.js";

export default class mGrupal extends mSesion {
    private _asistencia:number = 0;
    private _guiaPdf:boolean = false;

    constructor({
        codigo,
        materia,
        horas,
        asistencia,
        guiaPdf
    }:{
        codigo:string,
        materia:string,
        horas:number,
        asistencia:number,
        guiaPdf:boolean
    }) {
        super({codigo, materia, horas});
            this.asistencia = asistencia;
            this.guiaPdf = guiaPdf;
    }

//Asistencia
    set asistencia(asistencia:number) {
        this._asistencia = asistencia;
    }
    get asistencia():number {
        return this._asistencia;
    }

//Requiere Guia en Pdf
    set guiaPdf(guiaPdf:boolean) {
        this._guiaPdf = guiaPdf;
    }
    get guiaPdf():boolean {
        return this._guiaPdf;
    }

//Tarifa por Asistencia
    protected get tarifaAsistencia() {
        return 4;
    }

//Tarifa por Asistencia
    protected get tarifaGuiaPdf() {
        return 1.5;
    }

//Metodos
    tarifaGrupal():number {
        return this.tarifaAsistencia * this.horas * this.asistencia;
    }

    costoGuiaPdf():number {
        if(this.guiaPdf === true) {
            return this.tarifaGuiaPdf * this.asistencia;
        } else {
            return 0;
        }
    }

    override montoTotal():number {
        return this.tarifaGrupal() + this.costoGuiaPdf();
    }
}