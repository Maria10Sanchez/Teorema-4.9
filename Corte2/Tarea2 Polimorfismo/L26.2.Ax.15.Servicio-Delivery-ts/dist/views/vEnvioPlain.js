export default class vEnvioPlain {
    inGuia;
    inMontoPedido;
    inKilometro;
    chkBolsaTerm;
    chkHoraPico;
    rowMoto;
    rowBici;
    selTipo;
    btAceptar;
    btCancelar;
    vista;
    constructor() {
        this.vista = document.getElementById("envio");
        this.inGuia = document.getElementById("envio_inGuia");
        this.inMontoPedido = document.getElementById("envio_inMontoPedido");
        this.inKilometro = document.getElementById("envio_inKilometro");
        this.chkBolsaTerm = document.getElementById("envio_chkBolsaTerm");
        this.chkHoraPico = document.getElementById("envio_chkHoraPico");
        this.rowMoto = document.getElementById("envio_rowMoto");
        this.rowBici = document.getElementById("envio_rowBici");
        this.selTipo = document.getElementById("envio_selTipo");
        this.btAceptar = document.getElementById("envio_btAceptar");
        this.btCancelar = document.getElementById("envio_btCancelar");
        this.selTipo.onchange = () => this.actualizar();
    }
    actualizar() {
        if (this.selTipo.value === "moto") {
            this.rowMoto.hidden = false;
            this.rowBici.hidden = true;
        }
        else {
            this.rowMoto.hidden = true;
            this.rowBici.hidden = false;
        }
    }
    get guia() {
        return this.inGuia.value.trim();
    }
    get montoPedido() {
        return this.inMontoPedido ? +this.inMontoPedido.value : 0;
    }
    get kilometro() {
        return this.inKilometro ? +this.inKilometro.value : 0;
    }
    get tipoEnvio() {
        return this.selTipo.value === "moto";
    }
    get esBolsaTerm() {
        return this.chkBolsaTerm ? this.chkBolsaTerm.checked : false;
    }
    get esHoraPico() {
        return this.chkHoraPico ? this.chkHoraPico.checked : false;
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
        this.inGuia.value = "";
        this.inMontoPedido.value = "";
        this.inKilometro.value = "";
        this.selTipo.value = "moto";
        this.chkBolsaTerm.checked = false;
        this.chkHoraPico.checked = false;
        this.actualizar();
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=vEnvioPlain.js.map