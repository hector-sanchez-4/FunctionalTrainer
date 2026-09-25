import { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
} from "react-native";

import ExerciseForm from "../../components/ExerciseForm";
import { useExercises } from "../../context/ExercisesContext";
import { Exercise } from "../../types/Exercise";

type CategoryFilter =
  | Exercise["category"]
  | "todos";

const categoryLabels: Record<CategoryFilter, string> = {
  todos: "Todos",
  pierna: "Pierna",
  empuje: "Empuje",
  tiron: "Tirón",
  core: "Core",
  cardio: "Cardio",
  movilidad: "Movilidad",
  cuerpo_completo: "Cuerpo completo",
};

/*
 * Normaliza el texto para que el buscador
 * ignore mayúsculas, minúsculas y tildes.
 *
 * Por ejemplo:
 *
 * "Bíceps" -> "biceps"
 * "TIRÓN"  -> "tiron"
 */
function normalizeText(text: string) {
  return text
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default function ExercisesScreen() {
  const {
    exercises,
    loading,
    error,
    addExercise,
    updateExercise,
    deleteExercise,
  } = useExercises();

  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const colors = {
    background: isDark
      ? "#121212"
      : "#f7f7f7",

    card: isDark
      ? "#1e1e1e"
      : "#ffffff",

    inputBackground: isDark
      ? "#292929"
      : "#ffffff",

    text: isDark
      ? "#ffffff"
      : "#111111",

    secondaryText: isDark
      ? "#bbbbbb"
      : "#555555",

    border: isDark
      ? "#333333"
      : "#dddddd",

    primary: "#2563eb",
  };

  /*
   * Texto introducido en el buscador.
   */
  const [search, setSearch] =
    useState("");

  /*
   * Categoría seleccionada.
   */
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("todos");

  /*
   * Estado creando ejercicio
   */
  const [
    isCreatingExercise,
    setIsCreatingExercise,
  ] = useState(false);

  /*
   * Estado editando ejercicio
   */
  const [
    editingExerciseId,
    setEditingExerciseId,
  ] = useState<number | null>(null);

  /*
   * Obtenemos las categorías que existen
   * realmente en nuestro catálogo.
   */
  const availableCategories = useMemo(() => {
    const categories =
      exercises.map(
        (exercise) => exercise.category
      );

    return [
      ...new Set(categories),
    ];
  }, [exercises]);

  /*
   * Filtramos los ejercicios por:
   *
   * - categoría
   * - nombre
   * - músculos
   * - articulaciones
   */
  const filteredExercises = useMemo(() => {
    const normalizedSearch =
      normalizeText(search);

    return exercises.filter(
      (exercise) => {
        /*
         * FILTRO POR CATEGORÍA
         */
        const matchesCategory =
          selectedCategory === "todos" ||
          exercise.category ===
          selectedCategory;

        if (!matchesCategory) {
          return false;
        }

        /*
         * Si el buscador está vacío,
         * solamente tenemos en cuenta
         * la categoría.
         */
        if (normalizedSearch === "") {
          return true;
        }

        const matchesName =
          normalizeText(
            exercise.name
          ).includes(
            normalizedSearch
          );

        const matchesMuscle =
          exercise.muscles.some(
            (muscle) =>
              normalizeText(
                muscle
              ).includes(
                normalizedSearch
              )
          );

        const matchesJoint =
          exercise.joints.some(
            (joint) =>
              normalizeText(
                joint
              ).includes(
                normalizedSearch
              )
          );

        return (
          matchesName ||
          matchesMuscle ||
          matchesJoint
        );
      }
    );
  }, [
    exercises,
    search,
    selectedCategory,
  ]);

  return (
    <ScrollView
      style={{
        backgroundColor:
          colors.background,
      }}
      contentContainerStyle={
        styles.container
      }
    >
      {/* ================================
          CABECERA
      ================================= */}

      <Text
        style={[
          styles.title,
          {
            color: colors.text,
          },
        ]}
      >
        Ejercicios
      </Text>

      <Text
        style={[
          styles.subtitle,
          {
            color:
              colors.secondaryText,
          },
        ]}
      >
        Consulta el catálogo de ejercicios.
      </Text>

      <Pressable
        style={({ pressed }) => [
          styles.createExerciseButton,
          {
            backgroundColor:
              colors.primary,

            opacity:
              pressed ? 0.8 : 1,
          },
        ]}
        onPress={() => {
          setEditingExerciseId(null);

          setIsCreatingExercise(
            (current) => !current
          );
        }}
      >
        <Text
          style={
            styles.createExerciseButtonText
          }
        >
          {isCreatingExercise
            ? "Cerrar"
            : "+ Crear ejercicio"}
        </Text>
      </Pressable>

      {isCreatingExercise && (
        <ExerciseForm
          onSave={async (data) => {
            const saved =
              await addExercise(data);

            if (saved) {
              setIsCreatingExercise(false);
            }

            return saved;
          }}
          onCancel={() =>
            setIsCreatingExercise(false)
          }
        />
      )}

      {/* CARGANDO Y ERRORES */}

      {loading && (
        <View
          style={[
            styles.statusCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <Text
            style={{
              color: colors.secondaryText,
            }}
          >
            Cargando ejercicios...
          </Text>
        </View>
      )}

      {error && (
        <View
          style={[
            styles.errorCard,
            {
              backgroundColor: isDark
                ? "#3b1717"
                : "#fee2e2",
            },
          ]}
        >
          <Text
            style={[
              styles.errorText,
              {
                color: isDark
                  ? "#fecaca"
                  : "#991b1b",
              },
            ]}
          >
            ⚠ {error}
          </Text>
        </View>
      )}

      {/* ================================
          BUSCADOR
      ================================= */}

      <TextInput
        style={[
          styles.searchInput,
          {
            backgroundColor:
              colors.inputBackground,

            borderColor:
              colors.border,

            color:
              colors.text,
          },
        ]}
        value={search}
        onChangeText={setSearch}
        placeholder="Buscar ejercicio, músculo..."
        placeholderTextColor={
          colors.secondaryText
        }
      />

      {/* ================================
          CATEGORÍAS
      ================================= */}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={
          false
        }
        contentContainerStyle={
          styles.categoriesContainer
        }
      >
        {/* TODOS */}

        <Pressable
          style={[
            styles.categoryButton,
            {
              borderColor:
                selectedCategory ===
                  "todos"
                  ? colors.primary
                  : colors.border,

              backgroundColor:
                selectedCategory ===
                  "todos"
                  ? colors.primary
                  : colors.card,
            },
          ]}
          onPress={() =>
            setSelectedCategory(
              "todos"
            )
          }
        >
          <Text
            style={[
              styles.categoryText,
              {
                color:
                  selectedCategory ===
                    "todos"
                    ? "#ffffff"
                    : colors.text,
              },
            ]}
          >
            Todos
          </Text>
        </Pressable>

        {/* RESTO DE CATEGORÍAS */}

        {availableCategories.map(
          (category) => {
            const selected =
              selectedCategory ===
              category;

            return (
              <Pressable
                key={category}
                style={[
                  styles.categoryButton,
                  {
                    borderColor:
                      selected
                        ? colors.primary
                        : colors.border,

                    backgroundColor:
                      selected
                        ? colors.primary
                        : colors.card,
                  },
                ]}
                onPress={() =>
                  setSelectedCategory(
                    category
                  )
                }
              >
                <Text
                  style={[
                    styles.categoryText,
                    {
                      color:
                        selected
                          ? "#ffffff"
                          : colors.text,
                    },
                  ]}
                >
                  {
                    categoryLabels[
                      category
                    ]
                  }
                </Text>
              </Pressable>
            );
          }
        )}
      </ScrollView>

      {/* ================================
          CONTADOR
      ================================= */}

      <Text
        style={[
          styles.resultCount,
          {
            color:
              colors.secondaryText,
          },
        ]}
      >
        {filteredExercises.length} ejercicio
        {filteredExercises.length === 1
          ? ""
          : "s"}
      </Text>

      {/* ================================
          EJERCICIOS
      ================================= */}

      {filteredExercises.length ===
        0 ? (
        <View
          style={[
            styles.emptyCard,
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
              styles.emptyText,
              {
                color:
                  colors.secondaryText,
              },
            ]}
          >
            No se han encontrado ejercicios.
          </Text>
        </View>
      ) : (
        filteredExercises.map(
          (exercise) => {
            const isEditing =
              editingExerciseId ===
              exercise.id;

            if (isEditing) {
              return (
                <ExerciseForm
                  key={exercise.id}
                  exercise={exercise}
                  onSave={async (data) => {
                    const saved =
                      await updateExercise(
                        exercise.id,
                        data
                      );

                    if (saved) {
                      setEditingExerciseId(
                        null
                      );
                    }

                    return saved;
                  }}
                  onCancel={() =>
                    setEditingExerciseId(
                      null
                    )
                  }
                />
              );
            }

            return (
              <View
                key={exercise.id}
                style={[
                  styles.exerciseCard,
                  {
                    backgroundColor:
                      colors.card,

                    borderColor:
                      colors.border,
                  },
                ]}
              >
                {/* NOMBRE Y CATEGORÍA */}

                <View
                  style={
                    styles.exerciseHeader
                  }
                >
                  <Text
                    style={[
                      styles.exerciseName,
                      {
                        color:
                          colors.text,
                      },
                    ]}
                  >
                    {exercise.name}
                  </Text>

                  <View
                    style={[
                      styles.categoryTag,
                      {
                        borderColor:
                          colors.primary,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.categoryTagText,
                        {
                          color:
                            colors.primary,
                        },
                      ]}
                    >
                      {
                        categoryLabels[
                          exercise.category
                        ]
                      }
                    </Text>
                  </View>
                </View>

                <Text
                  style={[
                    styles.exerciseOrigin,
                    {
                      color:
                        exercise.isSystem
                          ? colors.secondaryText
                          : colors.primary,
                    },
                  ]}
                >
                  {exercise.isSystem
                    ? "Ejercicio del sistema"
                    : "Ejercicio personalizado"}
                </Text>

                {/* DESCRIPCIÓN */}

                {exercise.description && (
                  <Text
                    style={[
                      styles.description,
                      {
                        color:
                          colors.secondaryText,
                      },
                    ]}
                  >
                    {
                      exercise.description
                    }
                  </Text>
                )}

                {/* MÚSCULOS */}

                <Text
                  style={[
                    styles.sectionLabel,
                    {
                      color:
                        colors.text,
                    },
                  ]}
                >
                  Músculos
                </Text>

                {exercise.muscles.length >
                  0 ? (
                  <View
                    style={
                      styles.tagsContainer
                    }
                  >
                    {exercise.muscles.map(
                      (muscle) => (
                        <View
                          key={muscle}
                          style={[
                            styles.tag,
                            {
                              borderColor:
                                colors.border,

                              backgroundColor:
                                isDark
                                  ? "#292929"
                                  : "#f5f5f5",
                            },
                          ]}
                        >
                          <Text
                            style={[
                              styles.tagText,
                              {
                                color:
                                  colors.secondaryText,
                              },
                            ]}
                          >
                            {muscle}
                          </Text>
                        </View>
                      )
                    )}
                  </View>
                ) : (
                  <Text
                    style={[
                      styles.emptySmallText,
                      {
                        color:
                          colors.secondaryText,
                      },
                    ]}
                  >
                    No especificados
                  </Text>
                )}

                {/* ARTICULACIONES */}

                <Text
                  style={[
                    styles.sectionLabel,
                    {
                      color:
                        colors.text,
                    },
                  ]}
                >
                  Articulaciones
                </Text>

                {exercise.joints.length >
                  0 ? (
                  <View
                    style={
                      styles.tagsContainer
                    }
                  >
                    {exercise.joints.map(
                      (joint) => (
                        <View
                          key={joint}
                          style={[
                            styles.tag,
                            {
                              borderColor:
                                colors.border,

                              backgroundColor:
                                isDark
                                  ? "#292929"
                                  : "#f5f5f5",
                            },
                          ]}
                        >
                          <Text
                            style={[
                              styles.tagText,
                              {
                                color:
                                  colors.secondaryText,
                              },
                            ]}
                          >
                            {joint}
                          </Text>
                        </View>
                      )
                    )}
                  </View>
                ) : (
                  <Text
                    style={[
                      styles.emptySmallText,
                      {
                        color:
                          colors.secondaryText,
                      },
                    ]}
                  >
                    No especificadas
                  </Text>
                )}

                {exercise.isSystem === false && (
                  <View
                    style={
                      styles.exerciseActions
                    }
                  >
                    <Pressable
                      style={
                        styles.editExerciseButton
                      }
                      onPress={() => {
                        setIsCreatingExercise(
                          false
                        );

                        setEditingExerciseId(
                          exercise.id
                        );
                      }}
                    >
                      <Text
                        style={
                          styles.editExerciseButtonText
                        }
                      >
                        Editar
                      </Text>
                    </Pressable>

                    <Pressable
                      style={
                        styles.deleteExerciseButton
                      }
                      onPress={() =>
                        deleteExercise(
                          exercise.id
                        )
                      }
                    >
                      <Text
                        style={
                          styles.deleteExerciseButtonText
                        }
                      >
                        Eliminar
                      </Text>
                    </Pressable>
                  </View>
                )}
              </View>
            );
          }
        )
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
  },

  subtitle: {
    fontSize: 15,
    marginTop: 5,
    marginBottom: 20,
  },

  /*
   * Buscador
   */

  searchInput: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    marginBottom: 14,
  },

  /*
   * Categorías
   */

  categoriesContainer: {
    gap: 8,
    paddingBottom: 12,
  },

  categoryButton: {
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },

  categoryText: {
    fontSize: 14,
    fontWeight: "600",
  },

  resultCount: {
    fontSize: 13,
    marginTop: 2,
    marginBottom: 12,
  },

  /*
   * Tarjetas
   */

  exerciseCard: {
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 14,
  },

  exerciseHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },

  exerciseName: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
  },

  categoryTag: {
    borderWidth: 1,
    borderRadius: 15,
    paddingVertical: 4,
    paddingHorizontal: 9,
  },

  categoryTagText: {
    fontSize: 12,
    fontWeight: "600",
  },

  description: {
    fontSize: 14,
    lineHeight: 20,
    marginTop: 10,
  },

  sectionLabel: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 15,
    marginBottom: 7,
  },

  /*
   * Músculos / articulaciones
   */

  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7,
  },

  tag: {
    borderWidth: 1,
    borderRadius: 15,
    paddingVertical: 5,
    paddingHorizontal: 9,
  },

  tagText: {
    fontSize: 12,
  },

  /*
   * Sin resultados
   */

  emptyCard: {
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
  },

  emptyText: {
    fontSize: 14,
  },

  emptySmallText: {
    fontSize: 13,
    fontStyle: "italic",
  },

  statusCard: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
  },

  errorCard: {
    borderWidth: 1,
    borderColor: "#dc2626",
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
  },

  errorText: {
    fontSize: 14,
    fontWeight: "500",
  },

  createExerciseButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 14,
  },

  createExerciseButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "600",
  },

  exerciseOrigin: {
    fontSize: 12,
    fontWeight: "600",
    marginTop: 7,
  },

  exerciseActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 16,
  },

  editExerciseButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#2563eb",
    borderRadius: 8,
  },

  editExerciseButtonText: {
    color: "#2563eb",
    fontWeight: "600",
  },

  deleteExerciseButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#dc2626",
    borderRadius: 8,
  },

  deleteExerciseButtonText: {
    color: "#dc2626",
    fontWeight: "600",
  },
});