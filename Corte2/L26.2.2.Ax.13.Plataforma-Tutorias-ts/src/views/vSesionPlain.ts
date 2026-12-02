import {iSesion} from "../interfaces/iSesion.js";

export default class vSesionPlain implements iSesion {
    private inCodigo: HTMLInputElement;
    private inMateria: HTMLInputElement;
    private inHoras: HTMLInputElement;
    private chkUrgente: HTMLInputElement;
    private inAsistencia: HTMLInputElement;
    private chkGuiaPdf: HTMLInputElement;
    private rowIndividual: HTMLElement;
    private rowGrupal: HTMLElement;
    private selTipo: HTMLSelectElement;
    private btAceptar: HTMLButtonElement;
    private btCancelar: HTMLButtonElement;
    private vista: HTMLElement;

    constructor() {
        this.vista = document.getElementById("sesion") as HTMLElement;
        this.inCodigo = document.getElementById("sesion_inCodigo") as HTMLInputElement;
        this.inMateria = document.getElementById("sesion_inMateria") as HTMLInputElement;
        this.inHoras = document.getElementById("sesion_inHoras") as HTMLInputElement;
        this.chkUrgente = document.getElementById("sesion_inUrgente") as HTMLInputElement;
        this.inAsistencia = document.getElementById("sesion_inAsistencia") as HTMLInputElement;
        this.chkGuiaPdf = document.getElementById("sesion_inGuiaPdf") as HTMLInputElement;
        this.rowIndividual = document.getElementById("sesion_rowIndividual") as HTMLElement;
        this.rowGrupal = document.getElementById("sesion_rowGrupal") as HTMLElement;
        this.selTipo = document.getElementById("sesion_selTipo") as HTMLSelectElement;
        this.btAceptar = document.getElementById("sesion_btAceptar") as HTMLButtonElement;
        this.btCancelar = document.getElementById("sesion_btCancelar") as HTMLButtonElement;

        this.selTipo.onchange = () => this.actualizar();
    }

    private actualizar():void {
        if(this.selTipo.value === "individual") {
            this.rowIndividual.hidden = false;
            this.rowGrupal.hidden = true;
        } else {
            this.rowIndividual.hidden = true;
            this.rowGrupal.hidden = false;
        }
    }

    get codigo():string {
        return this.inCodigo.value.trim();
    }

    get materia():string {
        return this.inMateria.value.trim();
    }

    get horas():number {
        return this.inHoras ? + this.inHoras.value: 0;
    }

    get tipoSesion():boolean {
        return this.selTipo.value === "individual";
    }

    get esUrgente():boolean {
        return this.chkUrgente ? this.chkUrgente.checked: false;
    }

    get asistencia():number {
        return this.inAsistencia ? + this.inAsistencia.value: 0;
    }

    get guiaPdf():boolean {
        return this.chkGuiaPdf ? this.chkGuiaPdf.checked: false;
    }

    onAceptar(callback: () => void):void {
        this.btAceptar.onclick = callback;
    }

    onCancelar(callback: () => void):void {
        this.btCancelar.onclick = callback;
    }  

    mostrar():void {
        if(this.vista === null) return;

        this.inCodigo.value = "";
        this.inMateria.value = "";
        this.inHoras.value = "";
        this.selTipo.value = "individual";
        this.chkUrgente.checked = false;
        this.inAsistencia.value = "";
        this.chkGuiaPdf.checked = false;
        this.actualizar();
        this.vista.hidden = false;
    }

    ocultar():void {
        if(this.vista === null) return;

        this.vista.hidden = true;
    }
}