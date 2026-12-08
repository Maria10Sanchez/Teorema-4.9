//Modelo Relampago (Clase Heredada)
import {mInscripcion} from "./mInscripcion.js";

export default class mRelampago extends mInscripcion{
    private _capitanDoble: boolean = false;

    constructor({
        usuario,
        capitanDoble
    }:{
        usuario:string,
        capitanDoble:boolean
    }){
        super({usuario});
            this.capitanDoble = capitanDoble;
    }

    set capitanDoble(capitanDoble:boolean){
        this._capitanDoble = capitanDoble;
    }
    get capitanDoble():boolean{
        return this._capitanDoble;
    }

//Emparejamiento directo
    protected get emparejar():number {
        return 3;
    }

//Uso comodin Capitan Doble
    protected get comodin():number {
        return 2.5;
    }

//Xp Base Relampago
    protected get xpRelampago():number {
        return 120;
    }

//Xp Adicional por Capitan Doble
    protected get xpCapitanDoble():number {
        return 30;
    }

//Activación de Comodin Capitan Doble
    adicionalCapitan() {
        if(this.capitanDoble === true) {
            return this.comodin;
        } else {
            return 0;
        }
    }

    override xpGanado():number {
        if(this.capitanDoble === true) {
            return this.xpRelampago + this.xpCapitanDoble;
        } else {
            return this.xpRelampago;
        }
    }

    override montoEntrada():number {
        return this.cuotaBase + this.emparejar + this.adicionalCapitan();
    }
}