/*Comprobación de lesiones por ejercicio*/
import { Client } from "../types/Client";
import { Exercise } from "../types/Exercise";
import { Injury } from "../types/Injury";

export interface ExerciseConflict {
    client: Client;
    injury: Injury;
    matchingMuscles: string[];
    matchingJoints: string[];
}

/**
 * Normalizar nombre de la zona (mayusculas, espacios, acentos,...)
 */
function normalizeName(name: string): string {
    return name.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/**
 * Buscar conflictos entre ejercicio y lesiones
 * Devuelve lista de conflictos
 */
export function getExerciseConflicts(exercise: Exercise, clients: Client[], injuries: Injury[]): ExerciseConflict[] {
    const conflicts: ExerciseConflict[] = [];

    //Obtenemos zonas implicadas por el ejercicio y normalizamos
    const exerciseMuscles = exercise.muscles.map(normalizeName);
    const exerciseJoints = exercise.joints.map(normalizeName);

    //Recorrer todos los alumnos de la clase
    clients.forEach((client) => {
        //Buscar lesiones del alumno
        const clientInjuries = injuries.filter((injury) => injury.clientId === client.id
        );

        //Analizar cada lesion del alumno
        clientInjuries.forEach((injury) => {
            //Buscar musculos de la lesion aparecen implicadas por el ejercicio
            const matchingMuscles = injury.muscles.filter((muscle) => exerciseMuscles.includes(normalizeName(muscle))
            );

            //Buscar articulaciones de la lesion aparecen implicadas por el ejercicio
            const matchingJoints = injury.joints.filter((joint) => exerciseJoints.includes(normalizeName(joint))
            );

            //Si existe alguna coincidencia se guarda el conflicto
            if (matchingMuscles.length > 0 || matchingJoints.length > 0) {
                conflicts.push({ client, injury, matchingMuscles, matchingJoints});
            }
        });
    });
    return conflicts;
}


