//Modelo Tutoria Invididual (Clase heredada)
import {mSesion} from "./mSesion.js";

export default class mIndividual extends mSesion {
    private _esUrgente: boolean = false;

    constructor({
        codigo,
        materia,
        horas,
        esUrgente
    }:{
        codigo:string,
        materia:string,
        horas:number,
        esUrgente:boolean
    }) {
        super({codigo, materia, horas});
            this.esUrgente = esUrgente;
    }

//Urgencia 
    set esUrgente(esUrgente:boolean) {
        this._esUrgente = esUrgente;
    }
    get esUrgente():boolean {
        return this._esUrgente;
    }

//Metodos
    tarifaUrgencia():number {
        if(this.esUrgente === true) {
            return this.tarifaBase() * 0.25;
        } else {
            return 0;
        }
    }

    override montoTotal():number {
        return this.tarifaBase() + this.tarifaUrgencia();
    }
}