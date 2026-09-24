import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

import { supabase } from "../lib/supabase";
import { TrainingClass } from "../types/TrainingClass";
import { useAuth } from "./AuthContext";

interface TrainingClassFormData {
    name: string;
    dayOfWeek: string;
    startTime: string;
    endTime: string;
}

interface TrainingClassesContextType {
    trainingClasses: TrainingClass[];
    loading: boolean;
    error: string | null;

    addTrainingClass: (
        data: TrainingClassFormData
    ) => Promise<void>;

    updateTrainingClass: (
        trainingClassId: number,
        data: TrainingClassFormData
    ) => Promise<void>;

    deleteTrainingClass: (
        trainingClassId: number
    ) => Promise<void>;

    addClientToClass: (
        trainingClassId: number,
        clientId: number
    ) => Promise<void>;

    removeClientFromClass: (
        trainingClassId: number,
        clientId: number
    ) => Promise<void>;
}

const TrainingClassesContext =
    createContext<
        TrainingClassesContextType | undefined
    >(undefined);

interface TrainingClassesProviderProps {
    children: ReactNode;
}

function formatDatabaseTime(
    time: string
) {
    return time.slice(0, 5);
}

export function TrainingClassesProvider({
    children,
}: TrainingClassesProviderProps) {
    const { user } = useAuth();

    const [
        trainingClasses,
        setTrainingClasses,
    ] = useState<TrainingClass[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState<string | null>(null);

    useEffect(() => {
        async function loadTrainingClasses() {
            if (!user) {
                setTrainingClasses([]);
                setLoading(false);
                return;
            }

            setLoading(true);
            setError(null);

            const {
                data: classesData,
                error: classesError,
            } = await supabase
                .from("training_classes")
                .select(
                    "id, name, day_of_week, start_time, end_time"
                )
                .eq(
                    "trainer_id",
                    user.id
                )
                .order("day_of_week", {
                    ascending: true,
                })
                .order("start_time", {
                    ascending: true,
                });

            if (classesError) {
                console.log(
                    "Error cargando clases:",
                    classesError.message
                );

                setError(
                    "No se han podido cargar las clases."
                );

                setLoading(false);
                return;
            }

            const {
                data: classClientsData,
                error: classClientsError,
            } = await supabase
                .from("class_clients")
                .select(
                    "training_class_id, client_id"
                )
                .eq(
                    "trainer_id",
                    user.id
                );

            if (classClientsError) {
                console.log(
                    "Error cargando alumnos de las clases:",
                    classClientsError.message
                );

                setError(
                    "No se han podido cargar los alumnos de las clases."
                );

                setLoading(false);
                return;
            }

            const loadedClasses: TrainingClass[] =
                (classesData ?? []).map(
                    (trainingClass) => {
                        const clientIds =
                            (
                                classClientsData ??
                                []
                            )
                                .filter(
                                    (
                                        relation
                                    ) =>
                                        relation.training_class_id ===
                                        trainingClass.id
                                )
                                .map(
                                    (
                                        relation
                                    ) =>
                                        relation.client_id
                                );

                        return {
                            id:
                                trainingClass.id,

                            name:
                                trainingClass.name,

                            dayOfWeek:
                                trainingClass.day_of_week,

                            startTime:
                                formatDatabaseTime(
                                    trainingClass.start_time
                                ),

                            endTime:
                                formatDatabaseTime(
                                    trainingClass.end_time
                                ),

                            clientIds,
                        };
                    }
                );

            setTrainingClasses(
                loadedClasses
            );

            setLoading(false);
        }

        loadTrainingClasses();
    }, [user]);

    /*
     * Crear una nueva clase.
     */
    async function addTrainingClass(
        data: TrainingClassFormData
    ) {
        if (!user) {
            setError(
                "Debes iniciar sesión para crear una clase."
            );
            return;
        }

        setError(null);

        const {
            data: createdClass,
            error,
        } = await supabase
            .from("training_classes")
            .insert({
                trainer_id: user.id,

                name:
                    data.name.trim(),

                day_of_week:
                    data.dayOfWeek,

                start_time:
                    data.startTime,

                end_time:
                    data.endTime,
            })
            .select(
                "id, name, day_of_week, start_time, end_time"
            )
            .single();

        if (error) {
            console.log(
                "Error creando clase:",
                error.message
            );

            setError(
                "No se ha podido crear la clase."
            );

            return;
        }

        const newTrainingClass: TrainingClass =
        {
            id:
                createdClass.id,

            name:
                createdClass.name,

            dayOfWeek:
                createdClass.day_of_week,

            startTime:
                formatDatabaseTime(
                    createdClass.start_time
                ),

            endTime:
                formatDatabaseTime(
                    createdClass.end_time
                ),

            clientIds: [],
        };

        setTrainingClasses(
            (currentClasses) => [
                ...currentClasses,
                newTrainingClass,
            ]
        );
    }

    /*
     * Editar una clase existente.
     */
    async function updateTrainingClass(
        trainingClassId: number,
        data: TrainingClassFormData
    ) {
        if (!user) {
            setError(
                "Debes iniciar sesión para modificar una clase."
            );
            return;
        }

        setError(null);

        const {
            data: updatedClass,
            error,
        } = await supabase
            .from("training_classes")
            .update({
                name:
                    data.name.trim(),

                day_of_week:
                    data.dayOfWeek,

                start_time:
                    data.startTime,

                end_time:
                    data.endTime,
            })
            .eq(
                "id",
                trainingClassId
            )
            .eq(
                "trainer_id",
                user.id
            )
            .select(
                "id, name, day_of_week, start_time, end_time"
            )
            .single();

        if (error) {
            console.log(
                "Error modificando clase:",
                error.message
            );

            setError(
                "No se ha podido modificar la clase."
            );

            return;
        }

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

                            name:
                                updatedClass.name,

                            dayOfWeek:
                                updatedClass.day_of_week,

                            startTime:
                                formatDatabaseTime(
                                    updatedClass.start_time
                                ),

                            endTime:
                                formatDatabaseTime(
                                    updatedClass.end_time
                                ),
                        };
                    }
                )
        );
    }

    /*
     * Eliminar una clase.
     */
    async function deleteTrainingClass(
        trainingClassId: number
    ) {
        if (!user) {
            setError(
                "Debes iniciar sesión para eliminar una clase."
            );
            return;
        }

        setError(null);

        const { error } =
            await supabase
                .from(
                    "training_classes"
                )
                .delete()
                .eq(
                    "id",
                    trainingClassId
                )
                .eq(
                    "trainer_id",
                    user.id
                );

        if (error) {
            console.log(
                "Error eliminando clase:",
                error.message
            );

            setError(
                "No se ha podido eliminar la clase."
            );

            return;
        }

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
    async function addClientToClass(
        trainingClassId: number,
        clientId: number
    ) {
        if (!user) {
            setError(
                "Debes iniciar sesión para añadir un alumno a una clase."
            );
            return;
        }

        const trainingClass =
            trainingClasses.find(
                (trainingClass) =>
                    trainingClass.id ===
                    trainingClassId
            );

        if (!trainingClass) {
            return;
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
            return;
        }

        setError(null);

        const { error } =
            await supabase
                .from("class_clients")
                .insert({
                    trainer_id:
                        user.id,

                    training_class_id:
                        trainingClassId,

                    client_id:
                        clientId,
                });

        if (error) {
            console.log(
                "Error añadiendo alumno a la clase:",
                error.message
            );

            setError(
                "No se ha podido añadir el alumno a la clase."
            );

            return;
        }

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
    async function removeClientFromClass(
        trainingClassId: number,
        clientId: number
    ) {
        if (!user) {
            setError(
                "Debes iniciar sesión para quitar un alumno de una clase."
            );
            return;
        }

        setError(null);

        const { error } =
            await supabase
                .from("class_clients")
                .delete()
                .eq(
                    "training_class_id",
                    trainingClassId
                )
                .eq(
                    "client_id",
                    clientId
                )
                .eq(
                    "trainer_id",
                    user.id
                );

        if (error) {
            console.log(
                "Error quitando alumno de la clase:",
                error.message
            );

            setError(
                "No se ha podido quitar el alumno de la clase."
            );

            return;
        }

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
                loading,
                error,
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