import mPlataforma from "../models/mPlataforma.js";
export default class cPlataforma {
    mPlataforma = new mPlataforma();
    vPlataforma;
    cInscripcion;
    constructor(vistaPlataforma, controladorInscripcion) {
        this.vPlataforma = vistaPlataforma;
        this.cInscripcion = controladorInscripcion;
        this.vPlataforma.onNuevaInscripcion(() => this.procesar1Inscripcion());
    }
    procesar1Inscripcion() {
        this.cInscripcion.solicitarInscripcion((inscripcion) => {
            if (inscripcion !== null) {
                this.mPlataforma.procesarInscripcion(inscripcion);
                this.vPlataforma.reportar({
                    usuario: inscripcion.usuario,
                    montoEntrada: inscripcion.montoEntrada(),
                    xpGanado: inscripcion.xpGanado(),
                    pozoTotal: this.mPlataforma.pozoTotal(),
                    promedioXP: this.mPlataforma.promedioXP(),
                    usuarioMayor: this.mPlataforma.usuarioMayor()
                });
            }
        });
    }
}
//# sourceMappingURL=cPlataforma.js.map