import { tipoInscripcion } from "../interfaces/iInscripcion.js";
export default class vInscripcionPlain {
    inUsuario;
    chkCapitanDoble;
    chkMultiEntry;
    rowRelampago;
    rowTorneo;
    selTipo;
    btAceptar;
    btCancelar;
    vista;
    constructor() {
        this.vista = document.getElementById("inscripcion");
        this.inUsuario = document.getElementById("inscripcion_inUsuario");
        this.rowRelampago = document.getElementById("inscripcion_rowRelampago");
        this.chkCapitanDoble = document.getElementById("inscripcion_inCapitanDoble");
        this.rowTorneo = document.getElementById("inscripcion_rowTorneo");
        this.chkMultiEntry = document.getElementById("inscripcion_inMultiEntry");
        this.selTipo = document.getElementById("inscripcion_selTipo");
        this.btAceptar = document.getElementById("inscripcion_btAceptar");
        this.btCancelar = document.getElementById("inscripcion_btCancelar");
        this.selTipo.onchange = () => this.actualizar();
    }
    actualizar() {
        const tipo = this.selTipo.value;
        switch (tipo) {
            case tipoInscripcion.Estandar:
                this.rowRelampago.hidden = true;
                this.rowTorneo.hidden = true;
                break;
            case tipoInscripcion.Relampago:
                this.rowRelampago.hidden = false;
                this.rowTorneo.hidden = true;
                break;
            case tipoInscripcion.Torneo:
                this.rowRelampago.hidden = true;
                this.rowTorneo.hidden = false;
                break;
        }
    }
    get usuario() {
        return this.inUsuario.value.trim();
    }
    get tipoInscripcion() {
        return this.selTipo.value;
    }
    get capitanDoble() {
        if (this.tipoInscripcion !== tipoInscripcion.Relampago)
            return false;
        return this.chkCapitanDoble ? this.chkCapitanDoble.checked : false;
    }
    get multiEntry() {
        if (this.tipoInscripcion !== tipoInscripcion.Torneo)
            return false;
        return this.chkMultiEntry ? this.chkMultiEntry.checked : false;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.inUsuario.value = "";
        this.selTipo.value = tipoInscripcion.Estandar;
        this.chkCapitanDoble.checked = false;
        this.chkMultiEntry.checked = false;
        this.actualizar();
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=vInscripcionPlain.js.map