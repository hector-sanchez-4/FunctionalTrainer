/*Interfaz de lesiones*/
export interface Injury{
    id: number;
    clientId: number;
    name: string;
    description?: string;
    muscles: string[]; //Músculos afectados
    joints: string[]; //Articulaciones afectadas
}
