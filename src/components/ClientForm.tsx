/**
 * Formulario de cliente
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

import { Client } from "../types/Client";

interface ClientFormData {
    name: string;
    surname: string;
    notes?: string;
}

interface ClientFormProps {
    initialClient?: Client;

    onSave: (
        data: ClientFormData
    ) => void;

    onCancel: () => void;
}

export default function ClientForm({
    initialClient,
    onSave,
    onCancel,
}: ClientFormProps) {
    const colorScheme = useColorScheme();
    const isDark =
        colorScheme === "dark";

    const colors = {
        background: isDark
            ? "#1e1e1e"
            : "#ffffff",

        inputBackground: isDark
            ? "#292929"
            : "#f5f5f5",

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

    const [name, setName] =
        useState("");

    const [surname, setSurname] =
        useState("");

    const [notes, setNotes] =
        useState("");

    const [error, setError] =
        useState("");

    /*
     * Si estamos editando un alumno,
     * cargamos sus datos.
     */
    useEffect(() => {
        if (initialClient) {
            setName(initialClient.name);
            setSurname(initialClient.surname);
            setNotes(
                initialClient.notes ?? ""
            );
        } else {
            setName("");
            setSurname("");
            setNotes("");
        }

        setError("");
    }, [initialClient]);

    function handleSave() {
        if (name.trim() === "") {
            setError(
                "Introduce el nombre del alumno."
            );

            return;
        }

        if (surname.trim() === "") {
            setError(
                "Introduce los apellidos del alumno."
            );

            return;
        }

        onSave({
            name: name.trim(),

            surname: surname.trim(),

            notes:
                notes.trim() === ""
                    ? undefined
                    : notes.trim(),
        });
    }

    return (
        <View
            style={[
                styles.container,
                {
                    backgroundColor:
                        colors.background,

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
                {initialClient
                    ? "Editar alumno"
                    : "Nuevo alumno"}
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
                        color: colors.text,

                        backgroundColor:
                            colors.inputBackground,

                        borderColor:
                            colors.border,
                    },
                ]}
                value={name}
                onChangeText={setName}
                placeholder="Nombre"
                placeholderTextColor={
                    colors.secondaryText
                }
            />

            {/* APELLIDOS */}

            <Text
                style={[
                    styles.label,
                    {
                        color: colors.text,
                    },
                ]}
            >
                Apellidos
            </Text>

            <TextInput
                style={[
                    styles.input,
                    {
                        color: colors.text,

                        backgroundColor:
                            colors.inputBackground,

                        borderColor:
                            colors.border,
                    },
                ]}
                value={surname}
                onChangeText={setSurname}
                placeholder="Apellidos"
                placeholderTextColor={
                    colors.secondaryText
                }
            />

            {/* NOTAS */}

            <Text
                style={[
                    styles.label,
                    {
                        color: colors.text,
                    },
                ]}
            >
                Notas
            </Text>

            <TextInput
                style={[
                    styles.input,
                    styles.notesInput,
                    {
                        color: colors.text,

                        backgroundColor:
                            colors.inputBackground,

                        borderColor:
                            colors.border,
                    },
                ]}
                value={notes}
                onChangeText={setNotes}
                placeholder="Notas opcionales..."
                placeholderTextColor={
                    colors.secondaryText
                }
                multiline
            />

            {/* ERROR */}

            {error !== "" && (
                <Text style={styles.error}>
                    {error}
                </Text>
            )}

            {/* ACCIONES */}

            <View style={styles.actions}>
                <Pressable
                    style={styles.saveButton}
                    onPress={handleSave}
                >
                    <Text
                        style={
                            styles.saveButtonText
                        }
                    >
                        {initialClient
                            ? "Guardar cambios"
                            : "Crear alumno"}
                    </Text>
                </Pressable>

                <Pressable
                    style={styles.cancelButton}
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
            padding: 16,
            borderWidth: 1,
            borderRadius: 12,
            marginTop: 14,
            marginBottom: 20,
        },

        title: {
            fontSize: 20,
            fontWeight: "700",
            marginBottom: 15,
        },

        label: {
            fontSize: 15,
            fontWeight: "600",
            marginTop: 10,
            marginBottom: 6,
        },

        input: {
            borderWidth: 1,
            borderRadius: 8,
            paddingHorizontal: 12,
            paddingVertical: 10,
            fontSize: 15,
        },

        notesInput: {
            minHeight: 90,
            textAlignVertical: "top",
        },

        error: {
            color: "#dc2626",
            marginTop: 12,
        },

        actions: {
            flexDirection: "row",
            gap: 10,
            marginTop: 18,
        },

        saveButton: {
            backgroundColor:
                "#2563eb",

            paddingVertical: 10,
            paddingHorizontal: 16,
            borderRadius: 8,
        },

        saveButtonText: {
            color: "#ffffff",
            fontWeight: "600",
        },

        cancelButton: {
            paddingVertical: 10,
            paddingHorizontal: 14,
        },

        cancelButtonText: {
            color: "#dc2626",
            fontWeight: "600",
        },
    });