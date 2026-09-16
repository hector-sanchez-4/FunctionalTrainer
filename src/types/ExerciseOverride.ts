/*Interfaz para ejercicios de reemplazo*/
export interface ExerciseOverride{
    id: number;
    sessionExerciseId: number; //Ejercicio de la sesion
    clientId: number;
    replacementExerciseId: number; //Ejercicio de reemplazo
    notes?: string;
}