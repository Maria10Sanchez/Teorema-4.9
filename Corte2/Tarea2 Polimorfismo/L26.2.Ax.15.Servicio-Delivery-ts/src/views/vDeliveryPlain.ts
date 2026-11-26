import {iDelivery} from "../interfaces/iDelivery";

export default class vDeliveryPlain implements iDelivery {
    private lblTotalMoto: HTMLElement;
    private lblTotalBici: HTMLElement;
    private lblPromedioEnvio: HTMLElement;
    private lblPromedioTiempo: HTMLElement;

    private btNuevoEnvio: HTMLElement;
    private listaEnvio: HTMLElement;
    private vista: HTMLElement | null;

    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoEnvio = document.getElementById("body_btNuevoEnvio") as HTMLButtonElement;
        this.listaEnvio = document.getElementById("body_listaEnvio") as HTMLElement;
        this.lblTotalMoto = document.getElementById("body_lblTotalMoto") as HTMLElement;
        this.lblTotalBici = document.getElementById("body_lblTotalBici") as HTMLElement;
        this.lblPromedioEnvio = document.getElementById("body_lblPromedioEnvio") as HTMLElement;
        this.lblPromedioTiempo = document.getElementById("body_lblPromedioTiempo") as HTMLElement;
    }

    onNuevoEnvio(callback: () => void):void {
        this.btNuevoEnvio.onclick = callback;
    }

    reportar({
        guia,
        montoEnvio,
        tiempoEstimado,
        totalMoto,
        totalBici,
        promedioEnvio,
        promedioTiempo
    }:{
        guia:string,
        montoEnvio:number,
        tiempoEstimado:number,
        totalMoto:number,
        totalBici:number,
        promedioEnvio:number,
        promedioTiempo:number
    }):void {
        const item = document.createElement("div");
        item.innerHTML = `Guía ${guia}: ${montoEnvio.toFixed(2)} Tiempo estimado: ${tiempoEstimado.toFixed(1)} min`; 
        this.listaEnvio.appendChild(item);

        this.lblTotalMoto.innerHTML = `${totalMoto}`;
        this.lblTotalBici.innerHTML = `${totalBici}`;
        this.lblPromedioEnvio.innerHTML = `${promedioEnvio}`;
        this.lblPromedioTiempo.innerHTML = `${promedioTiempo}`;
    }

    mostrar():void {
        if(this.vista === null) return;

        this.vista.hidden = false;
    }

    ocultar():void {
        if(this.vista === null) return;
        
        this.vista.hidden = true;
    }
}