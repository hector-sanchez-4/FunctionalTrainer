/*Interfaz de lesiones*/
export interface Injury{
    id: number;
    clientId: number;
    name: string;
    description?: string;
    bodyRegions: string[]; //Colección de partes del cuerpo afectadas
}