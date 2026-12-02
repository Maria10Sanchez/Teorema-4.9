import mPlataforma from "../models/mPlataforma.js";
export default class cPlataforma {
    mPlataforma = new mPlataforma();
    vPlataforma;
    cSesion;
    constructor(vistaPlataforma, controladorSesion) {
        this.vPlataforma = vistaPlataforma;
        this.cSesion = controladorSesion;
        this.vPlataforma.onNuevoSesion(() => this.procesar1Sesion());
    }
    procesar1Sesion() {
        this.cSesion.solicitarSesion((sesion) => {
            if (sesion !== null) {
                this.mPlataforma.procesarSesion(sesion);
                this.vPlataforma.reportar({
                    codigo: sesion.codigo,
                    materia: sesion.materia,
                    montoTotal: sesion.montoTotal(),
                    gananciaTutor: sesion.gananciaTutor(),
                    totalComision: this.mPlataforma.totalComision(),
                    gananciaMayor: this.mPlataforma.gananciaMayor()
                });
            }
        });
    }
}
//# sourceMappingURL=cPlataforma.js.map