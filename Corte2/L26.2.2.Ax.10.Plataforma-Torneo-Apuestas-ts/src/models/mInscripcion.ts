//Modelo Inscripción (Clase Base)
export abstract class mInscripcion {
    protected _usuario: string = "";
    
    constructor({
        usuario
    }:{
        usuario:string
    }) {
        this.usuario = usuario.trim();
    }

//Usuario
    set usuario(usuario:string) {
        this._usuario = usuario.trim();
    }
    get usuario() {
        return this._usuario;
    }

//Cuota Base
    protected get cuotaBase() {
        return 5;
    }

//XP Ganado
    abstract xpGanado():number

//Monto Entrada
    abstract montoEntrada():number
}