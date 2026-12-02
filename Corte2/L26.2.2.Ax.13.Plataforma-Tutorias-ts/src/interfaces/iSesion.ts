//Interfaz Sesion (Clase Base)
export interface iSesion {
    get codigo():string;
    get materia():string;
    get horas():number;
    get esUrgente():boolean;
    get asistencia():number;
    get guiaPdf():boolean;

    get tipoSesion():boolean; //true = invividual, false = grupal

    mostrar():void;
    ocultar():void;

    onAceptar(callback:() => void):void;
    onCancelar(callback:() => void):void;
}