import { useLocalSearchParams, useRouter } from "expo-router";
import { useTheme } from "expo-router/react-navigation";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { clients, trainingClasses, trainingSessions } from "../../data/mockData";

export default function ClassDetailScreen() {

    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { colors } = useTheme();

    const classId = Number(id);

    const trainingClass = trainingClasses.find(
        (trainingClass) => trainingClass.id === classId
    );

    if (!trainingClass) {
        return (
            <View
                style={[
                    styles.container,
                    { backgroundColor: colors.background },
                ]}
            >
                <Text style={{ color: colors.text }}>
                    No se ha encontrado la clase.
                </Text>
            </View>
        );
    }

    const classClients = clients.filter((client) =>
        trainingClass.clientIds.includes(client.id)
    );

    const classSessions = trainingSessions.filter(
        (session) => session.trainingClassId === trainingClass.id
    );

    return (
        <ScrollView
            style={{ backgroundColor: colors.background }}
            contentContainerStyle={styles.container}
        >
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
                    { color: colors.text },
                ]}
            >
                {trainingClass.dayOfWeek} · {trainingClass.startTime} -{" "}
                {trainingClass.endTime}
            </Text>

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
                                { color: colors.text },
                            ]}
                        >
                            {client.notes}
                        </Text>
                    )}
                </View>
            ))}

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
                            { color: colors.text },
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

    title: {
        fontSize: 28,
        fontWeight: "bold",
    },

    schedule: { //Horario
        fontSize: 22,
        fontWeight: "bold",
        marginTop: 20,
        marginBottom: 12,
    },

    sectionTitle: { //Titulo de sección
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

    clientName: { //Nombre cliente
        fontSize: 18,
        fontWeight: "600",
    },

    notes: { //Notas
        fontSize: 14, 
        marginTop: 5,
    },

    sessionDate: { //Fecha de la sesión
        fontSize: 18,
        fontWeight: "600",
    },

    sessionStatus: { //Estado de la sesión
        marginTop: 5,
        marginBottom: 15,
    },

    button: { //Botón
        padding: 12,
        borderRadius: 8,
        alignItems: "center",
    },

    buttonText: { //Texto del botón
        color: "#ffffff",
        fontWeight: "600",
    },
});