/*Interfaz de ejercicios*/
export interface Exercise{
    id: number;
    name: string;
    description?: string;
    muscles: string[]; //Musculos involucrados
    joints: string[]; //Articulaciones involucradas
    category: ExerciseCategory; //Categoria de ejercicio
    isSystem?: boolean;
}

//Categorias provisionales
export type ExerciseCategory = "pierna" | "empuje" | "tiron" | "core" | "cardio"
                            | "movilidad" | "cuerpo_completo";