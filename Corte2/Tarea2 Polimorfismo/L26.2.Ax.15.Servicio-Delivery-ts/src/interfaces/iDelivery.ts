//Interfaz de Delivery (Clase Mayor)
export interface iDelivery {
    onNuevoEnvio(callback:() => void):void;

    reportar(datos: {
        guia:string,
        montoEnvio:number,
        tiempoEstimado:number,
        totalMoto:number,
        totalBici:number,
        promedioEnvio:number,
        promedioTiempo:number
    }):void;
}