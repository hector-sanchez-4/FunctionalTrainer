import { useLocalSearchParams } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";

import {
  exercises,
  sessionExercises,
  trainingClasses,
  trainingSessions,
} from "../../../data/mockData";

export default function PlanSessionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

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

  // El id de la URL llega como texto.
  const sessionId = Number(id);

  // Buscamos la sesión seleccionada.
  const session = trainingSessions.find(
    (trainingSession) => trainingSession.id === sessionId
  );

  // Si no existe la sesión mostramos un mensaje.
  if (!session) {
    return (
      <View
        style={[
          styles.errorContainer,
          { backgroundColor: colors.background },
        ]}
      >
        <Text style={{ color: colors.text }}>
          No se ha encontrado la sesión.
        </Text>
      </View>
    );
  }

  // Buscamos la clase a la que pertenece la sesión.
  const trainingClass = trainingClasses.find(
    (trainingClass) =>
      trainingClass.id === session.trainingClassId
  );

  // Buscamos los ejercicios planificados para esta sesión.
  const plannedExercises = sessionExercises
    .filter(
      (sessionExercise) =>
        sessionExercise.sessionId === session.id
    )
    .sort((a, b) => a.order - b.order);

  return (
    <ScrollView
      style={{
        backgroundColor: colors.background,
      }}
      contentContainerStyle={styles.container}
    >
      <Text
        style={[
          styles.title,
          { color: colors.text },
        ]}
      >
        Planificación
      </Text>

      {trainingClass && (
        <>
          <Text
            style={[
              styles.className,
              { color: colors.text },
            ]}
          >
            {trainingClass.name}
          </Text>

          <Text
            style={[
              styles.sessionInfo,
              { color: colors.secondaryText },
            ]}
          >
            {session.date} · {trainingClass.startTime} -{" "}
            {trainingClass.endTime}
          </Text>
        </>
      )}

      <Text
        style={[
          styles.sectionTitle,
          { color: colors.text },
        ]}
      >
        Ejercicios
      </Text>

      {plannedExercises.length === 0 ? (
        <Text
          style={[
            styles.emptyText,
            { color: colors.secondaryText },
          ]}
        >
          Todavía no hay ejercicios planificados.
        </Text>
      ) : (
        plannedExercises.map((sessionExercise) => {
          const exercise = exercises.find(
            (exercise) =>
              exercise.id === sessionExercise.exerciseId
          );

          if (!exercise) {
            return null;
          }

          return (
            <View
              key={sessionExercise.id}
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
                  styles.exerciseName,
                  { color: colors.text },
                ]}
              >
                {sessionExercise.order}. {exercise.name}
              </Text>

              {sessionExercise.sets !== undefined &&
                sessionExercise.reps !== undefined && (
                  <Text
                    style={[
                      styles.exerciseInfo,
                      { color: colors.secondaryText },
                    ]}
                  >
                    {sessionExercise.sets} series ×{" "}
                    {sessionExercise.reps} repeticiones
                  </Text>
                )}

              {sessionExercise.notes && (
                <Text
                  style={[
                    styles.notes,
                    { color: colors.secondaryText },
                  ]}
                >
                  {sessionExercise.notes}
                </Text>
              )}
            </View>
          );
        })
      )}

      <Pressable
        style={({ pressed }) => [
          styles.addButton,
          {
            backgroundColor: colors.primary,
            opacity: pressed ? 0.8 : 1,
          },
        ]}
        onPress={() => {
          console.log("Añadir ejercicio");
        }}
      >
        <Text style={styles.addButtonText}>
          + Añadir ejercicio
        </Text>
      </Pressable>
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
    marginBottom: 20,
  },

  className: {
    fontSize: 20,
    fontWeight: "600",
  },

  sessionInfo: {
    fontSize: 15,
    marginTop: 5,
    marginBottom: 25,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
  },

  card: {
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 12,
  },

  exerciseName: {
    fontSize: 18,
    fontWeight: "600",
  },

  exerciseInfo: {
    fontSize: 15,
    marginTop: 6,
  },

  notes: {
    fontSize: 14,
    marginTop: 8,
  },

  emptyText: {
    fontSize: 15,
    marginBottom: 20,
  },

  addButton: {
    marginTop: 10,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  addButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
});