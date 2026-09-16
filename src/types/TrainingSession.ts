/*Estados posibles de sesion*/
export type SessionStatus = "planeada" | "en_progreso" | "cancelada" | "completada";

/*Interfaz de sesion concreta*/
export interface TrainingSession{
    id: number;
    trainingClassId: number;
    date: string;
    status: SessionStatus;
}