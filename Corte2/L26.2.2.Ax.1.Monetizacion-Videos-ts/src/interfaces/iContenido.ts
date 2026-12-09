// Contrato de la vista del formulario de registro (Bootstrap o HTML plano).
export interface iContenido {
  get codigo(): string;
  get titulo(): string;
  get reproducciones(): number;
  get tipo(): string;

  // Obtiene la duración en minutos ingresada cuando el contenido seleccionado es Video Largo.
  // Devuelve un número usado por mVideoLargo para evaluar el bono por superar los 10 minutos.
  get duracion(): number;

  // Indica si el usuario marcó que el audio del Short pertenece a tendencias oficiales.
  // Devuelve true cuando la casilla está seleccionada y false en caso contrario.
  get esTendencia(): boolean;

  mostrar(): void;
  ocultar(): void;

  // Registra la función callback que se ejecutará al hacer clic en el botón Registrar.
  // Conecta la confirmación del usuario en la vista con la lógica del controlador cContenido.
  onAceptar(callback: () => void): void;
  onCancelar(callback: () => void): void;
}
