import mMoto from "../models/mMoto.js";
import mBici from "../models/mBici.js";
export default class cEnvio {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }
    solicitarEnvio(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btAceptarOnClick() {
        const datos = {
            guia: this.vista.guia,
            montoPedido: this.vista.montoPedido,
        };
        let envio;
        if (this.vista.tipoEnvio) {
            envio = new mMoto({ ...datos, kilometro: this.vista.kilometro });
        }
        else {
            envio = new mBici({ ...datos, esBolsaTerm: this.vista.esBolsaTerm,
                esHoraPico: this.vista.esHoraPico });
        }
        this.callback(envio);
        this.vista.ocultar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
}
//# sourceMappingURL=cEnvio.js.map