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

import { Client } from "../types/Client";
import { Exercise } from "../types/Exercise";
import { Injury } from "../types/Injury";
import { getExerciseConflicts } from "../utils/injuryChecker";

interface ExerciseSelectorProps {
  // Título que aparecerá encima del selector
  title?: string;

  // Catálogo completo de ejercicios
  exercises: Exercise[];

  // Alumnos sobre los que queremos comprobar conflictos
  clients: Client[];

  // Lesiones registradas
  injuries: Injury[];

  // Ejercicio que no queremos mostrar.
  // Útil al buscar una alternativa.
  excludeExerciseId?: number;

  // Función que se ejecutará al seleccionar un ejercicio
  onSelect: (exercise: Exercise) => void;

  // Función opcional para cancelar
  onCancel?: () => void;
}


/*
 * Nombres que mostraremos al usuario
 * para cada categoría.
 */
const categoryLabels: Record<Exercise["category"], string> = {
  pierna: "Pierna",
  empuje: "Empuje",
  tiron: "Tirón",
  core: "Core",
  cardio: "Cardio",
  movilidad: "Movilidad",
  cuerpo_completo: "Cuerpo completo",
};


/*
 * Normalizamos texto para que:
 *
 * "Sentadilla" -> "sentadilla"
 * "CUÁDRICEPS" -> "cuadriceps"
 *
 * Esto también permite buscar sin tildes.
 */
function normalizeText(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}


export default function ExerciseSelector({
  title = "Selecciona un ejercicio",
  exercises,
  clients,
  injuries,
  excludeExerciseId,
  onSelect,
  onCancel,
}: ExerciseSelectorProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const colors = {
    background: isDark ? "#1e1e1e" : "#ffffff",
    text: isDark ? "#ffffff" : "#111111",
    secondaryText: isDark ? "#bbbbbb" : "#555555",
    border: isDark ? "#444444" : "#dddddd",
    inputBackground: isDark ? "#292929" : "#f5f5f5",
    selectedCategory: "#2563eb",
  };

  /*
   * Texto introducido en el buscador.
   */
  const [searchText, setSearchText] = useState("");

  /*
   * Categoría seleccionada.
   *
   * "todos" significa que no aplicamos
   * ningún filtro por categoría.
   */
  const [selectedCategory, setSelectedCategory] =
    useState<Exercise["category"] | "todos">("todos");


  /*
   * Obtenemos las categorías que realmente
   * existen en el catálogo.
   */
  const categories = Array.from(
    new Set(exercises.map((exercise) => exercise.category))
  );


  /*
   * Filtramos el catálogo.
   */
  const filteredExercises = exercises.filter((exercise) => {
    /*
     * Si estamos eligiendo una alternativa,
     * no mostramos el ejercicio original.
     */
    if (
      excludeExerciseId !== undefined &&
      exercise.id === excludeExerciseId
    ) {
      return false;
    }

    /*
     * Comprobamos categoría.
     */
    const matchesCategory =
      selectedCategory === "todos" ||
      exercise.category === selectedCategory;

    /*
     * Comprobamos búsqueda por nombre.
     */
    const matchesSearch = normalizeText(exercise.name).includes(
      normalizeText(searchText)
    );

    return matchesCategory && matchesSearch;
  });


  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          borderColor: colors.border,
        },
      ]}
    >
      {/* TÍTULO */}

      <Text
        style={[
          styles.title,
          { color: colors.text },
        ]}
      >
        {title}
      </Text>


      {/* BUSCADOR */}

      <TextInput
        style={[
          styles.searchInput,
          {
            color: colors.text,
            backgroundColor: colors.inputBackground,
            borderColor: colors.border,
          },
        ]}
        placeholder="Buscar ejercicio..."
        placeholderTextColor={colors.secondaryText}
        value={searchText}
        onChangeText={setSearchText}
      />


      {/* CATEGORÍAS */}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesContainer}
      >
        <Pressable
          style={[
            styles.categoryButton,
            {
              borderColor: colors.border,
            },
            selectedCategory === "todos" && {
              backgroundColor: colors.selectedCategory,
            },
          ]}
          onPress={() => setSelectedCategory("todos")}
        >
          <Text
            style={[
              styles.categoryText,
              {
                color:
                  selectedCategory === "todos"
                    ? "#ffffff"
                    : colors.text,
              },
            ]}
          >
            Todos
          </Text>
        </Pressable>

        {categories.map((category) => (
          <Pressable
            key={category}
            style={[
              styles.categoryButton,
              {
                borderColor: colors.border,
              },
              selectedCategory === category && {
                backgroundColor: colors.selectedCategory,
              },
            ]}
            onPress={() =>
              setSelectedCategory(category)
            }
          >
            <Text
              style={[
                styles.categoryText,
                {
                  color:
                    selectedCategory === category
                      ? "#ffffff"
                      : colors.text,
                },
              ]}
            >
              {categoryLabels[category]}
            </Text>
          </Pressable>
        ))}
      </ScrollView>


      {/* RESULTADOS */}

      <Text
        style={[
          styles.resultCount,
          { color: colors.secondaryText },
        ]}
      >
        {filteredExercises.length}{" "}
        {filteredExercises.length === 1
          ? "ejercicio"
          : "ejercicios"}
      </Text>


      {filteredExercises.length === 0 ? (
        <Text
          style={[
            styles.emptyText,
            { color: colors.secondaryText },
          ]}
        >
          No se encontraron ejercicios.
        </Text>
      ) : (
        filteredExercises.map((exercise) => {
          /*
           * Analizamos este ejercicio antes de
           * que el entrenador lo seleccione.
           */
          const conflicts = getExerciseConflicts(
            exercise,
            clients,
            injuries
          );

          return (
            <Pressable
              key={exercise.id}
              style={({ pressed }) => [
                styles.exerciseCard,
                {
                  borderColor: colors.border,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
              onPress={() => onSelect(exercise)}
            >
              {/* NOMBRE */}

              <Text
                style={[
                  styles.exerciseName,
                  { color: colors.text },
                ]}
              >
                {exercise.name}
              </Text>


              {/* CATEGORÍA */}

              <Text
                style={[
                  styles.exerciseCategory,
                  { color: colors.secondaryText },
                ]}
              >
                {categoryLabels[exercise.category]}
              </Text>


              {/* MÚSCULOS */}

              {exercise.muscles.length > 0 && (
                <Text
                  style={[
                    styles.exerciseDetails,
                    { color: colors.secondaryText },
                  ]}
                >
                  Músculos: {exercise.muscles.join(", ")}
                </Text>
              )}


              {/* ARTICULACIONES */}

              {exercise.joints.length > 0 && (
                <Text
                  style={[
                    styles.exerciseDetails,
                    { color: colors.secondaryText },
                  ]}
                >
                  Articulaciones: {exercise.joints.join(", ")}
                </Text>
              )}


              {/* CONFLICTOS */}

              {conflicts.length > 0 ? (
                <Text style={styles.warningText}>
                  ⚠ {conflicts.length}{" "}
                  {conflicts.length === 1
                    ? "posible conflicto"
                    : "posibles conflictos"}
                </Text>
              ) : (
                <Text style={styles.safeText}>
                  ✓ Sin conflictos detectados
                </Text>
              )}
            </Pressable>
          );
        })
      )}


      {/* CANCELAR */}

      {onCancel && (
        <Pressable
          style={styles.cancelButton}
          onPress={onCancel}
        >
          <Text style={styles.cancelText}>
            Cancelar
          </Text>
        </Pressable>
      )}
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    marginTop: 14,
    padding: 14,
    borderWidth: 1,
    borderRadius: 12,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },

  searchInput: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 16,
    marginBottom: 12,
  },

  categoriesContainer: {
    gap: 8,
    paddingBottom: 12,
  },

  categoryButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderRadius: 20,
  },

  categoryText: {
    fontSize: 14,
    fontWeight: "600",
  },

  resultCount: {
    fontSize: 13,
    marginBottom: 10,
  },

  exerciseCard: {
    padding: 14,
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 10,
  },

  exerciseName: {
    fontSize: 16,
    fontWeight: "700",
  },

  exerciseCategory: {
    fontSize: 13,
    marginTop: 3,
    marginBottom: 7,
  },

  exerciseDetails: {
    fontSize: 13,
    marginTop: 2,
  },

  warningText: {
    color: "#b77900",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 8,
  },

  safeText: {
    color: "#2e8b57",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 8,
  },

  emptyText: {
    fontSize: 15,
    paddingVertical: 20,
    textAlign: "center",
  },

  cancelButton: {
    marginTop: 8,
    alignItems: "center",
    padding: 10,
  },

  cancelText: {
    color: "#dc2626",
    fontWeight: "600",
  },
});