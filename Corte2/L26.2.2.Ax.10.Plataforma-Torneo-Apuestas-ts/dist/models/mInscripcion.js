//Modelo Inscripción (Clase Base)
export class mInscripcion {
    _usuario = "";
    constructor({ usuario }) {
        this.usuario = usuario.trim();
    }
    //Usuario
    set usuario(usuario) {
        this._usuario = usuario.trim();
    }
    get usuario() {
        return this._usuario;
    }
    //Cuota Base
    get cuotaBase() {
        return 5;
    }
}
//# sourceMappingURL=mInscripcion.js.map