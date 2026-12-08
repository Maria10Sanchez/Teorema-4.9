import mPlataforma from "../models/mPlataforma.js";
import {iPlataforma} from "../interfaces/iPlataforma.js";
import cInscripcion from "./cInscripcion.js";

export default class cPlataforma {
    private mPlataforma: mPlataforma = new mPlataforma();
    private vPlataforma: iPlataforma;
    private cInscripcion: cInscripcion;

    constructor(vistaPlataforma: iPlataforma, controladorInscripcion: cInscripcion) {
        this.vPlataforma = vistaPlataforma;
        this.cInscripcion = controladorInscripcion;

        this.vPlataforma.onNuevaInscripcion(() => this.procesar1Inscripcion());
    }

    private procesar1Inscripcion(): void {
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