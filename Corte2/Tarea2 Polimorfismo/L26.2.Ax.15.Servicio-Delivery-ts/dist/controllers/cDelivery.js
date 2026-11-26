import mDelivery from "../models/mDelivery.js";
export default class cDelivery {
    mDelivery = new mDelivery();
    vDelivery;
    cEnvio;
    constructor(vistaDelivery, controladorEnvio) {
        this.vDelivery = vistaDelivery;
        this.cEnvio = controladorEnvio;
        this.vDelivery.onNuevoEnvio(() => this.procesar1Envio());
    }
    procesar1Envio() {
        this.cEnvio.solicitarEnvio((envio) => {
            if (envio !== null) {
                this.mDelivery.procesarEnvio(envio);
                this.vDelivery.reportar({
                    guia: envio.guia,
                    montoEnvio: envio.montoEnvio(),
                    tiempoEstimado: envio.tiempoEstimado(),
                    totalMoto: this.mDelivery.totalMoto(),
                    totalBici: this.mDelivery.totalBici(),
                    promedioEnvio: this.mDelivery.promedioEnvio(),
                    promedioTiempo: this.mDelivery.promedioTiempo(),
                });
            }
        });
    }
}
//# sourceMappingURL=cDelivery.js.map