export default class vDeliveryPlain {
    lblTotalMoto;
    lblTotalBici;
    lblPromedioEnvio;
    lblPromedioTiempo;
    btNuevoEnvio;
    listaEnvio;
    vista;
    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoEnvio = document.getElementById("body_btNuevoEnvio");
        this.listaEnvio = document.getElementById("body_listaEnvio");
        this.lblTotalMoto = document.getElementById("body_lblTotalMoto");
        this.lblTotalBici = document.getElementById("body_lblTotalBici");
        this.lblPromedioEnvio = document.getElementById("body_lblPromedioEnvio");
        this.lblPromedioTiempo = document.getElementById("body_lblPromedioTiempo");
    }
    onNuevoEnvio(callback) {
        this.btNuevoEnvio.onclick = callback;
    }
    reportar({ guia, montoEnvio, tiempoEstimado, totalMoto, totalBici, promedioEnvio, promedioTiempo }) {
        const item = document.createElement("div");
        item.innerHTML = `Guía ${guia}: ${montoEnvio.toFixed(2)} Tiempo estimado: ${tiempoEstimado.toFixed(1)} min`;
        this.listaEnvio.appendChild(item);
        this.lblTotalMoto.innerHTML = `${totalMoto}`;
        this.lblTotalBici.innerHTML = `${totalBici}`;
        this.lblPromedioEnvio.innerHTML = `${promedioEnvio}`;
        this.lblPromedioTiempo.innerHTML = `${promedioTiempo}`;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=vDeliveryPlain.js.map