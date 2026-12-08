import {iInscripcion, tipoInscripcion} from "../interfaces/iInscripcion.js";

export default class vInscripcionPlain implements iInscripcion {
    private inUsuario: HTMLInputElement;
    private chkCapitanDoble: HTMLInputElement;
    private chkMultiEntry: HTMLInputElement;

    private rowRelampago: HTMLElement;
    private rowTorneo: HTMLElement;

    private selTipo: HTMLSelectElement;
    private btAceptar: HTMLButtonElement;
    private btCancelar: HTMLButtonElement;
    private vista: HTMLElement;

    constructor() {
        this.vista = document.getElementById("inscripcion") as HTMLElement;
        this.inUsuario = document.getElementById("inscripcion_inUsuario") as HTMLInputElement;
        this.rowRelampago = document.getElementById("inscripcion_rowRelampago") as HTMLElement;
        
        this.chkCapitanDoble = document.getElementById("inscripcion_inCapitanDoble") as HTMLInputElement;
        this.rowTorneo = document.getElementById("inscripcion_rowTorneo") as HTMLElement;
        this.chkMultiEntry = document.getElementById("inscripcion_inMultiEntry") as HTMLInputElement;
        this.selTipo = document.getElementById("inscripcion_selTipo") as HTMLSelectElement;
        this.btAceptar = document.getElementById("inscripcion_btAceptar") as HTMLButtonElement;
        this.btCancelar = document.getElementById("inscripcion_btCancelar") as HTMLButtonElement;

        this.selTipo.onchange = () => this.actualizar();
    }

    private actualizar(): void {
        const tipo = this.selTipo.value as tipoInscripcion;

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

    get usuario(): string {
        return this.inUsuario.value.trim();
    }

    get tipoInscripcion(): tipoInscripcion {
        return this.selTipo.value as tipoInscripcion;
    }

    get capitanDoble(): boolean {
        if (this.tipoInscripcion !== tipoInscripcion.Relampago) return false;
        return this.chkCapitanDoble ? this.chkCapitanDoble.checked : false;
    }

    get multiEntry(): boolean {
        if (this.tipoInscripcion !== tipoInscripcion.Torneo) return false;
        return this.chkMultiEntry ? this.chkMultiEntry.checked : false;
    }

    onAceptar(callback: () => void): void {
        this.btAceptar.onclick = callback;
    }

    onCancelar(callback: () => void): void {
        this.btCancelar.onclick = callback;
    }

    mostrar(): void {
        if (this.vista === null) return;

        this.inUsuario.value = "";
        this.selTipo.value = tipoInscripcion.Estandar;
        this.chkCapitanDoble.checked = false;
        this.chkMultiEntry.checked = false;
        this.actualizar();
        this.vista.hidden = false;
    }

    ocultar(): void {
        if (this.vista === null) return;

        this.vista.hidden = true;
    }
}