import {iPlataforma} from "../interfaces/iPlataforma.js";

export default class vPlataformaPlain implements iPlataforma {
    private lblTotalComision: HTMLElement;
    private lblGananciaMayor: HTMLElement;

    private btNuevoSesion: HTMLElement;
    private listaSesion: HTMLElement;
    private vista: HTMLElement | null;

    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoSesion = document.getElementById("body_btNuevoSesion") as HTMLButtonElement;
        this.listaSesion = document.getElementById("body_listaSesion") as HTMLElement;
        this.lblTotalComision = document.getElementById("body_lblTotalComision") as HTMLElement;
        this.lblGananciaMayor = document.getElementById("body_lblGananciaMayor") as HTMLElement;
    }

    onNuevoSesion(callback: () => void): void {
        this.btNuevoSesion.onclick = callback;
    }

    reportar({
        codigo,
        materia,
        montoTotal,
        gananciaTutor,
        totalComision,
        gananciaMayor
    }:{ 
        codigo: string; 
        materia: string; 
        montoTotal: number; 
        gananciaTutor: number; 
        totalComision: number; 
        gananciaMayor: string
    }):void {
        const item = document.createElement("div");
        item.innerHTML = `${codigo} (${materia}) Total: $${montoTotal.toFixed(2)} Tutor gana: $${gananciaTutor.toFixed(2)}`;
        this.listaSesion.appendChild(item);

        this.lblTotalComision.innerHTML = `${totalComision.toFixed(2)}`;
        this.lblGananciaMayor.innerHTML = `${gananciaMayor}`;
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