//Metodo Plataforma (Clase Mayor) 
import mIndividual from "./mIndividual.js";
import mGrupal from "./mGrupal.js";
import {mSesion} from "./mSesion.js";

export default class mPlataforma {
    private acmComision:number = 0;
    private mayorGanancia:number = 0;
    private auxCodigo:string = "";

    procesarSesion(sesion:mSesion): void {
        //Acumular comisiones
        this.acmComision += sesion.comisionApp();

        //Mayor Ganancia Tutor
        if(sesion.gananciaTutor() > this.mayorGanancia) {
            this.mayorGanancia = sesion.gananciaTutor();
            this.auxCodigo = sesion.codigo;
        }
    }

//Metodos
    totalComision():number {
        return this.acmComision;
    }

    gananciaMayor():string {
        return this.auxCodigo;
    }
}