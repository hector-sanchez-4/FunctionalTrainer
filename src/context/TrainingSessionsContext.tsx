import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

import { supabase } from "../lib/supabase";
import {
    SessionStatus,
    TrainingSession,
} from "../types/TrainingSession";
import { useAuth } from "./AuthContext";

interface TrainingSessionsContextType {
    trainingSessions: TrainingSession[];
    loading: boolean;
    error: string | null;

    addTrainingSession: (
        trainingClassId: number,
        date: string
    ) => Promise<boolean>;

    updateTrainingSessionStatus: (
        sessionId: number,
        status: SessionStatus
    ) => Promise<void>;

    deleteTrainingSession: (
        sessionId: number
    ) => Promise<void>;
}

const TrainingSessionsContext =
    createContext<
        TrainingSessionsContextType | undefined
    >(undefined);

interface TrainingSessionsProviderProps {
    children: ReactNode;
}

function databaseStatusToSessionStatus(
    status: string
): SessionStatus {
    switch (status) {
        case "in_progress":
            return "en_progreso";

        case "cancelled":
            return "cancelada";

        case "completed":
            return "completada";

        case "planned":
        default:
            return "planeada";
    }
}

function sessionStatusToDatabaseStatus(
    status: SessionStatus
) {
    switch (status) {
        case "en_progreso":
            return "in_progress";

        case "cancelada":
            return "cancelled";

        case "completada":
            return "completed";

        case "planeada":
        default:
            return "planned";
    }
}

export function TrainingSessionsProvider({
    children,
}: TrainingSessionsProviderProps) {
    const { user } = useAuth();

    const [
        trainingSessions,
        setTrainingSessions,
    ] = useState<TrainingSession[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState<string | null>(null);

    useEffect(() => {
        async function loadTrainingSessions() {
            if (!user) {
                setTrainingSessions([]);
                setLoading(false);
                return;
            }

            setLoading(true);
            setError(null);

            const {
                data,
                error,
            } = await supabase
                .from("training_sessions")
                .select(
                    "id, training_class_id, date, status"
                )
                .eq(
                    "trainer_id",
                    user.id
                )
                .order("date", {
                    ascending: true,
                });

            if (error) {
                console.log(
                    "Error cargando sesiones:",
                    error.message
                );

                setError(
                    "No se han podido cargar las sesiones."
                );

                setLoading(false);
                return;
            }

            const loadedSessions: TrainingSession[] =
                (data ?? []).map(
                    (session) => ({
                        id: session.id,

                        trainingClassId:
                            session.training_class_id,

                        date:
                            session.date,

                        status:
                            databaseStatusToSessionStatus(
                                session.status
                            ),
                    })
                );

            setTrainingSessions(
                loadedSessions
            );

            setLoading(false);
        }

        loadTrainingSessions();
    }, [user]);

    async function addTrainingSession(
        trainingClassId: number,
        date: string
    ) {
        if (!user) {
            setError(
                "Debes iniciar sesión para crear una sesión."
            );

            return false;
        }

        setError(null);

        const {
            data: createdSession,
            error,
        } = await supabase
            .from("training_sessions")
            .insert({
                trainer_id:
                    user.id,

                training_class_id:
                    trainingClassId,

                date,

                status:
                    "planned",
            })
            .select(
                "id, training_class_id, date, status"
            )
            .single();

        if (error) {
            console.log(
                "Error creando sesión:",
                error.message
            );

            if (error.code === "23505") {
                setError(
                    "Ya existe una sesión de esta clase para esa fecha."
                );
            } else {
                setError(
                    "No se ha podido crear la sesión."
                );
            }

            return false;
        }

        const newSession: TrainingSession =
        {
            id:
                createdSession.id,

            trainingClassId:
                createdSession.training_class_id,

            date:
                createdSession.date,

            status:
                databaseStatusToSessionStatus(
                    createdSession.status
                ),
        };

        setTrainingSessions(
            (currentSessions) =>
                [
                    ...currentSessions,
                    newSession,
                ].sort(
                    (a, b) =>
                        a.date.localeCompare(
                            b.date
                        )
                )
        );

        return true;
    }

    async function updateTrainingSessionStatus(
        sessionId: number,
        status: SessionStatus
    ) {
        if (!user) {
            setError(
                "Debes iniciar sesión para modificar una sesión."
            );
            return;
        }

        setError(null);

        const {
            data: updatedSession,
            error,
        } = await supabase
            .from("training_sessions")
            .update({
                status:
                    sessionStatusToDatabaseStatus(
                        status
                    ),
            })
            .eq(
                "id",
                sessionId
            )
            .eq(
                "trainer_id",
                user.id
            )
            .select(
                "id, training_class_id, date, status"
            )
            .single();

        if (error) {
            console.log(
                "Error modificando sesión:",
                error.message
            );

            setError(
                "No se ha podido modificar la sesión."
            );

            return;
        }

        setTrainingSessions(
            (currentSessions) =>
                currentSessions.map(
                    (session) => {
                        if (
                            session.id !==
                            sessionId
                        ) {
                            return session;
                        }

                        return {
                            id:
                                updatedSession.id,

                            trainingClassId:
                                updatedSession.training_class_id,

                            date:
                                updatedSession.date,

                            status:
                                databaseStatusToSessionStatus(
                                    updatedSession.status
                                ),
                        };
                    }
                )
        );
    }

    async function deleteTrainingSession(
        sessionId: number
    ) {
        if (!user) {
            setError(
                "Debes iniciar sesión para eliminar una sesión."
            );
            return;
        }

        setError(null);

        const { error } =
            await supabase
                .from(
                    "training_sessions"
                )
                .delete()
                .eq(
                    "id",
                    sessionId
                )
                .eq(
                    "trainer_id",
                    user.id
                );

        if (error) {
            console.log(
                "Error eliminando sesión:",
                error.message
            );

            setError(
                "No se ha podido eliminar la sesión."
            );

            return;
        }

        setTrainingSessions(
            (currentSessions) =>
                currentSessions.filter(
                    (session) =>
                        session.id !==
                        sessionId
                )
        );
    }

    return (
        <TrainingSessionsContext.Provider
            value={{
                trainingSessions,
                loading,
                error,
                addTrainingSession,
                updateTrainingSessionStatus,
                deleteTrainingSession,
            }}
        >
            {children}
        </TrainingSessionsContext.Provider>
    );
}

export function useTrainingSessions() {
    const context =
        useContext(
            TrainingSessionsContext
        );

    if (!context) {
        throw new Error(
            "useTrainingSessions debe utilizarse dentro de TrainingSessionsProvider"
        );
    }

    return context;
}