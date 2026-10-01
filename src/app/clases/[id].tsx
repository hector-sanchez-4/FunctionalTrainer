import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    useColorScheme,
    View,
} from "react-native";

import { useClients } from "../../context/ClientsContext";
import { useSessionExercises } from "../../context/SessionExercisesContext";
import { useTrainingClasses } from "../../context/TrainingClassesContext";
import { useTrainingSessions } from "../../context/TrainingSessionsContext";
import type { DayOfWeek } from "../../types/TrainingClass";

/**
 * Formato de la fecha de las sesiones
 */
function formatSessionDate(date: string) {
    const [year, month, day] =
        date.split("-");

    const dateObject =
        new Date(
            Number(year),
            Number(month) - 1,
            Number(day)
        );

    const days = [
        "Domingo",
        "Lunes",
        "Martes",
        "Miércoles",
        "Jueves",
        "Viernes",
        "Sábado",
    ];

    const dayOfWeek =
        days[dateObject.getDay()];

    return `${dayOfWeek} · ${day}/${month}/${year}`;
}

/**
 * Formato del día de la semana
 */
function formatDay(day: string) {
    return (
        day.charAt(0).toUpperCase() +
        day.slice(1)
    );
}

export default function ClassDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();

    const { clients } = useClients();
    const { trainingClasses, addClientToClass, removeClientFromClass } = useTrainingClasses();

    const {
        trainingSessions,
        addTrainingSession,
        deleteTrainingSession,
        error: sessionsError,
    } = useTrainingSessions();

    const {
        sessionExercises,
    } = useSessionExercises();

    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";

    const colors = {
        background: isDark ? "#121212" : "#f7f7f7",
        card: isDark ? "#1e1e1e" : "#ffffff",
        text: isDark ? "#ffffff" : "#111111",
        secondaryText: isDark ? "#bbbbbb" : "#555555",
        border: isDark ? "#333333" : "#dddddd",
        primary: "#2563eb",
    };

    // El id de la ruta llega como texto.
    // Lo convertimos a number.
    const classId = Number(id);

    // Buscamos la clase cuyo id coincida.
    const trainingClass = trainingClasses.find(
        (trainingClass) => trainingClass.id === classId
    );

    //Estado se esta añadiendo cliente
    const [isAddingClients, setIsAddingClients] = useState(false);

    //Clientes seleccionados
    const [selectedClientIds, setSelectedClientIds] = useState<number[]>([]);

    const [isAddingSession, setIsAddingSession] =
        useState(false);

    const [newSessionDate, setNewSessionDate] =
        useState("");

    const [
        isGeneratingSessions,
        setIsGeneratingSessions,
    ] = useState(false);

    const [
        generationMessage,
        setGenerationMessage,
    ] = useState("");

    const [
        activeSessionTab,
        setActiveSessionTab,
    ] = useState<
        "upcoming" | "history"
    >("upcoming");

    // Por si se intenta abrir una clase que no existe.
    if (!trainingClass) {
        return (
            <View
                style={[
                    styles.errorContainer,
                    { backgroundColor: colors.background },
                ]}
            >
                <Text style={{ color: colors.text }}>
                    No se ha encontrado la clase.
                </Text>
            </View>
        );
    }

    const currentTrainingClass = trainingClass;

    // Obtenemos los alumnos que pertenecen a esta clase.
    const classClients = clients.filter((client) =>
        trainingClass.clientIds.includes(client.id)
    );

    //Clientes disponibles
    const availableClients = clients.filter(
        (client) =>
            !trainingClass.clientIds.includes(
                client.id
            )
    );

    // Obtenemos las sesiones que pertenecen a esta clase.
    const classSessions =
        trainingSessions
            .filter(
                (session) =>
                    session.trainingClassId ===
                    trainingClass.id
            )
            .sort(
                (a, b) =>
                    a.date.localeCompare(
                        b.date
                    )
            );

    const today =
        formatDatabaseDate(
            new Date()
        );

    const upcomingSessions =
        classSessions.filter(
            (session) =>
                session.date.slice(
                    0,
                    10
                ) >= today
        );

    const historicalSessions =
        classSessions
            .filter(
                (session) =>
                    session.date.slice(
                        0,
                        10
                    ) < today &&
                    sessionExercises.some(
                        (sessionExercise) =>
                            sessionExercise.sessionId ===
                            session.id
                    )
            )
            .sort(
                (sessionA, sessionB) =>
                    sessionB.date.localeCompare(
                        sessionA.date
                    )
            );

    const displayedSessions =
        activeSessionTab ===
            "upcoming"
            ? upcomingSessions
            : historicalSessions;

    /**
 * Número correspondiente a cada día de la semana
 * utilizado por Date.getDay().
 */
    const dayNumbers: Record<
        DayOfWeek,
        number
    > = {
        domingo: 0,
        lunes: 1,
        martes: 2,
        miércoles: 3,
        jueves: 4,
        viernes: 5,
        sábado: 6,
    };

    /**
     * Convierte una fecha al formato YYYY-MM-DD
     * utilizado por Supabase.
     */
    function formatDatabaseDate(
        date: Date
    ) {
        const year =
            date.getFullYear();

        const month =
            String(
                date.getMonth() + 1
            ).padStart(2, "0");

        const day =
            String(
                date.getDate()
            ).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    /**
     * Genera las cuatro próximas sesiones
     * de la clase de forma incremental
     */
    async function generateUpcomingSessions() {
        if (isGeneratingSessions) {
            return;
        }

        const currentTrainingClass =
            trainingClass;

        if (
            !currentTrainingClass ||
            currentTrainingClass.schedules.length === 0
        ) {
            setGenerationMessage(
                "La clase no tiene horarios configurados."
            );

            return;
        }

        setIsGeneratingSessions(true);
        setGenerationMessage("");

        try {
            const existingDates =
                new Set(
                    classSessions.map(
                        (session) =>
                            session.date.slice(0, 10)
                    )
                );

            const scheduledDayNumbers =
                new Set(
                    currentTrainingClass.schedules.map(
                        (schedule) =>
                            dayNumbers[
                            schedule.dayOfWeek
                            ]
                    )
                );

            const datesToCreate: string[] =
                [];

            const currentDate =
                new Date();

            currentDate.setHours(
                0,
                0,
                0,
                0
            );

            // Empezamos a buscar desde mañana
            currentDate.setDate(
                currentDate.getDate() + 1
            );

            while (
                datesToCreate.length < 4
            ) {
                const dayNumber =
                    currentDate.getDay();

                if (
                    scheduledDayNumbers.has(
                        dayNumber
                    )
                ) {
                    const date =
                        formatDatabaseDate(
                            currentDate
                        );

                    if (
                        !existingDates.has(
                            date
                        )
                    ) {
                        datesToCreate.push(
                            date
                        );

                        existingDates.add(
                            date
                        );
                    }
                }

                currentDate.setDate(
                    currentDate.getDate() + 1
                );
            }

            for (
                const date of datesToCreate
            ) {
                await addTrainingSession(
                    currentTrainingClass.id,
                    date
                );
            }

            setGenerationMessage(
                `Se han generado ${datesToCreate.length} próximas sesiones.`
            );
        } catch (error) {
            console.error(
                "Error al generar próximas sesiones:",
                error
            );

            setGenerationMessage(
                "No se han podido generar las próximas sesiones."
            );
        } finally {
            setIsGeneratingSessions(
                false
            );
        }
    }


    //Funcion seleccionar clientes
    function toggleClientSelection(
        clientId: number
    ) {
        setSelectedClientIds(
            (currentSelected) => {
                if (
                    currentSelected.includes(
                        clientId
                    )
                ) {
                    return currentSelected.filter(
                        (id) => id !== clientId
                    );
                }

                return [
                    ...currentSelected,
                    clientId,
                ];
            }
        );
    }

    //Función añadir clientes seleccionados
    function addSelectedClients() {
        selectedClientIds.forEach(
            (clientId) => {
                addClientToClass(
                    classId,
                    clientId
                );
            }
        );

        setSelectedClientIds([]);
        setIsAddingClients(false);
    }

    //Crear sesion
    async function createSession() {
        const date = newSessionDate.trim();

        const match = date.match(
            /^(\d{2})\/(\d{2})\/(\d{4})$/
        );

        if (!match) {
            return;
        }

        const [, day, month, year] = match;

        const dayNumber = Number(day);
        const monthNumber = Number(month);
        const yearNumber = Number(year);

        const dateObject = new Date(
            yearNumber,
            monthNumber - 1,
            dayNumber
        );

        const isValidDate =
            dateObject.getFullYear() === yearNumber &&
            dateObject.getMonth() === monthNumber - 1 &&
            dateObject.getDate() === dayNumber;

        if (!isValidDate) {
            return;
        }

        const databaseDate =
            `${year}-${month}-${day}`;

        const created =
            await addTrainingSession(
                classId,
                databaseDate
            );

        if (created) {
            setNewSessionDate("");
            setIsAddingSession(false);
        }
    }

    /**
     * Devuelve el estado de planificación de una sesión
     * según tenga o no ejercicios añadidos.
     */
    /**
 * Devuelve el estado de planificación de una sesión
 * según tenga o no ejercicios añadidos y muestra número de ejercicios
 */
    function getPlanningStatus(
        sessionId: number
    ) {
        const exerciseCount =
            sessionExercises.filter(
                (sessionExercise) =>
                    sessionExercise.sessionId ===
                    sessionId
            ).length;

        if (exerciseCount === 0) {
            return "Sin planificar";
        }

        return `Planificada · ${exerciseCount} ${exerciseCount === 1
            ? "ejercicio"
            : "ejercicios"
            }`;
    }


    return (
        <ScrollView
            style={{
                backgroundColor: colors.background,
            }}
            contentContainerStyle={styles.container}
        >
            {/* INFORMACIÓN DE LA CLASE */}

            <Text
                style={[
                    styles.title,
                    { color: colors.text },
                ]}
            >
                {trainingClass.name}
            </Text>

            {trainingClass.schedules.length === 0 ? (
                <Text
                    style={[
                        styles.schedule,
                        {
                            color:
                                colors.secondaryText,
                        },
                    ]}
                >
                    Sin horario
                </Text>
            ) : (
                <View
                    style={
                        styles.schedulesContainer
                    }
                >
                    {trainingClass.schedules.map(
                        (schedule) => (
                            <Text
                                key={schedule.id}
                                style={[
                                    styles.schedule,
                                    {
                                        color:
                                            colors.secondaryText,
                                    },
                                ]}
                            >
                                {formatDay(
                                    schedule.dayOfWeek
                                )}
                                {" · "}
                                {schedule.startTime}
                                {" - "}
                                {schedule.endTime}
                            </Text>
                        )
                    )}
                </View>
            )}

            {/* ALUMNOS */}
            <Text
                style={[
                    styles.sectionTitle,
                    {
                        color: colors.text,
                    },
                ]}
            >
                Alumnos inscritos
            </Text>

            {classClients.length === 0 ? (
                <View
                    style={[
                        styles.emptyCard,
                        {
                            backgroundColor: colors.card,
                            borderColor: colors.border,
                        },
                    ]}
                >
                    <Text
                        style={[
                            styles.emptyText,
                            {
                                color: colors.secondaryText,
                            },
                        ]}
                    >
                        No hay alumnos inscritos en esta clase.
                    </Text>
                </View>
            ) : (
                classClients.map((client) => (
                    <View
                        key={client.id}
                        style={[
                            styles.clientCard,
                            {
                                backgroundColor: colors.card,
                                borderColor: colors.border,
                            },
                        ]}
                    >
                        <View style={styles.clientInfo}>
                            <Text
                                style={[
                                    styles.clientName,
                                    {
                                        color: colors.text,
                                    },
                                ]}
                            >
                                {client.name} {client.surname}
                            </Text>

                            {client.notes && (
                                <Text
                                    numberOfLines={1}
                                    style={[
                                        styles.clientNotes,
                                        {
                                            color: colors.secondaryText,
                                        },
                                    ]}
                                >
                                    {client.notes}
                                </Text>
                            )}
                        </View>

                        <Pressable
                            style={({ pressed }) => [
                                styles.removeClientButton,
                                {
                                    opacity: pressed
                                        ? 0.6
                                        : 1,
                                },
                            ]}
                            onPress={() =>
                                removeClientFromClass(
                                    trainingClass.id,
                                    client.id
                                )
                            }
                        >
                            <Text
                                style={
                                    styles.removeClientButtonText
                                }
                            >
                                Quitar
                            </Text>
                        </Pressable>
                    </View>
                ))
            )}

            {/* BOTÓN AÑADIR ALUMNOS */}

            <Pressable
                style={({ pressed }) => [
                    styles.addClientsButton,
                    {
                        backgroundColor: colors.primary,
                        opacity: pressed ? 0.8 : 1,
                    },
                ]}
                onPress={() => {
                    if (isAddingClients) {
                        setSelectedClientIds([]);
                    }

                    setIsAddingClients(
                        (current) => !current
                    );
                }}
            >
                <Text
                    style={styles.addClientsButtonText}
                >
                    {isAddingClients
                        ? "Cerrar"
                        : "+ Añadir alumnos"}
                </Text>
            </Pressable>

            {/* SELECTOR DE ALUMNOS */}

            {isAddingClients && (
                <View
                    style={[
                        styles.clientSelector,
                        {
                            backgroundColor: colors.card,
                            borderColor: colors.border,
                        },
                    ]}
                >
                    <Text
                        style={[
                            styles.selectorTitle,
                            {
                                color: colors.text,
                            },
                        ]}
                    >
                        Añadir alumnos
                    </Text>

                    {availableClients.length === 0 ? (
                        <Text
                            style={[
                                styles.emptyText,
                                {
                                    color: colors.secondaryText,
                                },
                            ]}
                        >
                            Todos los alumnos ya están inscritos en esta clase.
                        </Text>
                    ) : (
                        availableClients.map((client) => {
                            const selected =
                                selectedClientIds.includes(
                                    client.id
                                );

                            return (
                                <Pressable
                                    key={client.id}
                                    style={[
                                        styles.selectClientRow,
                                        {
                                            borderColor: selected
                                                ? colors.primary
                                                : colors.border,

                                            backgroundColor: selected
                                                ? isDark
                                                    ? "#1e3a5f"
                                                    : "#eff6ff"
                                                : "transparent",
                                        },
                                    ]}
                                    onPress={() =>
                                        toggleClientSelection(
                                            client.id
                                        )
                                    }
                                >
                                    <View
                                        style={[
                                            styles.checkbox,
                                            {
                                                borderColor: selected
                                                    ? colors.primary
                                                    : colors.border,

                                                backgroundColor: selected
                                                    ? colors.primary
                                                    : "transparent",
                                            },
                                        ]}
                                    >
                                        {selected && (
                                            <Text
                                                style={styles.checkmark}
                                            >
                                                ✓
                                            </Text>
                                        )}
                                    </View>

                                    <Text
                                        style={[
                                            styles.selectClientName,
                                            {
                                                color: colors.text,
                                            },
                                        ]}
                                    >
                                        {client.name} {client.surname}
                                    </Text>
                                </Pressable>
                            );
                        })
                    )}

                    {availableClients.length > 0 && (
                        <View
                            style={styles.selectorActions}
                        >
                            <Pressable
                                style={[
                                    styles.confirmButton,
                                    {
                                        opacity:
                                            selectedClientIds.length === 0
                                                ? 0.5
                                                : 1,
                                    },
                                ]}
                                disabled={
                                    selectedClientIds.length === 0
                                }
                                onPress={addSelectedClients}
                            >
                                <Text
                                    style={
                                        styles.confirmButtonText
                                    }
                                >
                                    Añadir seleccionados
                                </Text>
                            </Pressable>

                            <Pressable
                                style={styles.cancelButton}
                                onPress={() => {
                                    setSelectedClientIds([]);
                                    setIsAddingClients(false);
                                }}
                            >
                                <Text
                                    style={
                                        styles.cancelButtonText
                                    }
                                >
                                    Cancelar
                                </Text>
                            </Pressable>
                        </View>
                    )}
                </View>
            )}

            {/* SESIONES */}
            <Text
                style={[
                    styles.sectionTitle,
                    { color: colors.text },
                ]}
            >
                Sesiones
            </Text>

            <View
                style={
                    styles.sessionTabs
                }
            >
                <Pressable
                    style={[
                        styles.sessionTab,
                        {
                            borderColor:
                                colors.border,

                            backgroundColor:
                                activeSessionTab ===
                                    "upcoming"
                                    ? colors.primary
                                    : colors.background,
                        },
                    ]}
                    onPress={() =>
                        setActiveSessionTab(
                            "upcoming"
                        )
                    }
                >
                    <Text
                        style={{
                            color:
                                activeSessionTab ===
                                    "upcoming"
                                    ? "#ffffff"
                                    : colors.text,

                            fontWeight: "600",
                        }}
                    >
                        Próximas
                    </Text>
                </Pressable>

                <Pressable
                    style={[
                        styles.sessionTab,
                        {
                            borderColor:
                                colors.border,

                            backgroundColor:
                                activeSessionTab ===
                                    "history"
                                    ? colors.primary
                                    : colors.background,
                        },
                    ]}
                    onPress={() =>
                        setActiveSessionTab(
                            "history"
                        )
                    }
                >
                    <Text
                        style={{
                            color:
                                activeSessionTab ===
                                    "history"
                                    ? "#ffffff"
                                    : colors.text,

                            fontWeight: "600",
                        }}
                    >
                        Historial
                    </Text>
                </Pressable>
            </View>


            {activeSessionTab === "upcoming" && (
                <>
                    <Pressable
                        style={({ pressed }) => [
                            styles.generateSessionsButton,
                            {
                                backgroundColor:
                                    colors.primary,

                                opacity:
                                    isGeneratingSessions
                                        ? 0.5
                                        : pressed
                                            ? 0.8
                                            : 1,
                            },
                        ]}
                        disabled={
                            isGeneratingSessions
                        }
                        onPress={
                            generateUpcomingSessions
                        }
                    >
                        <Text
                            style={
                                styles.generateSessionsButtonText
                            }
                        >
                            {isGeneratingSessions
                                ? "Generando..."
                                : "Generar próximas sesiones"}
                        </Text>
                    </Pressable>
                    {generationMessage !== "" && (
                        <Text
                            style={[
                                styles.generationMessage,
                                {
                                    color:
                                        colors.secondaryText,
                                },
                            ]}
                        >
                            {generationMessage}
                        </Text>
                    )}

                    <Pressable
                        style={({ pressed }) => [
                            styles.addSessionButton,
                            {
                                backgroundColor:
                                    colors.primary,

                                opacity:
                                    pressed ? 0.8 : 1,
                            },
                        ]}
                        onPress={() => {
                            if (isAddingSession) {
                                setNewSessionDate("");
                            }

                            setIsAddingSession(
                                (current) => !current
                            );
                        }}
                    >
                        <Text
                            style={
                                styles.addSessionButtonText
                            }
                        >
                            {isAddingSession
                                ? "Cerrar"
                                : "+ Crear sesión"}
                        </Text>
                    </Pressable>

                    {isAddingSession && (
                        <View
                            style={[
                                styles.sessionForm,
                                {
                                    backgroundColor:
                                        colors.card,

                                    borderColor:
                                        colors.border,
                                },
                            ]}
                        >
                            <Text
                                style={[
                                    styles.sessionFormLabel,
                                    {
                                        color: colors.text,
                                    },
                                ]}
                            >
                                Fecha de la sesión
                            </Text>

                            <TextInput
                                style={[
                                    styles.sessionDateInput,
                                    {
                                        color:
                                            colors.text,

                                        borderColor:
                                            colors.border,

                                        backgroundColor:
                                            isDark
                                                ? "#292929"
                                                : "#ffffff",
                                    },
                                ]}
                                value={newSessionDate}
                                onChangeText={
                                    setNewSessionDate
                                }
                                placeholder="DD/MM/AAAA"
                                placeholderTextColor={
                                    colors.secondaryText
                                }
                            />

                            <Pressable
                                style={({ pressed }) => [
                                    styles.confirmSessionButton,
                                    {
                                        opacity:
                                            pressed ? 0.8 : 1,
                                    },
                                ]}
                                onPress={createSession}
                            >
                                <Text
                                    style={
                                        styles.confirmSessionButtonText
                                    }
                                >
                                    Crear sesión
                                </Text>
                            </Pressable>
                        </View>
                    )}
                </>
            )}

            {sessionsError && (
                <View
                    style={
                        styles.sessionError
                    }
                >
                    <Text
                        style={
                            styles.sessionErrorText
                        }
                    >
                        ⚠ {sessionsError}
                    </Text>
                </View>
            )}

            {displayedSessions.length === 0 && (
                <Text
                    style={{
                        color: colors.secondaryText,
                        marginBottom: 12,
                    }}
                >
                    {activeSessionTab === "upcoming"
                        ? "No hay próximas sesiones."
                        : "No hay sesiones anteriores"}
                </Text>
            )}

            {displayedSessions.map((session) => (
                <View
                    key={session.id}
                    style={[
                        styles.card,
                        {
                            backgroundColor: colors.card,
                            borderColor: colors.border,
                        },
                    ]}
                >
                    <Text
                        style={[
                            styles.sessionDate,
                            { color: colors.text },
                        ]}
                    >
                        {formatSessionDate(session.date)}
                    </Text>

                    <Text
                        style={[
                            styles.sessionStatus,
                            { color: colors.secondaryText },
                        ]}
                    >
                        Estado: {getPlanningStatus(session.id)}
                    </Text>

                    <Pressable
                        style={({ pressed }) => [
                            styles.button,
                            {
                                backgroundColor: colors.primary,
                                opacity: pressed ? 0.8 : 1,
                            },
                        ]}
                        onPress={() =>
                            router.push({
                                pathname: "/sesiones/[id]/planificar",
                                params: {
                                    id: session.id.toString(),
                                },
                            })
                        }
                    >
                        <Text style={styles.buttonText}>
                            Planificar entrenamiento
                        </Text>
                    </Pressable>
                    <Pressable
                        style={({ pressed }) => [
                            styles.deleteSessionButton,
                            {
                                opacity:
                                    pressed ? 0.6 : 1,
                            },
                        ]}
                        onPress={() =>
                            deleteTrainingSession(
                                session.id
                            )
                        }
                    >
                        <Text
                            style={
                                styles.deleteSessionButtonText
                            }
                        >
                            Eliminar sesión
                        </Text>
                    </Pressable>
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },

    errorContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },

    title: {
        fontSize: 28,
        fontWeight: "bold",
    },

    schedulesContainer: {
        marginTop: 5,
        marginBottom: 25,
    },

    schedule: {
        fontSize: 16,
        marginTop: 5,
    },

    sectionTitle: {
        fontSize: 22,
        fontWeight: "bold",
        marginTop: 20,
        marginBottom: 12,
    },

    card: {
        padding: 16,
        borderWidth: 1,
        borderRadius: 12,
        marginBottom: 12,
    },

    clientName: {
        fontSize: 18,
        fontWeight: "600",
    },

    notes: {
        fontSize: 14,
        marginTop: 5,
    },

    sessionDate: {
        fontSize: 18,
        fontWeight: "600",
    },

    sessionStatus: {
        fontSize: 14,
        marginTop: 5,
        marginBottom: 15,
    },

    button: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 8,
        alignItems: "center",
    },

    buttonText: {
        color: "#ffffff",
        fontSize: 15,
        fontWeight: "600",
    },

    emptyCard: {
        padding: 16,
        borderWidth: 1,
        borderRadius: 12,
        marginBottom: 12,
    },

    emptyText: {
        fontSize: 14,
    },

    clientCard: {
        borderWidth: 1,
        borderRadius: 12,
        padding: 14,
        marginBottom: 10,

        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    clientInfo: {
        flex: 1,
    },

    clientNotes: {
        fontSize: 13,
        marginTop: 4,
        marginRight: 10,
    },

    removeClientButton: {
        borderWidth: 1,
        borderColor: "#dc2626",
        borderRadius: 8,
        paddingVertical: 7,
        paddingHorizontal: 12,
    },

    removeClientButtonText: {
        color: "#dc2626",
        fontWeight: "600",
    },

    addClientsButton: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 5,
        marginBottom: 10,
    },

    addClientsButtonText: {
        color: "#ffffff",
        fontWeight: "600",
    },

    clientSelector: {
        borderWidth: 1,
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
    },

    selectorTitle: {
        fontSize: 18,
        fontWeight: "700",
        marginBottom: 12,
    },

    selectClientRow: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderRadius: 9,
        padding: 12,
        marginBottom: 8,
    },

    checkbox: {
        width: 22,
        height: 22,
        borderWidth: 1,
        borderRadius: 5,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 10,
    },

    checkmark: {
        color: "#ffffff",
        fontWeight: "bold",
    },

    selectClientName: {
        fontSize: 15,
        fontWeight: "500",
    },

    selectorActions: {
        marginTop: 10,
        gap: 8,
    },

    confirmButton: {
        backgroundColor: "#2563eb",
        paddingVertical: 11,
        borderRadius: 8,
        alignItems: "center",
    },

    confirmButtonText: {
        color: "#ffffff",
        fontWeight: "600",
    },

    cancelButton: {
        paddingVertical: 10,
        alignItems: "center",
    },

    cancelButtonText: {
        color: "#dc2626",
        fontWeight: "600",
    },

    addSessionButton: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 10,
        alignItems: "center",
        marginBottom: 12,
    },

    addSessionButtonText: {
        color: "#ffffff",
        fontWeight: "600",
    },

    sessionForm: {
        borderWidth: 1,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
    },

    sessionFormLabel: {
        fontSize: 14,
        fontWeight: "600",
        marginBottom: 8,
    },

    sessionDateInput: {
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 15,
        marginBottom: 12,
    },

    confirmSessionButton: {
        backgroundColor: "#2563eb",
        paddingVertical: 11,
        borderRadius: 8,
        alignItems: "center",
    },

    confirmSessionButtonText: {
        color: "#ffffff",
        fontWeight: "600",
    },

    sessionError: {
        backgroundColor: "#fee2e2",
        borderWidth: 1,
        borderColor: "#dc2626",
        borderRadius: 8,
        padding: 10,
        marginBottom: 12,
    },

    sessionErrorText: {
        color: "#991b1b",
        fontSize: 14,
    },

    generateSessionsButton: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 10,
        alignItems: "center",
        marginBottom: 8,
    },

    generateSessionsButtonText: {
        color: "#ffffff",
        fontWeight: "600",
    },

    generationMessage: {
        fontSize: 14,
        marginBottom: 12,
    },

    deleteSessionButton: {
        marginTop: 10,
        paddingVertical: 11,
        paddingHorizontal: 16,
        borderWidth: 1,
        borderColor: "#dc2626",
        borderRadius: 8,
        alignItems: "center",
    },

    deleteSessionButtonText: {
        color: "#dc2626",
        fontSize: 15,
        fontWeight: "600",
    },

    sessionTabs: {
        flexDirection: "row",
        gap: 8,
        marginTop: 10,
        marginBottom: 14,
    },

    sessionTab: {
        flex: 1,
        borderWidth: 1,
        borderRadius: 8,
        paddingVertical: 10,
        alignItems: "center",
    },
});