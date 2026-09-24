import { useLocalSearchParams } from "expo-router";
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
import ExerciseSelector from "../../../components/ExerciseSelector";
import { SessionExercise } from "../../../types/SessionExercise";

import { ExerciseOverride } from "../../../types/ExerciseOverride";
import { getExerciseConflicts } from "../../../utils/injuryChecker";

import {
  clients,
  exerciseOverrides,
  sessionExercises,
  trainingClasses,
  trainingSessions,
} from "../../../data/mockData";

import {useInjuries} from "../../../context/InjuriesContext";

import { exercises } from "../../../data/exerciseCatalog";

export default function PlanSessionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { injuries } = useInjuries();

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

  /* Adaptaciones actuales*/
  const [localOverrides, setLocalOverrides] =
    useState<ExerciseOverride[]>(() => [...exerciseOverrides]);

  /*
   * Guarda para qué alumno y qué ejercicio estamos
   * seleccionando una alternativa.
   *
   * Si no hay selector abierto: null
   */
  const [selectingAlternative, setSelectingAlternative] = useState<{
    sessionExerciseId: number;
    clientId: number;
  } | null>(null);

  // El id de la sesion llega como texto
  const sessionId = Number(id);

  //Copia local modificable de ejercicios de la sesion
  const [localSessionExercises, setLocalSessionExercises] =
    useState<SessionExercise[]>(() =>
      sessionExercises.filter(
        (sessionExercise) =>
          sessionExercise.sessionId === sessionId
      )
    );

  //Estado editando
  const [editingExerciseId, setEditingExerciseId] = useState<number | null>(null);

  //Estado editando series
  const [editSets, setEditSets] = useState("");

  //Estado editando repeticiones
  const [editReps, setEditReps] = useState("");

  //Estado editando notas
  const [editNotes, setEditNotes] = useState("");


  //Estado añadiendo ejercicio
  const [isAddingExercise, setIsAddingExercise] =
    useState(false);

  // Buscamos la sesión seleccionada
  const session = trainingSessions.find(
    (trainingSession) => trainingSession.id === sessionId
  );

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

  // Alumnos pertenecientes a esta clase.
  const classClients = trainingClass
    ? clients.filter((client) =>
      trainingClass.clientIds.includes(client.id)
    )
    : [];

  // Ejercicios planificados para esta sesión (orden alfabetico)
  const plannedExercises = [...localSessionExercises].sort(
    (a, b) => a.order - b.order
  );

  /*
   * Guarda una alternativa para el alumno seleccionado.
   * Si ya existe una adaptación: modificarla
   * Si no existe:crear nueva
   */
  function saveAlternative(replacementExerciseId: number) {
    if (!selectingAlternative) {
      return;
    }

    setLocalOverrides((currentOverrides) => {
      const existingOverride = currentOverrides.find(
        (override) =>
          override.sessionExerciseId ===
          selectingAlternative.sessionExerciseId &&
          override.clientId === selectingAlternative.clientId
      );

      // Ya existe: modificamos el ejercicio alternativo.
      if (existingOverride) {
        return currentOverrides.map((override) =>
          override.id === existingOverride.id
            ? {
              ...override,
              replacementExerciseId,
            }
            : override
        );
      }

      // No existe: calculamos un nuevo id.
      const newId =
        currentOverrides.length === 0
          ? 1
          : Math.max(
            ...currentOverrides.map((override) => override.id)
          ) + 1;

      const newOverride: ExerciseOverride = {
        id: newId,

        sessionExerciseId:
          selectingAlternative.sessionExerciseId,

        clientId:
          selectingAlternative.clientId,

        replacementExerciseId,
      };

      return [...currentOverrides, newOverride];
    });

    // Cerramos el selector después de guardar.
    setSelectingAlternative(null);
  }

  /**
   * Funcion añadir ejercicio
   */
  function addExercise(exerciseId: number) {
    setLocalSessionExercises((currentExercises) => {

      //Provisinal, crear id
      const newId = Math.max(0, ...sessionExercises.map((sessionExercise) => sessionExercise.id),
        ...currentExercises.map((sessionExercise) => sessionExercise.id)
      ) + 1;

      //Ejercicio nuevo al final
      const newOrder = currentExercises.length === 0 ? 1 : Math.max(
        ...currentExercises.map(
          (sessionExercise) =>
            sessionExercise.order
        )
      ) + 1;

      //Nuevo ejercicio
      const newSessionExercise: SessionExercise = {
        id: newId,

        sessionId,

        exerciseId,

        order: newOrder,
      };

      return [
        ...currentExercises,
        newSessionExercise,
      ];
    });

    //Se cierra el selector, estado añadiendo = falso
    setIsAddingExercise(false);
  }

  /**
   * FUnción eliminar ejercicio de una sesión
   */
  function removeExercise(sessionExerciseId: number) {
    setLocalSessionExercises((currentExercises) => {
      const filteredExercises = currentExercises.filter(
        (sessionExercise) =>
          sessionExercise.id !== sessionExerciseId
      );

      return filteredExercises
        .sort((a, b) => a.order - b.order)
        .map((sessionExercise, index) => ({
          ...sessionExercise,
          order: index + 1,
        }));
    });

    //Elimina también las adaptaciones asociadas al ejercicio
    setLocalOverrides((currentOverrides) =>
      currentOverrides.filter(
        (override) =>
          override.sessionExerciseId !== sessionExerciseId
      )
    );
  }

  /**
   * Función editar ejercicio
   */
  function startEditingExercise(
    sessionExercise: SessionExercise
  ) {
    setEditingExerciseId(sessionExercise.id);

    setEditSets(
      sessionExercise.sets !== undefined
        ? sessionExercise.sets.toString()
        : ""
    );

    setEditReps(
      sessionExercise.reps !== undefined
        ? sessionExercise.reps.toString()
        : ""
    );

    setEditNotes(sessionExercise.notes ?? "");
  }

  /**
   * Función guardar cambios
   */
  function saveExerciseChanges() {
    if (editingExerciseId === null) {
      return;
    }

    setLocalSessionExercises((currentExercises) =>
      currentExercises.map((sessionExercise) => {
        if (sessionExercise.id !== editingExerciseId) {
          return sessionExercise;
        }

        return {
          ...sessionExercise,

          sets:
            editSets.trim() === ""
              ? undefined
              : Number(editSets),

          reps:
            editReps.trim() === ""
              ? undefined
              : Number(editReps),

          notes:
            editNotes.trim() === ""
              ? undefined
              : editNotes.trim(),
        };
      })
    );

    setEditingExerciseId(null);
  }

  /**
   * Función para subir o bajar ejercicios con flechas
   */
  function moveExercise(
    sessionExerciseId: number,
    direction: "up" | "down"
  ) {
    setLocalSessionExercises((currentExercises) => {
      //Ordenamos los ejercicios
      const orderedExercises = [...currentExercises].sort(
        (a, b) => a.order - b.order
      );

      // Buscamos la posición del ejercicio a mover
      const currentIndex = orderedExercises.findIndex(
        (exercise) => exercise.id === sessionExerciseId
      );

      if (currentIndex === -1) {
        return currentExercises;
      }

      const targetIndex =
        direction === "up"
          ? currentIndex - 1
          : currentIndex + 1;

      //Si intentamos subir el primero o bajar el último, no hace nada
      if (
        targetIndex < 0 ||
        targetIndex >= orderedExercises.length
      ) {
        return currentExercises;
      }

      //Intercambiamos los dos ejercicios
      const temp = orderedExercises[currentIndex];

      orderedExercises[currentIndex] =
        orderedExercises[targetIndex];

      orderedExercises[targetIndex] = temp;

      //Recalculamos los números de orden
      return orderedExercises.map((exercise, index) => ({
        ...exercise,
        order: index + 1,
      }));
    });
  }


  return (
    <ScrollView
      style={{
        backgroundColor: colors.background,
      }}
      contentContainerStyle={styles.container}
    >
      {/*CABECERA*/}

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

      {/*EJERCICIOS PLANIFICADOS */}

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

          //Obtenemos la información completa del ejercicio utilizando su exerciseId
          const exercise = exercises.find(
            (exercise) =>
              exercise.id === sessionExercise.exerciseId
          );

          if (!exercise) {
            return null;
          }

          /*
           * Comprobamos conflictos entre este ejercicio
           * y los alumnos de esta clase.
           */
          const conflicts = getExerciseConflicts(
            exercise,
            classClients,
            injuries
          );

          /*
           * Adaptaciones existentes específicamente para
           * este ejercicio de esta sesión.
           */
          const overrides = localOverrides.filter(
            (override) =>
              override.sessionExerciseId === sessionExercise.id
          );

          /*
          *Editando
          */
          const isEditing = editingExerciseId === sessionExercise.id;

          /*
          * Calcular si un ejercicio es primero o último (para ordenar)
          */
          const exerciseIndex = plannedExercises.findIndex(
            (item) => item.id === sessionExercise.id
          );

          const isFirstExercise = exerciseIndex === 0;

          const isLastExercise =
            exerciseIndex === plannedExercises.length - 1;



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
              {/* NOMBRE DEL EJERCICIO  Y FLECHAS PARA ORDENAR*/}

              <View style={styles.exerciseHeader}>
                <Text
                  style={[
                    styles.exerciseName,
                    {
                      color: colors.text,
                      flex: 1,
                    },
                  ]}
                >
                  {sessionExercise.order}. {exercise.name}
                </Text>

                <View style={styles.orderControls}>
                  {!isFirstExercise && (
                    <Pressable
                      style={({ pressed }) => [
                        styles.orderButton,
                        {
                          borderColor: colors.text,
                          opacity: pressed ? 0.5 : 1,
                        },
                      ]}
                      onPress={() =>
                        moveExercise(sessionExercise.id, "up")
                      }
                    >
                      <Text
                        style={[
                          styles.orderButtonText,
                          { color: colors.text },
                        ]}
                      >
                        ↑
                      </Text>
                    </Pressable>
                  )}

                  {!isLastExercise && (
                    <Pressable
                      style={({ pressed }) => [
                        styles.orderButton,
                        {
                          borderColor: colors.text,
                          opacity: pressed ? 0.5 : 1,
                        },
                      ]}
                      onPress={() =>
                        moveExercise(sessionExercise.id, "down")
                      }
                    >
                      <Text
                        style={[
                          styles.orderButtonText,
                          { color: colors.text },
                        ]}
                      >
                        ↓
                      </Text>
                    </Pressable>
                  )}
                </View>
              </View>

              {/* SERIES Y REPETICIONES */}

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

              {/*EDICION DE EJERCICIO*/}

              {isEditing && (
                <View
                  style={[
                    styles.editContainer,
                    {
                      borderColor: colors.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.editLabel,
                      { color: colors.text },
                    ]}
                  >
                    Series
                  </Text>

                  <TextInput
                    style={[
                      styles.editInput,
                      {
                        color: colors.text,
                        borderColor: colors.border,
                      },
                    ]}
                    keyboardType="numeric"
                    value={editSets}
                    onChangeText={setEditSets}
                    placeholder="Ej: 4"
                    placeholderTextColor={colors.secondaryText}
                  />

                  <Text
                    style={[
                      styles.editLabel,
                      { color: colors.text },
                    ]}
                  >
                    Repeticiones
                  </Text>

                  <TextInput
                    style={[
                      styles.editInput,
                      {
                        color: colors.text,
                        borderColor: colors.border,
                      },
                    ]}
                    keyboardType="numeric"
                    value={editReps}
                    onChangeText={setEditReps}
                    placeholder="Ej: 10"
                    placeholderTextColor={colors.secondaryText}
                  />

                  <Text
                    style={[
                      styles.editLabel,
                      { color: colors.text },
                    ]}
                  >
                    Notas
                  </Text>

                  <TextInput
                    style={[
                      styles.editInput,
                      styles.notesInput,
                      {
                        color: colors.text,
                        borderColor: colors.border,
                      },
                    ]}
                    value={editNotes}
                    onChangeText={setEditNotes}
                    placeholder="Notas del entrenador..."
                    placeholderTextColor={colors.secondaryText}
                    multiline
                  />

                  <View style={styles.editActions}>
                    <Pressable
                      style={styles.saveButton}
                      onPress={saveExerciseChanges}
                    >
                      <Text style={styles.saveButtonText}>
                        Guardar
                      </Text>
                    </Pressable>

                    <Pressable
                      style={styles.cancelEditButton}
                      onPress={() =>
                        setEditingExerciseId(null)
                      }
                    >
                      <Text style={styles.cancelEditText}>
                        Cancelar
                      </Text>
                    </Pressable>
                  </View>
                </View>
              )}


              {/*BOTONES ELIMINAR Y EDITAR EJERCICIO*/}
              <View style={styles.exerciseActions}>
                <Pressable
                  style={styles.editButton}
                  onPress={() =>
                    startEditingExercise(sessionExercise)
                  }
                >
                  <Text style={styles.editButtonText}>
                    Editar
                  </Text>
                </Pressable>

                <Pressable
                  style={styles.deleteButton}
                  onPress={() =>
                    removeExercise(sessionExercise.id)
                  }
                >
                  <Text style={styles.deleteButtonText}>
                    Eliminar
                  </Text>
                </Pressable>
              </View>

              {/*CONFLICTOS*/}

              {conflicts.length > 0 ? (
                <View
                  style={[
                    styles.warningBox,
                    {
                      backgroundColor: isDark
                        ? "#3b2f00"
                        : "#fff7d6",
                      borderColor: "#e0a800",
                    },
                  ]}
                >
                  <Text style={styles.warningTitle}>
                    ⚠ {conflicts.length}{" "}
                    {conflicts.length === 1
                      ? "posible conflicto"
                      : "posibles conflictos"}
                  </Text>

                  {conflicts.map((conflict, index) => {
                    /*
                     * Comprobamos si este alumno ya tiene
                     * una adaptación preparada.
                     */
                    const existingOverride = localOverrides.find(
                      (override) =>
                        override.sessionExerciseId ===
                        sessionExercise.id &&
                        override.clientId === conflict.client.id
                    );

                    /*
                     * Comprobamos si actualmente estamos
                     * seleccionando una alternativa para
                     * este alumno.
                     */
                    const isSelecting =
                      selectingAlternative?.sessionExerciseId ===
                      sessionExercise.id &&
                      selectingAlternative?.clientId ===
                      conflict.client.id;

                    return (
                      <View
                        key={`${conflict.client.id}-${conflict.injury.id}-${index}`}
                        style={styles.conflictItem}
                      >
                        {/* ALUMNO */}

                        <Text
                          style={[
                            styles.conflictClient,
                            { color: colors.text },
                          ]}
                        >
                          {conflict.client.name}{" "}
                          {conflict.client.surname}
                        </Text>

                        {/* LESIÓN */}

                        <Text
                          style={[
                            styles.conflictText,
                            { color: colors.secondaryText },
                          ]}
                        >
                          {conflict.injury.name}
                        </Text>

                        {/* ZONA COINCIDENTE */}

                        {conflict.matchingMuscles.length > 0 && (
                          <Text
                            style={[
                              styles.conflictText,
                              { color: colors.secondaryText },
                            ]}
                          >
                            Músculos coincidentes:{" "}
                            {conflict.matchingMuscles.join(", ")}
                          </Text>
                        )}

                        {conflict.matchingJoints.length > 0 && (
                          <Text
                            style={[
                              styles.conflictText,
                              { color: colors.secondaryText },
                            ]}
                          >
                            Articulaciones coincidentes:{" "}
                            {conflict.matchingJoints.join(", ")}
                          </Text>
                        )}

                        {/* BOTÓN ELEGIR / CAMBIAR ALTERNATIVA */}

                        <Pressable
                          style={({ pressed }) => [
                            styles.alternativeButton,
                            {
                              opacity: pressed ? 0.7 : 1,
                            },
                          ]}
                          onPress={() =>
                            setSelectingAlternative((current) => {
                              const isCurrentSelector =
                                current?.sessionExerciseId === sessionExercise.id &&
                                current?.clientId === conflict.client.id;

                              if (isCurrentSelector) {
                                return null;
                              }

                              return {
                                sessionExerciseId: sessionExercise.id,
                                clientId: conflict.client.id,
                              };
                            })
                          }
                        >
                          <Text style={styles.alternativeButtonText}>
                            {isSelecting
                              ? "Cerrar"
                              : existingOverride
                                ? "Cambiar alternativa"
                                : "Elegir alternativa"}
                          </Text>
                        </Pressable>

                        {/*SELECTOR DE EJERCICIO ALTERNATIVO */}

                        {isSelecting && (
                          <ExerciseSelector
                            title={`Alternativa para ${conflict.client.name}`}
                            exercises={exercises}

                            clients={[
                              conflict.client,
                            ]}

                            injuries={injuries}

                            excludeExerciseId={
                              exercise.id
                            }

                            onSelect={(selectedExercise) =>
                              saveAlternative(
                                selectedExercise.id
                              )
                            }

                            onCancel={() =>
                              setSelectingAlternative(null)
                            }
                          />
                        )}
                      </View>
                    );
                  })}
                </View>
              ) : (
                <Text style={styles.noConflict}>
                  ✓ Sin conflictos detectados
                </Text>
              )}

              {/*ADAPTACIONES YA PREPARADAS*/}

              {overrides.length > 0 && (
                <View style={styles.overridesContainer}>
                  <Text style={styles.overrideTitle}>
                    ✓ Adaptaciones preparadas
                  </Text>

                  {overrides.map((override) => {
                    /*
                     * Obtenemos el alumno correspondiente
                     * al clientId del override.
                     */
                    const client = clients.find(
                      (client) =>
                        client.id === override.clientId
                    );

                    /*
                     * Obtenemos el ejercicio alternativo.
                     */
                    const replacementExercise = exercises.find(
                      (exercise) =>
                        exercise.id ===
                        override.replacementExerciseId
                    );

                    if (!client || !replacementExercise) {
                      return null;
                    }

                    return (
                      <View
                        key={override.id}
                        style={[
                          styles.overrideItem,
                          {
                            borderColor: colors.border,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.overrideClient,
                            { color: colors.text },
                          ]}
                        >
                          {client.name} {client.surname}
                        </Text>

                        <Text
                          style={[
                            styles.overrideExercise,
                            {
                              color: colors.secondaryText,
                            },
                          ]}
                        >
                          → {replacementExercise.name}
                        </Text>

                        {override.notes && (
                          <Text
                            style={[
                              styles.overrideNotes,
                              {
                                color:
                                  colors.secondaryText,
                              },
                            ]}
                          >
                            {override.notes}
                          </Text>
                        )}
                      </View>
                    );
                  })}
                </View>
              )}

              {/* NOTAS DEL EJERCICIO */}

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

      {/*AÑADIR EJERCICIO */}

      <Pressable
        style={({ pressed }) => [
          styles.addButton,
          {
            backgroundColor: colors.primary,
            opacity: pressed ? 0.8 : 1,
          },
        ]}
        //Al pulsar, cambiar estado
        onPress={() => setIsAddingExercise((current) => !current)
        }
      >
        <Text style={styles.addButtonText}>
          {isAddingExercise ? "^" : "+ Añadir ejercicio"}

        </Text>
      </Pressable>

      {isAddingExercise && (
        <ExerciseSelector
          title="Añadir ejercicio"
          exercises={exercises}
          clients={classClients}
          injuries={injuries}
          onSelect={(exercise) =>
            addExercise(exercise.id)
          }
          onCancel={() =>
            setIsAddingExercise(false)
          }
        />
      )}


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

  /* CONFLICTOS*/

  warningBox: {
    marginTop: 14,
    padding: 12,
    borderWidth: 1,
    borderRadius: 8,
  },

  warningTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#b77900",
    marginBottom: 8,
  },

  conflictItem: {
    marginTop: 8,
    marginBottom: 6,
  },

  conflictClient: {
    fontSize: 15,
    fontWeight: "600",
  },

  conflictText: {
    fontSize: 14,
    marginTop: 2,
  },

  noConflict: {
    marginTop: 12,
    fontSize: 14,
    color: "#2e8b57",
    fontWeight: "600",
  },

  /* BOTÓN ALTERNATIVA*/

  alternativeButton: {
    marginTop: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "#2563eb",
    alignSelf: "flex-start",
  },

  alternativeButtonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },

  /* SELECTOR DE EJERCICIO */

  exerciseSelector: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
  },

  selectorTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },

  exerciseOption: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 8,
  },

  exerciseOptionName: {
    fontSize: 15,
    fontWeight: "600",
  },

  optionWarning: {
    color: "#b77900",
    fontSize: 13,
    marginTop: 4,
  },

  optionSafe: {
    color: "#2e8b57",
    fontSize: 13,
    marginTop: 4,
  },

  cancelText: {
    color: "#dc2626",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 6,
  },

  /*ADAPTACIONES*/

  overridesContainer: {
    marginTop: 14,
  },

  overrideTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#2e8b57",
    marginBottom: 8,
  },

  overrideItem: {
    paddingTop: 10,
    paddingBottom: 6,
    borderTopWidth: 1,
  },

  overrideClient: {
    fontSize: 15,
    fontWeight: "600",
  },

  overrideExercise: {
    fontSize: 15,
    marginTop: 3,
  },

  overrideNotes: {
    fontSize: 13,
    marginTop: 4,
  },

  /*Añadir ejercicio*/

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

  addExerciseContainer: {
    marginTop: 15,
    padding: 14,
    borderWidth: 1,
    borderRadius: 12,
  },

  addExerciseTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },

  /*Eliminar ejercicio*/
  /*exerciseActions: {
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "flex-end",
  },*/

  deleteButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#dc2626",
  },

  deleteButtonText: {
    color: "#dc2626",
    fontSize: 14,
    fontWeight: "600",
  },

  /*Editar ejercicio*/
  exerciseActions: {
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },

  editButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#2563eb",
  },

  editButtonText: {
    color: "#2563eb",
    fontWeight: "600",
  },

  editContainer: {
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
  },

  editLabel: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 5,
    marginTop: 8,
  },

  editInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  notesInput: {
    minHeight: 80,
    textAlignVertical: "top",
  },

  editActions: {
    flexDirection: "row",
    marginTop: 14,
    gap: 10,
  },

  saveButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },

  saveButtonText: {
    color: "#ffffff",
    fontWeight: "600",
  },

  cancelEditButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },

  cancelEditText: {
    color: "#dc2626",
    fontWeight: "600",
  },

  /*Cabecera de ejercicio*/
  exerciseHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },

  /*Botones de orden*/
  orderControls: {
    flexDirection: "row",
    gap: 8,
    marginLeft: 12,
  },

  orderButton: {
    width: 34,
    height: 34,
    borderWidth: 1,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },

  orderButtonText: {
    fontSize: 20,
    fontWeight: "700",
  },


});