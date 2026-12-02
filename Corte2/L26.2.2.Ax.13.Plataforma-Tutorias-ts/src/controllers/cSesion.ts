import {iSesion} from "../interfaces/iSesion.js";
import {mSesion} from "../models/mSesion.js";
import mIndividual from "../models/mIndividual.js";
import mGrupal from "../models/mGrupal.js";

export default class cSesion {
    private vista: iSesion;
    private callback!: (sesion:mSesion | null) => void; 

    constructor(vista:iSesion) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }

    solicitarSesion(callback: (sesion:mSesion | null) => void):void {
        this.callback = callback;
        this.vista.mostrar();
    }

    private btAceptarOnClick():void {
        const datos = {
            codigo: this.vista.codigo,
            materia: this.vista.materia,
            horas: this.vista.horas
        };

        let sesion: mSesion;

        if(this.vista.tipoSesion) {
            sesion = new mIndividual({ ...datos, esUrgente: this.vista.esUrgente});
        } else {
            sesion = new mGrupal({ ...datos, asistencia: this.vista.asistencia,
                guiaPdf: this.vista.guiaPdf});
        }

        this.callback(sesion);
        this.vista.ocultar();
    }

    private btCancelarOnClick():void {
        this.callback(null);
        this.vista.ocultar();
    }
}