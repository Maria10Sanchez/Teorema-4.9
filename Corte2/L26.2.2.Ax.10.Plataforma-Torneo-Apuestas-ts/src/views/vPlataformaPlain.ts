import {iPlataforma} from "../interfaces/iPlataforma.js";

export default class vPlataformaPlain implements iPlataforma {
    private lblPozoTotal: HTMLElement;
    private lblPromedioXP: HTMLElement;
    private lblUsuarioMayor: HTMLElement;

    private btNuevaInscripcion: HTMLElement;
    private listaInscripcion: HTMLElement;
    private vista: HTMLElement | null;

    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevaInscripcion = document.getElementById("body_btNuevaInscripcion") as HTMLButtonElement;
        this.listaInscripcion = document.getElementById("body_listaInscripcion") as HTMLElement;
        this.lblPozoTotal = document.getElementById("body_lblPozoTotal") as HTMLElement;
        this.lblPromedioXP = document.getElementById("body_lblPromedioXP") as HTMLElement;
        this.lblUsuarioMayor = document.getElementById("body_lblUsuarioMayor") as HTMLElement;
    }

    onNuevaInscripcion(callback: () => void): void {
        this.btNuevaInscripcion.onclick = callback;
    }

    reportar({
        usuario,
        montoEntrada,
        xpGanado,
        pozoTotal,
        promedioXP,
        usuarioMayor
    }:{ 
        usuario: string; 
        montoEntrada: number; 
        xpGanado: number; 
        pozoTotal: number; 
        promedioXP: number; 
        usuarioMayor: string
    }):void {
        const item = document.createElement("div");
        item.textContent = `${usuario} Entrada: $${montoEntrada.toFixed(2)} XP: ${xpGanado}`;
        this.listaInscripcion.appendChild(item);

        this.lblPozoTotal.textContent = `${pozoTotal.toFixed(2)}`;
        this.lblPromedioXP.textContent = `${promedioXP.toFixed(2)} XP`;
        this.lblUsuarioMayor.textContent = `${usuarioMayor}`;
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
