import mIndividual from "../models/mIndividual.js";
import mGrupal from "../models/mGrupal.js";
export default class cSesion {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }
    solicitarSesion(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btAceptarOnClick() {
        const datos = {
            codigo: this.vista.codigo,
            materia: this.vista.materia,
            horas: this.vista.horas
        };
        let sesion;
        if (this.vista.tipoSesion) {
            sesion = new mIndividual({ ...datos, esUrgente: this.vista.esUrgente });
        }
        else {
            sesion = new mGrupal({ ...datos, asistencia: this.vista.asistencia,
                guiaPdf: this.vista.guiaPdf });
        }
        this.callback(sesion);
        this.vista.ocultar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
}
//# sourceMappingURL=cSesion.js.map