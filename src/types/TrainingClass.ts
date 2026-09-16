/*Interfaz de clase recurente*/
export interface TrainingClass{
    id: number;
    name: string;
    dayOfWeek: string;
    startTime: string;
    endTime: string;
    clientIds: number[];
}