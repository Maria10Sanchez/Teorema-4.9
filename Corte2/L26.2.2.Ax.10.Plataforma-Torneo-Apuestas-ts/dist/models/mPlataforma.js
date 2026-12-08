export default class mPlataforma {
    acmPozo = 0;
    acmXP = 0;
    cntInscripciones = 0;
    mayorPago = 0;
    auxUsuario = "";
    procesarInscripcion(inscripcion) {
        //Acumular el pozo recaudado
        this.acmPozo += inscripcion.montoEntrada();
        //Acumular xp
        this.acmXP += inscripcion.xpGanado();
        //Contar Inscripciones
        this.cntInscripciones++;
        //Mayor pago
        if (inscripcion.montoEntrada() > this.mayorPago) {
            this.mayorPago = inscripcion.montoEntrada();
            this.auxUsuario = inscripcion.usuario;
        }
    }
    //Metodos
    pozoTotal() {
        return this.acmPozo;
    }
    promedioXP() {
        if (this.cntInscripciones > 0) {
            return this.acmXP / this.cntInscripciones;
        }
        else {
            return 0;
        }
    }
    usuarioMayor() {
        return this.auxUsuario;
    }
}
//# sourceMappingURL=mPlataforma.js.map