import { useState } from "react";
import { useRouter } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";

import TrainingClassForm from "../../components/TrainingClassForm";
import { useTrainingClasses } from "../../context/TrainingClassesContext";

export default function ClassesScreen() {
  const router = useRouter();

  const {
    trainingClasses,
    addTrainingClass,
    updateTrainingClass,
    deleteTrainingClass,
  } = useTrainingClasses();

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

  /*
   * Controla si está abierto el formulario
   * para crear una nueva clase.
   */
  const [isAddingClass, setIsAddingClass] =
    useState(false);

  /*
   * Guarda el id de la clase que estamos editando.
   *
   * null significa que no estamos editando ninguna.
   */
  const [editingClassId, setEditingClassId] =
    useState<number | null>(null);

  function formatDay(
    day: string
  ) {
    return (
      day.charAt(0).toUpperCase() +
      day.slice(1)
    );
  }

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
          {
            color: colors.text,
          },
        ]}
      >
        Mis clases
      </Text>

      {/* ================================
          LISTA DE CLASES
      ================================= */}

      {trainingClasses.length === 0 ? (
        <Text
          style={[
            styles.emptyText,
            {
              color: colors.secondaryText,
            },
          ]}
        >
          No hay clases registradas.
        </Text>
      ) : (
        trainingClasses.map((trainingClass) => (
          <View
            key={trainingClass.id}
            style={[
              styles.card,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            {/* INFORMACIÓN DE LA CLASE */}

            <Pressable
              style={({ pressed }) => [
                styles.classHeader,
                {
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
              onPress={() =>
                router.push({
                  pathname: "/clases/[id]",
                  params: {
                    id: trainingClass.id.toString(),
                  },
                })
              }
            >
              <View style={styles.classInfo}>
                <Text
                  style={[
                    styles.className,
                    {
                      color: colors.text,
                    },
                  ]}
                >
                  {trainingClass.name}
                </Text>

                {trainingClass.schedules.length ===
                0 ? (
                  <Text
                    style={[
                      styles.classSchedule,
                      {
                        color:
                          colors.secondaryText,
                      },
                    ]}
                  >
                    Sin horario
                  </Text>
                ) : (
                  trainingClass.schedules.map(
                    (schedule) => (
                      <Text
                        key={schedule.id}
                        style={[
                          styles.classSchedule,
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
                  )
                )}

                <Text
                  style={[
                    styles.clientCount,
                    {
                      color: colors.secondaryText,
                    },
                  ]}
                >
                  {trainingClass.clientIds.length} alumno
                  {trainingClass.clientIds.length === 1
                    ? ""
                    : "s"}
                </Text>
              </View>

              <Text
                style={[
                  styles.arrow,
                  {
                    color: colors.secondaryText,
                  },
                ]}
              >
                ›
              </Text>
            </Pressable>

            {/* BOTONES EDITAR / ELIMINAR */}

            <View style={styles.classActions}>
              <Pressable
                style={({ pressed }) => [
                  styles.editButton,
                  {
                    opacity: pressed ? 0.6 : 1,
                  },
                ]}
                onPress={() => {
                  if (
                    editingClassId === trainingClass.id
                  ) {
                    setEditingClassId(null);
                    return;
                  }

                  /*
                   * Cerramos el formulario de nueva clase
                   * para que solo haya uno abierto.
                   */
                  setIsAddingClass(false);

                  setEditingClassId(
                    trainingClass.id
                  );
                }}
              >
                <Text style={styles.editButtonText}>
                  {editingClassId === trainingClass.id
                    ? "Cerrar"
                    : "Editar"}
                </Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.deleteButton,
                  {
                    opacity: pressed ? 0.6 : 1,
                  },
                ]}
                onPress={() => {
                  deleteTrainingClass(
                    trainingClass.id
                  );

                  if (
                    editingClassId ===
                    trainingClass.id
                  ) {
                    setEditingClassId(null);
                  }
                }}
              >
                <Text style={styles.deleteButtonText}>
                  Eliminar
                </Text>
              </Pressable>
            </View>

            {/* FORMULARIO DE EDICIÓN */}

            {editingClassId ===
              trainingClass.id && (
              <TrainingClassForm
                initialTrainingClass={
                  trainingClass
                }
                onSave={(data) => {
                  updateTrainingClass(
                    trainingClass.id,
                    data
                  );

                  setEditingClassId(null);
                }}
                onCancel={() =>
                  setEditingClassId(null)
                }
              />
            )}
          </View>
        ))
      )}

      {/* ================================
          AÑADIR CLASE
      ================================= */}

      <Pressable
        style={({ pressed }) => [
          styles.addButton,
          {
            backgroundColor: colors.primary,
            opacity: pressed ? 0.8 : 1,
          },
        ]}
        onPress={() => {
          /*
           * Si abrimos el formulario de nueva clase,
           * cerramos cualquier edición.
           */
          if (!isAddingClass) {
            setEditingClassId(null);
          }

          setIsAddingClass(
            (current) => !current
          );
        }}
      >
        <Text style={styles.addButtonText}>
          {isAddingClass
            ? "Cerrar formulario"
            : "+ Nueva clase"}
        </Text>
      </Pressable>

      {/* FORMULARIO NUEVA CLASE */}

      {isAddingClass && (
        <TrainingClassForm
          onSave={(data) => {
            addTrainingClass(data);

            setIsAddingClass(false);
          }}
          onCancel={() =>
            setIsAddingClass(false)
          }
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  emptyText: {
    fontSize: 15,
    marginBottom: 20,
  },

  card: {
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 14,
  },

  classHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  classInfo: {
    flex: 1,
  },

  className: {
    fontSize: 19,
    fontWeight: "700",
  },

  classSchedule: {
    fontSize: 14,
    marginTop: 6,
  },

  clientCount: {
    fontSize: 13,
    marginTop: 5,
  },

  arrow: {
    fontSize: 28,
    marginLeft: 10,
  },

  /*
   * Acciones clase
   */

  classActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 16,
  },

  editButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#2563eb",
    borderRadius: 8,
  },

  editButtonText: {
    color: "#2563eb",
    fontWeight: "600",
  },

  deleteButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#dc2626",
    borderRadius: 8,
  },

  deleteButtonText: {
    color: "#dc2626",
    fontWeight: "600",
  },

  /*
   * Nueva clase
   */

  addButton: {
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 5,
    marginBottom: 10,
  },

  addButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "600",
  },
});