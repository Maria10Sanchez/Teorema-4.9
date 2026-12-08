//Interfaz Plataforma (Clase Mayor)
export interface iPlataforma {
    onNuevaInscripcion(callback:() => void):void;

    reportar(datos: {
        usuario:string,
        montoEntrada:number,
        xpGanado:number,
        pozoTotal:number,
        promedioXP:number,
        usuarioMayor:string
    }):void;
}
