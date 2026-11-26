//Interfaz Envio
export interface iEnvio {
    get guia():string;
    get montoPedido():number;
    get esBolsaTerm():boolean;
    get esHoraPico():boolean;
    get kilometro():number;

    get tipoEnvio():boolean; //true = moto, false = bici

    mostrar():void;
    ocultar():void;

    onAceptar(callback:() => void):void;
    onCancelar(callback:() => void):void;
}