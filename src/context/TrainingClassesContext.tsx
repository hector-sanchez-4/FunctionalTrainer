import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

import { supabase } from "../lib/supabase";
import {
    DayOfWeek,
    TrainingClass,
    TrainingClassSchedule,
} from "../types/TrainingClass";
import { useAuth } from "./AuthContext";

export interface TrainingClassFormData {
    name: string;
    daysOfWeek: DayOfWeek[];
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

const dayOrder: Record<
    DayOfWeek,
    number
> = {
    lunes: 1,
    martes: 2,
    miércoles: 3,
    jueves: 4,
    viernes: 5,
    sábado: 6,
    domingo: 7,
};

function sortSchedules(
    schedules: TrainingClassSchedule[]
) {
    return [...schedules].sort(
        (a, b) => {
            const dayDifference =
                dayOrder[a.dayOfWeek] -
                dayOrder[b.dayOfWeek];

            if (dayDifference !== 0) {
                return dayDifference;
            }

            return a.startTime.localeCompare(
                b.startTime
            );
        }
    );
}

function sortTrainingClasses(
    classes: TrainingClass[]
) {
    return [...classes].sort(
        (a, b) => {
            const firstScheduleA =
                a.schedules[0];

            const firstScheduleB =
                b.schedules[0];

            if (
                !firstScheduleA &&
                !firstScheduleB
            ) {
                return a.name.localeCompare(
                    b.name,
                    "es"
                );
            }

            if (!firstScheduleA) {
                return 1;
            }

            if (!firstScheduleB) {
                return -1;
            }

            const dayDifference =
                dayOrder[
                    firstScheduleA.dayOfWeek
                ] -
                dayOrder[
                    firstScheduleB.dayOfWeek
                ];

            if (dayDifference !== 0) {
                return dayDifference;
            }

            const timeDifference =
                firstScheduleA.startTime.localeCompare(
                    firstScheduleB.startTime
                );

            if (timeDifference !== 0) {
                return timeDifference;
            }

            return a.name.localeCompare(
                b.name,
                "es"
            );
        }
    );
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
                    "id, name"
                )
                .eq(
                    "trainer_id",
                    user.id
                );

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
                data: schedulesData,
                error: schedulesError,
            } = await supabase
                .from(
                    "training_class_schedules"
                )
                .select(
                    "id, training_class_id, day_of_week, start_time, end_time"
                )
                .eq(
                    "trainer_id",
                    user.id
                );

            if (schedulesError) {
                console.log(
                    "Error cargando horarios de las clases:",
                    schedulesError.message
                );

                setError(
                    "No se han podido cargar los horarios de las clases."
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

                        const schedules:
                            TrainingClassSchedule[] =
                            (
                                schedulesData ??
                                []
                            )
                                .filter(
                                    (
                                        schedule
                                    ) =>
                                        schedule.training_class_id ===
                                        trainingClass.id
                                )
                                .map(
                                    (
                                        schedule
                                    ) => ({
                                        id:
                                            schedule.id,

                                        dayOfWeek:
                                            schedule.day_of_week as DayOfWeek,

                                        startTime:
                                            formatDatabaseTime(
                                                schedule.start_time
                                            ),

                                        endTime:
                                            formatDatabaseTime(
                                                schedule.end_time
                                            ),
                                    })
                                );

                        return {
                            id:
                                trainingClass.id,

                            name:
                                trainingClass.name,

                            schedules:
                                sortSchedules(
                                    schedules
                                ),

                            clientIds,
                        };
                    }
                );

            setTrainingClasses(
                sortTrainingClasses(
                    loadedClasses
                )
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

        const selectedDays =
            Array.from(
                new Set(
                    data.daysOfWeek
                )
            );

        if (selectedDays.length === 0) {
            setError(
                "Debes seleccionar al menos un día."
            );
            return;
        }

        setError(null);

        /*
         * Mientras mantengamos las columnas antiguas
         * de training_classes, guardamos también ahí
         * el primer horario seleccionado.
         */
        const firstDay =
            selectedDays[0];

        const {
            data: createdClass,
            error,
        } = await supabase
            .from("training_classes")
            .insert({
                trainer_id:
                    user.id,

                name:
                    data.name.trim(),

                day_of_week:
                    firstDay,

                start_time:
                    data.startTime,

                end_time:
                    data.endTime,
            })
            .select(
                "id, name"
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

        const {
            data: createdSchedules,
            error: schedulesError,
        } = await supabase
            .from(
                "training_class_schedules"
            )
            .insert(
                selectedDays.map(
                    (day) => ({
                        trainer_id:
                            user.id,

                        training_class_id:
                            createdClass.id,

                        day_of_week:
                            day,

                        start_time:
                            data.startTime,

                        end_time:
                            data.endTime,
                    })
                )
            )
            .select(
                "id, day_of_week, start_time, end_time"
            );

        if (schedulesError) {
            console.log(
                "Error creando horarios de la clase:",
                schedulesError.message
            );

            /*
             * Si falla la creación de los horarios,
             * eliminamos también la clase que acabamos
             * de crear para no dejar datos incompletos.
             */
            await supabase
                .from(
                    "training_classes"
                )
                .delete()
                .eq(
                    "id",
                    createdClass.id
                )
                .eq(
                    "trainer_id",
                    user.id
                );

            setError(
                "No se han podido crear los horarios de la clase."
            );

            return;
        }

        const newSchedules:
            TrainingClassSchedule[] =
            (
                createdSchedules ??
                []
            ).map(
                (schedule) => ({
                    id:
                        schedule.id,

                    dayOfWeek:
                        schedule.day_of_week as DayOfWeek,

                    startTime:
                        formatDatabaseTime(
                            schedule.start_time
                        ),

                    endTime:
                        formatDatabaseTime(
                            schedule.end_time
                        ),
                })
            );

        const newTrainingClass:
            TrainingClass = {
            id:
                createdClass.id,

            name:
                createdClass.name,

            schedules:
                sortSchedules(
                    newSchedules
                ),

            clientIds: [],
        };

        setTrainingClasses(
            (currentClasses) =>
                sortTrainingClasses([
                    ...currentClasses,
                    newTrainingClass,
                ])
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

        const selectedDays =
            Array.from(
                new Set(
                    data.daysOfWeek
                )
            );

        if (selectedDays.length === 0) {
            setError(
                "Debes seleccionar al menos un día."
            );
            return;
        }

        setError(null);

        const firstDay =
            selectedDays[0];

        const {
            data: updatedClass,
            error,
        } = await supabase
            .from("training_classes")
            .update({
                name:
                    data.name.trim(),

                /*
                 * Estas tres columnas son temporales
                 * mientras terminamos la migración.
                 */
                day_of_week:
                    firstDay,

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
                "id, name"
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

        const {
            error: deleteSchedulesError,
        } = await supabase
            .from(
                "training_class_schedules"
            )
            .delete()
            .eq(
                "training_class_id",
                trainingClassId
            )
            .eq(
                "trainer_id",
                user.id
            );

        if (deleteSchedulesError) {
            console.log(
                "Error eliminando horarios anteriores:",
                deleteSchedulesError.message
            );

            setError(
                "No se han podido actualizar los horarios de la clase."
            );

            return;
        }

        const {
            data: createdSchedules,
            error: schedulesError,
        } = await supabase
            .from(
                "training_class_schedules"
            )
            .insert(
                selectedDays.map(
                    (day) => ({
                        trainer_id:
                            user.id,

                        training_class_id:
                            trainingClassId,

                        day_of_week:
                            day,

                        start_time:
                            data.startTime,

                        end_time:
                            data.endTime,
                    })
                )
            )
            .select(
                "id, day_of_week, start_time, end_time"
            );

        if (schedulesError) {
            console.log(
                "Error creando nuevos horarios:",
                schedulesError.message
            );

            setError(
                "No se han podido actualizar los horarios de la clase."
            );

            return;
        }

        const newSchedules:
            TrainingClassSchedule[] =
            (
                createdSchedules ??
                []
            ).map(
                (schedule) => ({
                    id:
                        schedule.id,

                    dayOfWeek:
                        schedule.day_of_week as DayOfWeek,

                    startTime:
                        formatDatabaseTime(
                            schedule.start_time
                        ),

                    endTime:
                        formatDatabaseTime(
                            schedule.end_time
                        ),
                })
            );

        setTrainingClasses(
            (currentClasses) =>
                sortTrainingClasses(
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

                                schedules:
                                    sortSchedules(
                                        newSchedules
                                    ),
                            };
                        }
                    )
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