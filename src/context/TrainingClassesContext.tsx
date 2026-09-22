import {
    createContext,
    ReactNode,
    useContext,
    useState,
} from "react";

import { trainingClasses as initialTrainingClasses } from "../data/mockData";
import { TrainingClass } from "../types/TrainingClass";

interface TrainingClassFormData {
    name: string;
    dayOfWeek: string;
    startTime: string;
    endTime: string;
}

interface TrainingClassesContextType {
    trainingClasses: TrainingClass[];

    addTrainingClass: (
        data: TrainingClassFormData
    ) => void;

    updateTrainingClass: (
        trainingClassId: number,
        data: TrainingClassFormData
    ) => void;

    deleteTrainingClass: (
        trainingClassId: number
    ) => void;

    addClientToClass: (
        trainingClassId: number,
        clientId: number
    ) => void;

    removeClientFromClass: (
        trainingClassId: number,
        clientId: number
    ) => void;
}

const TrainingClassesContext =
    createContext<
        TrainingClassesContextType | undefined
    >(undefined);

interface TrainingClassesProviderProps {
    children: ReactNode;
}

export function TrainingClassesProvider({
    children,
}: TrainingClassesProviderProps) {
    const [
        trainingClasses,
        setTrainingClasses,
    ] = useState<TrainingClass[]>(
        initialTrainingClasses
    );

    /*
     * Crear una nueva clase.
     */
    function addTrainingClass(
        data: TrainingClassFormData
    ) {
        setTrainingClasses(
            (currentClasses) => {
                const newId =
                    Math.max(
                        0,
                        ...currentClasses.map(
                            (trainingClass) =>
                                trainingClass.id
                        )
                    ) + 1;

                const newTrainingClass: TrainingClass =
                {
                    id: newId,
                    name: data.name,
                    dayOfWeek: data.dayOfWeek,
                    startTime: data.startTime,
                    endTime: data.endTime,
                    clientIds: [],
                };

                return [
                    ...currentClasses,
                    newTrainingClass,
                ];
            }
        );
    }

    /*
     * Editar una clase existente.
     */
    function updateTrainingClass(
        trainingClassId: number,
        data: TrainingClassFormData
    ) {
        setTrainingClasses(
            (currentClasses) =>
                currentClasses.map(
                    (trainingClass) => {
                        if (
                            trainingClass.id !==
                            trainingClassId
                        ) {
                            return trainingClass;
                        }

                        return {
                            ...trainingClass,
                            name: data.name,
                            dayOfWeek:
                                data.dayOfWeek,
                            startTime:
                                data.startTime,
                            endTime:
                                data.endTime,
                        };
                    }
                )
        );
    }

    /*
     * Eliminar una clase.
     */
    function deleteTrainingClass(
        trainingClassId: number
    ) {
        setTrainingClasses(
            (currentClasses) =>
                currentClasses.filter(
                    (trainingClass) =>
                        trainingClass.id !==
                        trainingClassId
                )
        );
    }

    /*
     * Añadir un alumno a una clase.
     */
    function addClientToClass(
        trainingClassId: number,
        clientId: number
    ) {
        setTrainingClasses(
            (currentClasses) =>
                currentClasses.map(
                    (trainingClass) => {
                        if (
                            trainingClass.id !==
                            trainingClassId
                        ) {
                            return trainingClass;
                        }

                        /*
                         * Evitamos añadir dos veces
                         * al mismo alumno.
                         */
                        if (
                            trainingClass.clientIds.includes(
                                clientId
                            )
                        ) {
                            return trainingClass;
                        }

                        return {
                            ...trainingClass,

                            clientIds: [
                                ...trainingClass.clientIds,
                                clientId,
                            ],
                        };
                    }
                )
        );
    }

    /*
     * Quitar un alumno de una clase.
     */
    function removeClientFromClass(
        trainingClassId: number,
        clientId: number
    ) {
        setTrainingClasses(
            (currentClasses) =>
                currentClasses.map(
                    (trainingClass) => {
                        if (
                            trainingClass.id !==
                            trainingClassId
                        ) {
                            return trainingClass;
                        }

                        return {
                            ...trainingClass,

                            clientIds:
                                trainingClass.clientIds.filter(
                                    (id) =>
                                        id !== clientId
                                ),
                        };
                    }
                )
        );
    }

    return (
        <TrainingClassesContext.Provider
            value={{
                trainingClasses,
                addTrainingClass,
                updateTrainingClass,
                deleteTrainingClass,
                addClientToClass,
                removeClientFromClass,
            }}
        >
            {children}
        </TrainingClassesContext.Provider>
    );
}

export function useTrainingClasses() {
    const context =
        useContext(
            TrainingClassesContext
        );

    if (!context) {
        throw new Error(
            "useTrainingClasses debe utilizarse dentro de TrainingClassesProvider"
        );
    }

    return context;
}