/*Interfaz para cada ejercicio en una sesion*/
export interface SessionExercise {
    id: number;
    sessionId: number;
    exerciseId: number;
    order: number;
    sets?: number;
    reps?: number;
    notes?: string;
}