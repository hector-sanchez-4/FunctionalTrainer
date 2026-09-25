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

import type { ExerciseFormData } from "../context/ExercisesContext";
import { joints, muscles } from "../data/bodyCatalog";
import { Exercise } from "../types/Exercise";

interface ExerciseFormProps {
    exercise?: Exercise;

    onSave: (
        data: ExerciseFormData
    ) => Promise<boolean>;

    onCancel: () => void;
}

/*
 * Categorías disponibles para los ejercicios.
 */
const categories: Exercise["category"][] = [
    "pierna",
    "empuje",
    "tiron",
    "core",
    "cardio",
    "movilidad",
    "cuerpo_completo",
];

/*
 * Nombre que mostramos al usuario
 * para cada categoría.
 */
const categoryLabels: Record<
    Exercise["category"],
    string
> = {
    pierna: "Pierna",
    empuje: "Empuje",
    tiron: "Tirón",
    core: "Core",
    cardio: "Cardio",
    movilidad: "Movilidad",
    cuerpo_completo: "Cuerpo completo",
};

export default function ExerciseForm({
    exercise,
    onSave,
    onCancel,
}: ExerciseFormProps) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";

    const colors = {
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
            ? "#444444"
            : "#dddddd",

        primary: "#2563eb",
    };

    /*
     * Si recibimos un ejercicio, estamos editando.
     * Si no recibimos ninguno, estamos creando.
     */
    const isEditing =
        exercise !== undefined;

    const [name, setName] =
        useState(
            exercise?.name ?? ""
        );

    const [description, setDescription] =
        useState(
            exercise?.description ?? ""
        );

    const [category, setCategory] =
        useState<Exercise["category"]>(
            exercise?.category ?? "pierna"
        );

    const [
        selectedMuscles,
        setSelectedMuscles,
    ] = useState<string[]>(
        exercise?.muscles ?? []
    );

    const [
        selectedJoints,
        setSelectedJoints,
    ] = useState<string[]>(
        exercise?.joints ?? []
    );

    const [formError, setFormError] =
        useState<string | null>(null);

    const [saving, setSaving] =
        useState(false);

    /*
     * Seleccionar o quitar un músculo.
     */
    function toggleMuscle(
        muscle: string
    ) {
        setSelectedMuscles(
            (currentMuscles) => {
                if (
                    currentMuscles.includes(
                        muscle
                    )
                ) {
                    return currentMuscles.filter(
                        (currentMuscle) =>
                            currentMuscle !== muscle
                    );
                }

                return [
                    ...currentMuscles,
                    muscle,
                ];
            }
        );
    }

    /*
     * Seleccionar o quitar una articulación.
     */
    function toggleJoint(
        joint: string
    ) {
        setSelectedJoints(
            (currentJoints) => {
                if (
                    currentJoints.includes(
                        joint
                    )
                ) {
                    return currentJoints.filter(
                        (currentJoint) =>
                            currentJoint !== joint
                    );
                }

                return [
                    ...currentJoints,
                    joint,
                ];
            }
        );
    }

    /*
     * Guardar el ejercicio.
     */
    async function handleSave() {
        if (name.trim() === "") {
            setFormError(
                "Introduce un nombre para el ejercicio."
            );

            return;
        }

        setFormError(null);
        setSaving(true);

        const data: ExerciseFormData = {
            name:
                name.trim(),

            description:
                description.trim() === ""
                    ? undefined
                    : description.trim(),

            category,

            muscles:
                selectedMuscles,

            joints:
                selectedJoints,
        };

        const saved =
            await onSave(data);

        setSaving(false);

        if (!saved) {
            setFormError(
                "No se ha podido guardar el ejercicio."
            );
        }
    }

    return (
        <View
            style={[
                styles.container,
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
                    styles.title,
                    {
                        color: colors.text,
                    },
                ]}
            >
                {isEditing
                    ? "Editar ejercicio"
                    : "Nuevo ejercicio"}
            </Text>

            {/* NOMBRE */}

            <Text
                style={[
                    styles.label,
                    {
                        color: colors.text,
                    },
                ]}
            >
                Nombre
            </Text>

            <TextInput
                style={[
                    styles.input,
                    {
                        color:
                            colors.text,

                        backgroundColor:
                            colors.inputBackground,

                        borderColor:
                            colors.border,
                    },
                ]}
                value={name}
                onChangeText={setName}
                placeholder="Ej: Sentadilla con kettlebell"
                placeholderTextColor={
                    colors.secondaryText
                }
            />

            {/* DESCRIPCIÓN */}

            <Text
                style={[
                    styles.label,
                    {
                        color: colors.text,
                    },
                ]}
            >
                Descripción
            </Text>

            <TextInput
                style={[
                    styles.input,
                    styles.descriptionInput,
                    {
                        color:
                            colors.text,

                        backgroundColor:
                            colors.inputBackground,

                        borderColor:
                            colors.border,
                    },
                ]}
                value={description}
                onChangeText={
                    setDescription
                }
                placeholder="Descripción opcional..."
                placeholderTextColor={
                    colors.secondaryText
                }
                multiline
            />

            {/* CATEGORÍA */}

            <Text
                style={[
                    styles.label,
                    {
                        color: colors.text,
                    },
                ]}
            >
                Categoría
            </Text>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={
                    false
                }
                contentContainerStyle={
                    styles.optionsContainer
                }
            >
                {categories.map(
                    (currentCategory) => {
                        const selected =
                            category ===
                            currentCategory;

                        return (
                            <Pressable
                                key={
                                    currentCategory
                                }
                                style={[
                                    styles.optionButton,
                                    {
                                        borderColor:
                                            selected
                                                ? colors.primary
                                                : colors.border,

                                        backgroundColor:
                                            selected
                                                ? colors.primary
                                                : "transparent",
                                    },
                                ]}
                                onPress={() =>
                                    setCategory(
                                        currentCategory
                                    )
                                }
                            >
                                <Text
                                    style={[
                                        styles.optionText,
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
                                        currentCategory
                                        ]
                                    }
                                </Text>
                            </Pressable>
                        );
                    }
                )}
            </ScrollView>

            {/* MÚSCULOS */}

            <Text
                style={[
                    styles.label,
                    {
                        color: colors.text,
                    },
                ]}
            >
                Músculos implicados
            </Text>

            <View
                style={
                    styles.selectionGrid
                }
            >
                {muscles.map((muscle) => {
                    const selected =
                        selectedMuscles.includes(
                            muscle
                        );

                    return (
                        <Pressable
                            key={muscle}
                            style={[
                                styles.selectionButton,
                                {
                                    borderColor:
                                        selected
                                            ? colors.primary
                                            : colors.border,

                                    backgroundColor:
                                        selected
                                            ? isDark
                                                ? "#1e3a5f"
                                                : "#eff6ff"
                                            : "transparent",
                                },
                            ]}
                            onPress={() =>
                                toggleMuscle(
                                    muscle
                                )
                            }
                        >
                            <View
                                style={[
                                    styles.checkbox,
                                    {
                                        borderColor:
                                            selected
                                                ? colors.primary
                                                : colors.border,

                                        backgroundColor:
                                            selected
                                                ? colors.primary
                                                : "transparent",
                                    },
                                ]}
                            >
                                {selected && (
                                    <Text
                                        style={
                                            styles.checkmark
                                        }
                                    >
                                        ✓
                                    </Text>
                                )}
                            </View>

                            <Text
                                style={[
                                    styles.selectionText,
                                    {
                                        color:
                                            colors.text,
                                    },
                                ]}
                            >
                                {muscle}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>

            {/* ARTICULACIONES */}

            <Text
                style={[
                    styles.label,
                    {
                        color: colors.text,
                    },
                ]}
            >
                Articulaciones implicadas
            </Text>

            <View
                style={
                    styles.selectionGrid
                }
            >
                {joints.map((joint) => {
                    const selected =
                        selectedJoints.includes(
                            joint
                        );

                    return (
                        <Pressable
                            key={joint}
                            style={[
                                styles.selectionButton,
                                {
                                    borderColor:
                                        selected
                                            ? colors.primary
                                            : colors.border,

                                    backgroundColor:
                                        selected
                                            ? isDark
                                                ? "#1e3a5f"
                                                : "#eff6ff"
                                            : "transparent",
                                },
                            ]}
                            onPress={() =>
                                toggleJoint(
                                    joint
                                )
                            }
                        >
                            <View
                                style={[
                                    styles.checkbox,
                                    {
                                        borderColor:
                                            selected
                                                ? colors.primary
                                                : colors.border,

                                        backgroundColor:
                                            selected
                                                ? colors.primary
                                                : "transparent",
                                    },
                                ]}
                            >
                                {selected && (
                                    <Text
                                        style={
                                            styles.checkmark
                                        }
                                    >
                                        ✓
                                    </Text>
                                )}
                            </View>

                            <Text
                                style={[
                                    styles.selectionText,
                                    {
                                        color:
                                            colors.text,
                                    },
                                ]}
                            >
                                {joint}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>

            {/* ERROR */}

            {formError && (
                <View
                    style={
                        styles.errorBox
                    }
                >
                    <Text
                        style={
                            styles.errorText
                        }
                    >
                        ⚠ {formError}
                    </Text>
                </View>
            )}

            {/* ACCIONES */}

            <View
                style={
                    styles.actions
                }
            >
                <Pressable
                    style={({ pressed }) => [
                        styles.saveButton,
                        {
                            backgroundColor:
                                colors.primary,

                            opacity:
                                saving
                                    ? 0.5
                                    : pressed
                                        ? 0.8
                                        : 1,
                        },
                    ]}
                    disabled={saving}
                    onPress={handleSave}
                >
                    <Text
                        style={
                            styles.saveButtonText
                        }
                    >
                        {saving
                            ? "Guardando..."
                            : isEditing
                                ? "Guardar cambios"
                                : "Crear ejercicio"}
                    </Text>
                </Pressable>

                <Pressable
                    style={
                        styles.cancelButton
                    }
                    disabled={saving}
                    onPress={onCancel}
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
        </View>
    );
}

const styles =
    StyleSheet.create({
        container: {
            borderWidth: 1,
            borderRadius: 12,
            padding: 16,
            marginBottom: 20,
        },

        title: {
            fontSize: 20,
            fontWeight: "700",
            marginBottom: 16,
        },

        label: {
            fontSize: 14,
            fontWeight: "600",
            marginTop: 12,
            marginBottom: 7,
        },

        input: {
            borderWidth: 1,
            borderRadius: 8,
            paddingHorizontal: 12,
            paddingVertical: 10,
            fontSize: 15,
        },

        descriptionInput: {
            minHeight: 80,
            textAlignVertical: "top",
        },

        optionsContainer: {
            gap: 8,
            paddingBottom: 5,
        },

        optionButton: {
            borderWidth: 1,
            borderRadius: 20,
            paddingVertical: 8,
            paddingHorizontal: 13,
        },

        optionText: {
            fontSize: 13,
            fontWeight: "600",
        },

        selectionGrid: {
            gap: 7,
        },

        selectionButton: {
            borderWidth: 1,
            borderRadius: 8,
            padding: 10,
            flexDirection: "row",
            alignItems: "center",
        },

        checkbox: {
            width: 21,
            height: 21,
            borderWidth: 1,
            borderRadius: 5,
            alignItems: "center",
            justifyContent: "center",
            marginRight: 9,
        },

        checkmark: {
            color: "#ffffff",
            fontWeight: "bold",
        },

        selectionText: {
            flex: 1,
            fontSize: 14,
        },

        errorBox: {
            marginTop: 15,
            padding: 10,
            borderWidth: 1,
            borderColor: "#dc2626",
            borderRadius: 8,
            backgroundColor: "#fee2e2",
        },

        errorText: {
            color: "#991b1b",
            fontSize: 14,
        },

        actions: {
            marginTop: 20,
            gap: 8,
        },

        saveButton: {
            paddingVertical: 12,
            borderRadius: 8,
            alignItems: "center",
        },

        saveButtonText: {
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