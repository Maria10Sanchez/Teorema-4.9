//Metodo Plataforma (Clase Mayor)
import {mInscripcion} from "./mInscripcion.js";

export default class mPlataforma {
    private acmPozo:number = 0;
    private acmXP:number = 0;
    private cntInscripciones:number = 0;
    private mayorPago:number = 0;
    private auxUsuario:string = "";

    procesarInscripcion(inscripcion:mInscripcion): void {
        //Acumular el pozo recaudado
        this.acmPozo += inscripcion.montoEntrada();

        //Acumular xp
        this.acmXP += inscripcion.xpGanado();

        //Contar Inscripciones
        this.cntInscripciones++;

        //Mayor pago
        if(inscripcion.montoEntrada() > this.mayorPago) {
            this.mayorPago = inscripcion.montoEntrada();
            this.auxUsuario = inscripcion.usuario;
        }
    }

//Metodos
    pozoTotal():number {
        return this.acmPozo;
    }

    promedioXP():number {
        if(this.cntInscripciones > 0) {
            return this.acmXP / this.cntInscripciones;
        } else {
            return 0;
        }
    }

    usuarioMayor():string {
        return this.auxUsuario;
    }
}