export default class vPlataformaPlain {
    lblTotalComision;
    lblGananciaMayor;
    btNuevoSesion;
    listaSesion;
    vista;
    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoSesion = document.getElementById("body_btNuevoSesion");
        this.listaSesion = document.getElementById("body_listaSesion");
        this.lblTotalComision = document.getElementById("body_lblTotalComision");
        this.lblGananciaMayor = document.getElementById("body_lblGananciaMayor");
    }
    onNuevoSesion(callback) {
        this.btNuevoSesion.onclick = callback;
    }
    reportar({ codigo, materia, montoTotal, gananciaTutor, totalComision, gananciaMayor }) {
        const item = document.createElement("div");
        item.innerHTML = `${codigo} (${materia}) Total: $${montoTotal.toFixed(2)} Tutor gana: $${gananciaTutor.toFixed(2)}`;
        this.listaSesion.appendChild(item);
        this.lblTotalComision.innerHTML = `${totalComision.toFixed(2)}`;
        this.lblGananciaMayor.innerHTML = `${gananciaMayor}`;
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