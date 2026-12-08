//Interfaz Liga (Clase Base)
export enum tipoInscripcion {
    Estandar = "estandar",
    Relampago = "relampago",
    Torneo = "torneo",
}

export interface iInscripcion {
    get usuario(): string;
    get tipoInscripcion(): string;
    get capitanDoble(): boolean;
    get multiEntry(): boolean;

    mostrar(): void;
    ocultar(): void;

    onAceptar(callback: () => void): void;
    onCancelar(callback: () => void): void;
}