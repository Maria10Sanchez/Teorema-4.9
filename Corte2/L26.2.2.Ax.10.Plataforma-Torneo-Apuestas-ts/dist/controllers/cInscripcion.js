import mRelampago from "../models/mRelampago.js";
import mMegaTorneo from "../models/mMegaTorneo.js";
import mEstandar from "../models/mEstandar.js";
export default class cInscripcion {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }
    solicitarInscripcion(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btAceptarOnClick() {
        const datos = {
            usuario: this.vista.usuario,
        };
        let inscripcion;
        if (this.vista.tipoInscripcion === "estandar") {
            inscripcion = new mEstandar({ ...datos });
        }
        else if (this.vista.tipoInscripcion === "relampago") {
            inscripcion = new mRelampago({ ...datos, capitanDoble: this.vista.capitanDoble });
        }
        else if (this.vista.tipoInscripcion === "torneo") {
            inscripcion = new mMegaTorneo({ ...datos, multiEntry: this.vista.multiEntry });
        }
        else {
            throw new Error(`Tipo de Inscripción no válido: ${this.vista.tipoInscripcion}`);
        }
        this.callback(inscripcion);
        this.vista.ocultar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
}
//# sourceMappingURL=cInscripcion.js.map