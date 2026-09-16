/*Interfaz de ejercicios*/
export interface Exercise{
    id: number;
    name: string;
    description?: string;
    bodyRegions: string[]; //Colección de partes del cuerpo implicadas
}