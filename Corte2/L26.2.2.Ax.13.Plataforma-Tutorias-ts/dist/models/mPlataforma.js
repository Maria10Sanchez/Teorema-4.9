export default class mPlataforma {
    acmComision = 0;
    mayorGanancia = 0;
    auxCodigo = "";
    procesarSesion(sesion) {
        //Acumular comisiones
        this.acmComision += sesion.comisionApp();
        //Mayor Ganancia Tutor
        if (sesion.gananciaTutor() > this.mayorGanancia) {
            this.mayorGanancia = sesion.gananciaTutor();
            this.auxCodigo = sesion.codigo;
        }
    }
    //Metodos
    totalComision() {
        return this.acmComision;
    }
    gananciaMayor() {
        return this.auxCodigo;
    }
}
//# sourceMappingURL=mPlataforma.js.map