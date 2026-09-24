import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    useColorScheme,
    View,
} from "react-native";

import {
    trainingSessions,
} from "../../data/mockData";

import { useClients } from "../../context/ClientsContext";
import { useTrainingClasses } from "../../context/TrainingClassesContext";

/**
 * Formato de la fecha de las sesiones
 */
function formatSessionDate(date: string) {
    const [year, month, day] = date.split("-");

    return `${day}/${month}/${year}`;
}

export default function ClassDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();

    const { clients } = useClients();
    const { trainingClasses, addClientToClass, removeClientFromClass } = useTrainingClasses();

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
    const classSessions = trainingSessions.filter(
        (session) =>
            session.trainingClassId === trainingClass.id
    );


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

            <Text
                style={[
                    styles.schedule,
                    { color: colors.secondaryText },
                ]}
            >
                {trainingClass.dayOfWeek} ·{" "}
                {trainingClass.startTime} -{" "}
                {trainingClass.endTime}
            </Text>

            {/* ALUMNOS */}

            {/* ================================
    ALUMNOS
================================= */}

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
                Próximas sesiones
            </Text>

            {classSessions.map((session) => (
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
                        Estado: {session.status}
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

    schedule: {
        fontSize: 16,
        marginTop: 5,
        marginBottom: 25,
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
});