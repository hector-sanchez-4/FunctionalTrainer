import { useLocalSearchParams, useRouter } from "expo-router";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    useColorScheme,
    View,
} from "react-native";

import {
    clients,
    trainingClasses,
    trainingSessions,
} from "../../data/mockData";

export default function ClassDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();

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

    // Obtenemos las sesiones que pertenecen a esta clase.
    const classSessions = trainingSessions.filter(
        (session) =>
            session.trainingClassId === trainingClass.id
    );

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

            <Text
                style={[
                    styles.sectionTitle,
                    { color: colors.text },
                ]}
            >
                Alumnos
            </Text>

            {classClients.map((client) => (
                <View
                    key={client.id}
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
                            styles.clientName,
                            { color: colors.text },
                        ]}
                    >
                        {client.name} {client.surname}
                    </Text>

                    {client.notes && (
                        <Text
                            style={[
                                styles.notes,
                                { color: colors.secondaryText },
                            ]}
                        >
                            {client.notes}
                        </Text>
                    )}
                </View>
            ))}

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
                        {session.date}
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
});