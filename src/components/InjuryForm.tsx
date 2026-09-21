/**
 * Formulario lesiones
 */

import { useEffect, useState } from "react";
import {
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    useColorScheme,
    View,
} from "react-native";

import { joints, muscles } from "../data/bodyCatalog";
import { Injury } from "../types/Injury";

interface InjuryFormData {
    name: string;
    description?: string;
    affectedMuscles: string[];
    affectedJoints: string[];
}

interface InjuryFormProps {
    initialInjury?: Injury;
    onSave: (data: InjuryFormData) => void;
    onCancel: () => void;
}

export default function InjuryForm({
    initialInjury,
    onSave,
    onCancel,
}: InjuryFormProps) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";

    const colors = {
        background: isDark ? "#1e1e1e" : "#ffffff",
        inputBackground: isDark ? "#292929" : "#f5f5f5",
        text: isDark ? "#ffffff" : "#111111",
        secondaryText: isDark ? "#bbbbbb" : "#555555",
        border: isDark ? "#444444" : "#dddddd",
        primary: "#2563eb",
    };

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const [selectedMuscles, setSelectedMuscles] = useState<string[]>([]);
    const [selectedJoints, setSelectedJoints] = useState<string[]>([]);

    const [error, setError] = useState("");

    /*
     * Si utilizamos el formulario para editar una lesión,
     * cargamos sus datos.
     */
    useEffect(() => {
        if (initialInjury) {
            setName(initialInjury.name);
            setDescription(initialInjury.description ?? "");
            setSelectedMuscles(initialInjury.muscles);
            setSelectedJoints(initialInjury.joints);
        } else {
            setName("");
            setDescription("");
            setSelectedMuscles([]);
            setSelectedJoints([]);
        }

        setError("");
    }, [initialInjury]);

    /*
     * Seleccionar/deseleccionar músculo.
     */
    function toggleMuscle(muscle: string) {
        setSelectedMuscles((currentMuscles) => {
            if (currentMuscles.includes(muscle)) {
                return currentMuscles.filter(
                    (currentMuscle) => currentMuscle !== muscle
                );
            }

            return [...currentMuscles, muscle];
        });
    }

    /*
     * Seleccionar/deseleccionar articulación.
     */
    function toggleJoint(joint: string) {
        setSelectedJoints((currentJoints) => {
            if (currentJoints.includes(joint)) {
                return currentJoints.filter(
                    (currentJoint) => currentJoint !== joint
                );
            }

            return [...currentJoints, joint];
        });
    }

    /*
     * Validar y guardar.
     */
    function handleSave() {
        if (name.trim() === "") {
            setError("Introduce un nombre para la lesión o limitación.");
            return;
        }

        if (
            selectedMuscles.length === 0 &&
            selectedJoints.length === 0
        ) {
            setError(
                "Selecciona al menos un músculo o una articulación afectada."
            );
            return;
        }

        onSave({
            name: name.trim(),

            description:
                description.trim() === ""
                    ? undefined
                    : description.trim(),

            affectedMuscles: selectedMuscles,
            affectedJoints: selectedJoints,
        });
    }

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
            <Text
                style={[
                    styles.title,
                    { color: colors.text },
                ]}
            >
                {initialInjury
                    ? "Editar lesión"
                    : "Nueva lesión / limitación"}
            </Text>

            {/* NOMBRE */}

            <Text
                style={[
                    styles.label,
                    { color: colors.text },
                ]}
            >
                Nombre
            </Text>

            <TextInput
                style={[
                    styles.input,
                    {
                        color: colors.text,
                        backgroundColor: colors.inputBackground,
                        borderColor: colors.border,
                    },
                ]}
                placeholder="Ej: Molestias hombro derecho"
                placeholderTextColor={colors.secondaryText}
                value={name}
                onChangeText={setName}
            />

            {/* DESCRIPCIÓN */}

            <Text
                style={[
                    styles.label,
                    { color: colors.text },
                ]}
            >
                Descripción
            </Text>

            <TextInput
                style={[
                    styles.input,
                    styles.descriptionInput,
                    {
                        color: colors.text,
                        backgroundColor: colors.inputBackground,
                        borderColor: colors.border,
                    },
                ]}
                placeholder="Información adicional..."
                placeholderTextColor={colors.secondaryText}
                value={description}
                onChangeText={setDescription}
                multiline
            />

            {/* MÚSCULOS */}

            <Text
                style={[
                    styles.sectionTitle,
                    { color: colors.text },
                ]}
            >
                Músculos afectados
            </Text>

            <View style={styles.optionsContainer}>
                {muscles.map((muscle) => {
                    const selected =
                        selectedMuscles.includes(muscle);

                    return (
                        <Pressable
                            key={muscle}
                            style={[
                                styles.option,
                                {
                                    borderColor: selected
                                        ? colors.primary
                                        : colors.border,

                                    backgroundColor: selected
                                        ? colors.primary
                                        : colors.inputBackground,
                                },
                            ]}
                            onPress={() =>
                                toggleMuscle(muscle)
                            }
                        >
                            <Text
                                style={[
                                    styles.optionText,
                                    {
                                        color: selected
                                            ? "#ffffff"
                                            : colors.text,
                                    },
                                ]}
                            >
                                {selected ? "✓ " : ""}
                                {muscle}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>

            {/* ARTICULACIONES */}

            <Text
                style={[
                    styles.sectionTitle,
                    { color: colors.text },
                ]}
            >
                Articulaciones afectadas
            </Text>

            <View style={styles.optionsContainer}>
                {joints.map((joint) => {
                    const selected =
                        selectedJoints.includes(joint);

                    return (
                        <Pressable
                            key={joint}
                            style={[
                                styles.option,
                                {
                                    borderColor: selected
                                        ? colors.primary
                                        : colors.border,

                                    backgroundColor: selected
                                        ? colors.primary
                                        : colors.inputBackground,
                                },
                            ]}
                            onPress={() =>
                                toggleJoint(joint)
                            }
                        >
                            <Text
                                style={[
                                    styles.optionText,
                                    {
                                        color: selected
                                            ? "#ffffff"
                                            : colors.text,
                                    },
                                ]}
                            >
                                {selected ? "✓ " : ""}
                                {joint}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>

            {/* ERROR */}

            {error !== "" && (
                <Text style={styles.error}>
                    {error}
                </Text>
            )}

            {/* BOTONES */}

            <View style={styles.actions}>
                <Pressable
                    style={styles.saveButton}
                    onPress={handleSave}
                >
                    <Text style={styles.saveButtonText}>
                        {initialInjury
                            ? "Guardar cambios"
                            : "Guardar lesión"}
                    </Text>
                </Pressable>

                <Pressable
                    style={styles.cancelButton}
                    onPress={onCancel}
                >
                    <Text style={styles.cancelButtonText}>
                        Cancelar
                    </Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
        borderWidth: 1,
        borderRadius: 12,
        marginTop: 14,
        marginBottom: 20,
    },

    title: {
        fontSize: 20,
        fontWeight: "700",
        marginBottom: 16,
    },

    label: {
        fontSize: 15,
        fontWeight: "600",
        marginBottom: 6,
        marginTop: 10,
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

    sectionTitle: {
        fontSize: 17,
        fontWeight: "700",
        marginTop: 20,
        marginBottom: 10,
    },

    optionsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
    },

    option: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderRadius: 20,
    },

    optionText: {
        fontSize: 14,
    },

    error: {
        color: "#dc2626",
        marginTop: 15,
        fontSize: 14,
    },

    actions: {
        marginTop: 20,
        gap: 10,
    },

    saveButton: {
        backgroundColor: "#2563eb",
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