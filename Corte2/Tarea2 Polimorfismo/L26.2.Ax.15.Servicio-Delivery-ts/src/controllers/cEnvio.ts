import {iEnvio} from "../interfaces/iEnvio.js";
import {mEnvio} from "../models/mEnvio.js";
import mMoto from "../models/mMoto.js";
import mBici from "../models/mBici.js";

export default class cEnvio {
    private vista: iEnvio;
    private callback!: (envio:mEnvio | null) => void;

    constructor(vista:iEnvio) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }

    solicitarEnvio(callback: (envio:mEnvio | null) => void):void {
        this.callback = callback;
        this.vista.mostrar();
    }

    private btAceptarOnClick():void {
        const datos = {
            guia: this.vista.guia,
            montoPedido: this.vista.montoPedido,
        };

        let envio: mEnvio;

        if(this.vista.tipoEnvio) {
            envio = new mMoto({ ...datos, kilometro: this.vista.kilometro});
        } else {
            envio = new mBici({ ...datos, esBolsaTerm: this.vista.esBolsaTerm,
                 esHoraPico: this.vista.esHoraPico});
        }
        
        this.callback(envio);
        this.vista.ocultar();
    }

    private btCancelarOnClick():void {
        this.callback(null);
        this.vista.ocultar();
    }
}