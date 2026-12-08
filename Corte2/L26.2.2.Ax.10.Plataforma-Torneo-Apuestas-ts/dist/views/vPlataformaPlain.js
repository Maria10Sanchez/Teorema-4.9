export default class vPlataformaPlain {
    lblPozoTotal;
    lblPromedioXP;
    lblUsuarioMayor;
    btNuevaInscripcion;
    listaInscripcion;
    vista;
    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevaInscripcion = document.getElementById("body_btNuevaInscripcion");
        this.listaInscripcion = document.getElementById("body_listaInscripcion");
        this.lblPozoTotal = document.getElementById("body_lblPozoTotal");
        this.lblPromedioXP = document.getElementById("body_lblPromedioXP");
        this.lblUsuarioMayor = document.getElementById("body_lblUsuarioMayor");
    }
    onNuevaInscripcion(callback) {
        this.btNuevaInscripcion.onclick = callback;
    }
    reportar({ usuario, montoEntrada, xpGanado, pozoTotal, promedioXP, usuarioMayor }) {
        const item = document.createElement("div");
        item.textContent = `${usuario} Entrada: $${montoEntrada.toFixed(2)} XP: ${xpGanado}`;
        this.listaInscripcion.appendChild(item);
        this.lblPozoTotal.textContent = `${pozoTotal.toFixed(2)}`;
        this.lblPromedioXP.textContent = `${promedioXP.toFixed(2)} XP`;
        this.lblUsuarioMayor.textContent = `${usuarioMayor}`;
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
//# sourceMappingURL=vPlataformaPlain.js.map