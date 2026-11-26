import {iEnvio} from "../interfaces/iEnvio";

export default class vEnvioPlain implements iEnvio {
    private inGuia: HTMLInputElement;
    private inMontoPedido: HTMLInputElement;
    private inKilometro: HTMLInputElement;
    private chkBolsaTerm: HTMLInputElement;
    private chkHoraPico: HTMLInputElement;
    private rowMoto: HTMLElement;
    private rowBici: HTMLElement;
    private selTipo: HTMLSelectElement;
    private btAceptar: HTMLButtonElement;
    private btCancelar: HTMLButtonElement;
    private vista: HTMLElement;

    constructor() {
        this.vista = document.getElementById("envio") as HTMLElement;
        this.inGuia = document.getElementById("envio_inGuia") as HTMLInputElement;
        this.inMontoPedido = document.getElementById("envio_inMontoPedido") as HTMLInputElement;
        this.inKilometro = document.getElementById("envio_inKilometro") as HTMLInputElement;
        this.chkBolsaTerm = document.getElementById("envio_chkBolsaTerm") as HTMLInputElement;
        this.chkHoraPico = document.getElementById("envio_chkHoraPico") as HTMLInputElement;
        this.rowMoto = document.getElementById("envio_rowMoto") as HTMLElement;
        this.rowBici = document.getElementById("envio_rowBici") as HTMLElement;
        this.selTipo = document.getElementById("envio_selTipo") as HTMLSelectElement;
        this.btAceptar = document.getElementById("envio_btAceptar") as HTMLButtonElement;
        this.btCancelar = document.getElementById("envio_btCancelar") as HTMLButtonElement;

        this.selTipo.onchange = () => this.actualizar();
    }

    private actualizar():void {
        if(this.selTipo.value === "moto") {
            this.rowMoto.hidden = false;
            this.rowBici.hidden = true;
        } else {
            this.rowMoto.hidden = true;
            this.rowBici.hidden = false;
        }
    }

    get guia():string {
        return this.inGuia.value.trim();
    }

    get montoPedido():number {
        return this.inMontoPedido ? + this.inMontoPedido.value: 0;
    }

    get kilometro():number {
        return this.inKilometro ? + this.inKilometro.value: 0;
    }

    get tipoEnvio():boolean {
        return this.selTipo.value === "moto";
    }

    get esBolsaTerm():boolean {
        return this.chkBolsaTerm ? this.chkBolsaTerm.checked: false;
    }

    get esHoraPico():boolean {
        return this.chkHoraPico ? this.chkHoraPico.checked: false;
    }

    onAceptar(callback: () => void):void {
        this.btAceptar.onclick = callback;
    }

    onCancelar(callback: () => void):void {
        this.btCancelar.onclick = callback;
    }

    mostrar():void {
        if(this.vista === null) return;

        this.inGuia.value = "";
        this.inMontoPedido.value = "";
        this.inKilometro.value = "";
        this.selTipo.value = "moto";
        this.chkBolsaTerm.checked = false;
        this.chkHoraPico.checked = false;
        this.actualizar();
        this.vista.hidden = false;       
    }

    ocultar():void {
        if(this.vista === null) return;

        this.vista.hidden = true;
    }
}