//Interfaz Plataforma (Clase Mayor)
export interface iPlataforma {
    onNuevoSesion(callback:() => void):void;

    reportar(datos: {
        codigo:string,
        materia:string,
        montoTotal:number,
        gananciaTutor:number,
        totalComision:number,
        gananciaMayor:string
    }):void;
}