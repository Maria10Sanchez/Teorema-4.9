export default class vSesionPlain {
    inCodigo;
    inMateria;
    inHoras;
    chkUrgente;
    inAsistencia;
    chkGuiaPdf;
    rowIndividual;
    rowGrupal;
    selTipo;
    btAceptar;
    btCancelar;
    vista;
    constructor() {
        this.vista = document.getElementById("sesion");
        this.inCodigo = document.getElementById("sesion_inCodigo");
        this.inMateria = document.getElementById("sesion_inMateria");
        this.inHoras = document.getElementById("sesion_inHoras");
        this.chkUrgente = document.getElementById("sesion_inUrgente");
        this.inAsistencia = document.getElementById("sesion_inAsistencia");
        this.chkGuiaPdf = document.getElementById("sesion_inGuiaPdf");
        this.rowIndividual = document.getElementById("sesion_rowIndividual");
        this.rowGrupal = document.getElementById("sesion_rowGrupal");
        this.selTipo = document.getElementById("sesion_selTipo");
        this.btAceptar = document.getElementById("sesion_btAceptar");
        this.btCancelar = document.getElementById("sesion_btCancelar");
        this.selTipo.onchange = () => this.actualizar();
    }
    actualizar() {
        if (this.selTipo.value === "individual") {
            this.rowIndividual.hidden = false;
            this.rowGrupal.hidden = true;
        }
        else {
            this.rowIndividual.hidden = true;
            this.rowGrupal.hidden = false;
        }
    }
    get codigo() {
        return this.inCodigo.value.trim();
    }
    get materia() {
        return this.inMateria.value.trim();
    }
    get horas() {
        return this.inHoras ? +this.inHoras.value : 0;
    }
    get tipoSesion() {
        return this.selTipo.value === "individual";
    }
    get esUrgente() {
        return this.chkUrgente ? this.chkUrgente.checked : false;
    }
    get asistencia() {
        return this.inAsistencia ? +this.inAsistencia.value : 0;
    }
    get guiaPdf() {
        return this.chkGuiaPdf ? this.chkGuiaPdf.checked : false;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.inCodigo.value = "";
        this.inMateria.value = "";
        this.inHoras.value = "";
        this.selTipo.value = "individual";
        this.chkUrgente.checked = false;
        this.inAsistencia.value = "";
        this.chkGuiaPdf.checked = false;
        this.actualizar();
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=vSesionPlain.js.map