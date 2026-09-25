export type DayOfWeek =
    | "lunes"
    | "martes"
    | "miércoles"
    | "jueves"
    | "viernes"
    | "sábado"
    | "domingo";

export interface TrainingClassSchedule {
    id: number;
    dayOfWeek: DayOfWeek;
    startTime: string;
    endTime: string;
}

/*Interfaz de clase recurente*/
export interface TrainingClass{
    id: number;
    name: string;
    schedules: TrainingClassSchedule[];
    clientIds: number[];
}