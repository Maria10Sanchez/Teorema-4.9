import mDelivery from "../models/mDelivery.js";
import {iDelivery} from "../interfaces/iDelivery.js";
import cEnvio from "./cEnvio.js";

export default class cDelivery {
    private mDelivery: mDelivery = new mDelivery();
    private vDelivery: iDelivery;
    private cEnvio: cEnvio;

    constructor(vistaDelivery: iDelivery, controladorEnvio: cEnvio) {
        this.vDelivery = vistaDelivery;
        this.cEnvio = controladorEnvio;

        this.vDelivery.onNuevoEnvio(() => this.procesar1Envio());
    }

    private procesar1Envio():void {
        this.cEnvio.solicitarEnvio((envio) => {
            if(envio !== null) {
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