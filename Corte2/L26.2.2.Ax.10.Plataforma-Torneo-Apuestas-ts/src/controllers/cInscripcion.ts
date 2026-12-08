import {iInscripcion} from "../interfaces/iInscripcion.js";
import {mInscripcion} from "../models/mInscripcion.js";
import mRelampago from "../models/mRelampago.js";
import mMegaTorneo from "../models/mMegaTorneo.js";
import mEstandar from "../models/mEstandar.js"

export default class cInscripcion {
    private vista: iInscripcion;
    private callback!: (inscripcion:mInscripcion | null) => void;

    constructor(vista:iInscripcion) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }

    solicitarInscripcion(callback: (inscripcion:mInscripcion | null) => void):void {
        this.callback = callback;
        this.vista.mostrar();
    }

    private btAceptarOnClick():void {
        const datos = {
            usuario: this.vista.usuario,
        };

        let inscripcion: mInscripcion;

        if(this.vista.tipoInscripcion === "estandar") {
            inscripcion = new mEstandar({...datos});
        } else if(this.vista.tipoInscripcion === "relampago") {
            inscripcion = new mRelampago({...datos, capitanDoble: this.vista.capitanDoble});
        } else if(this.vista.tipoInscripcion === "torneo") {
            inscripcion = new mMegaTorneo({...datos, multiEntry: this.vista.multiEntry});
        } else {
            throw new Error(`Tipo de Inscripción no válido: ${this.vista.tipoInscripcion}`);
        }
        
        this.callback(inscripcion);
        this.vista.ocultar();
    }

    private btCancelarOnClick():void {
        this.callback(null);
        this.vista.ocultar();
    }
}