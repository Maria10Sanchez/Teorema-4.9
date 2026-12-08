//Modelo Tutoria Grupal (Clase heredada)
import {mSesion} from "./mSesion.js";

export default class mGrupal extends mSesion {
    private _asisten:number = 0;
    private _guiaPdf:boolean = false;

    constructor({
        codigo,
        materia,
        horas,
        asisten,
        guiaPdf
    }:{
        codigo:string,
        materia:string,
        horas:number,
        asisten:number,
        guiaPdf:boolean
    }) {
        super({codigo, materia, horas});
            this.asisten = asisten;
            this.guiaPdf = guiaPdf;
    }

//asisten
    set asisten(asisten:number) {
        this._asisten = asisten;
    }
    get asisten():number {
        return this._asisten;
    }

//Requiere Guia en Pdf
    set guiaPdf(guiaPdf:boolean) {
        this._guiaPdf = guiaPdf;
    }
    get guiaPdf():boolean {
        return this._guiaPdf;
    }

//Tarifa por asisten
    protected get tarifaAsisten() {
        return 4;
    }

//Tarifa por asisten
    protected get tarifaGuiaPdf() {
        return 1.5;
    }

//Metodos
    tarifaGrupal():number {
        return this.tarifaAsisten * this.horas * this.asisten;
    }

    costoGuiaPdf():number {
        if(this.guiaPdf === true) {
            return this.tarifaGuiaPdf * this.asisten;
        } else {
            return 0;
        }
    }

    override montoTotal():number {
        return this.tarifaGrupal() + this.costoGuiaPdf();
    }
}