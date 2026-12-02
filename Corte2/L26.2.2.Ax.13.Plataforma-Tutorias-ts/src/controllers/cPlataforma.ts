import mPlataforma from "../models/mPlataforma.js";
import {iPlataforma} from "../interfaces/iPlataforma.js";
import cSesion from "./cSesion.js";

export default class cPlataforma {
    private mPlataforma: mPlataforma = new mPlataforma();
    private vPlataforma: iPlataforma;
    private cSesion: cSesion;

    constructor(vistaPlataforma: iPlataforma, controladorSesion: cSesion) {
        this.vPlataforma = vistaPlataforma;
        this.cSesion = controladorSesion;
        this.vPlataforma.onNuevoSesion(() => this.procesar1Sesion());
    }

    private procesar1Sesion():void {
        this.cSesion.solicitarSesion((sesion) => {
            if(sesion !== null) {
                this.mPlataforma.procesarSesion(sesion);
                this.vPlataforma.reportar({
                    codigo: sesion.codigo,
                    materia: sesion.materia,
                    montoTotal: sesion.montoTotal(),
                    gananciaTutor: sesion.gananciaTutor(),
                    totalComision: this.mPlataforma.totalComision(),
                    gananciaMayor: this.mPlataforma.gananciaMayor()
                })
            }
        });
    }
}