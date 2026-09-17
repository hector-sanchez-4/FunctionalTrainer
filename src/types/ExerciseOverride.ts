/*Interfaz para ejercicios de reemplazo*/
export interface ExerciseOverride{
    id: number;
    sessionExerciseId: number; //Ejercicio de la sesion a sustituir
    clientId: number; //Alumno para el que se hace la adaptación
    replacementExerciseId: number; //Ejercicio de reemplazo
    notes?: string; //Comentarios opcionales
}