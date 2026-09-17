/*Comprobación de lesiones por ejercicio*/
import { Client } from "../types/Client";
import { Exercise } from "../types/Exercise";
import { Injury } from "../types/Injury";

export interface ExerciseConflict {
    client: Client;
    injury: Injury;
    matchingRegions: string[];
}

/**
 * Normalizar nombre de la zona (mayusculas, espacios...)
 */
function normalizeRegion(region: string): string {
    return region.trim().toLowerCase();
}

/**
 * Buscar conflictos entre ejercicio y lesiones
 * Devuelve lista de conflictos
 */
export function getExerciseConflicts(exercise: Exercise, clients: Client[], injuries: Injury[]): ExerciseConflict[] {
    const conflicts: ExerciseConflict[] = [];

    //Obtenemos zonas implicadas por el ejercicio y normalizamos
    const exerciseRegions = exercise.bodyRegions.map(normalizeRegion);

    //Recorrer todos los alumnos de la clase
    clients.forEach((client) => {
        //Buscar lesiones del alumno
        const clientInjuries = injuries.filter((injury) => injury.clientId === client.id
        );

        //Analizar cada lesion del alumno
        clientInjuries.forEach((injury) => {
            //Buscar que zonas de la lesion aparecen implicadas por el ejercicio
            const matchingRegions = injury.bodyRegions.filter((region) => exerciseRegions.includes(normalizeRegion(region))
            );

            //Si existe alguna coincidencia se guarda el conflicto
            if (matchingRegions.length > 0) {
                conflicts.push({ client, injury, matchingRegions });
            }
        });
    });
    return conflicts;
}


