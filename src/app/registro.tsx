import { useRouter } from "expo-router";
import { useState } from "react";

import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    useColorScheme,
    View,
} from "react-native";

import { supabase } from "../lib/supabase";
import { translateAuthError } from "../utils/authMessages";

export default function RegisterScreen() {
    const router = useRouter();

    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";

    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const [repeatPassword, setRepeatPassword] =
        useState("");

    const [errorMessage, setErrorMessage] =
        useState("");

    const [successMessage, setSuccessMessage] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const colors = {
        background: isDark
            ? "#121212"
            : "#f7f7f7",

        card: isDark
            ? "#1e1e1e"
            : "#ffffff",

        input: isDark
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

        errorBackground: isDark
            ? "#3b1717"
            : "#fee2e2",

        errorBorder: "#dc2626",

        errorText: isDark
            ? "#fecaca"
            : "#991b1b",

        successBackground: isDark
            ? "#12301f"
            : "#dcfce7",

        successBorder: "#16a34a",

        successText: isDark
            ? "#bbf7d0"
            : "#166534",
    };

    async function signUp() {
        setErrorMessage("");
        setSuccessMessage("");

        const cleanEmail = email.trim();

        // CAMPOS VACÍOS
        if (
            !cleanEmail ||
            !password ||
            !repeatPassword
        ) {
            setErrorMessage(
                "Completa todos los campos."
            );
            return;
        }

        // FORMATO DEL CORREO
        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(cleanEmail)) {
            setErrorMessage(
                "Introduce un correo electrónico válido."
            );
            return;
        }

        // CONTRASEÑA DEMASIADO CORTA
        if (password.length < 6) {
            setErrorMessage(
                "La contraseña debe tener al menos 6 caracteres."
            );
            return;
        }

        // CONTRASEÑAS DIFERENTES
        if (password !== repeatPassword) {
            setErrorMessage(
                "Las contraseñas no coinciden."
            );
            return;
        }

        setLoading(true);

        const { data, error } =
            await supabase.auth.signUp({
                email: cleanEmail,
                password,
            });

        setLoading(false);

        if (error) {
            console.log(
                "Error Supabase registro:",
                error.message
            );

            setErrorMessage(
                translateAuthError(
                    error.message
                )
            );

            return;
        }

        /*
         * Con Confirm Email activado,
         * Supabase puede ocultar intencionadamente
         * si este correo ya estaba registrado.
         */
        if (!data.session) {
            setSuccessMessage(
                "Si el registro es válido, recibirás un correo de confirmación. Si ya tenías una cuenta con este correo, vuelve a iniciar sesión."
            );

            setPassword("");
            setRepeatPassword("");
        }
    }

    return (
        <View
            style={[
                styles.container,
                {
                    backgroundColor:
                        colors.background,
                },
            ]}
        >
            <View
                style={[
                    styles.card,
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
                    Crear cuenta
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
                    Crea tu cuenta de entrenador para empezar
                    a utilizar Functional Trainer.
                </Text>

                {/* CORREO */}

                <Text
                    style={[
                        styles.label,
                        {
                            color: colors.text,
                        },
                    ]}
                >
                    Correo electrónico
                </Text>

                <TextInput
                    style={[
                        styles.input,
                        {
                            backgroundColor:
                                colors.input,

                            borderColor:
                                colors.border,

                            color: colors.text,
                        },
                    ]}
                    value={email}
                    onChangeText={setEmail}
                    placeholder="correo@ejemplo.com"
                    placeholderTextColor={
                        colors.secondaryText
                    }
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                />

                {/* CONTRASEÑA */}

                <Text
                    style={[
                        styles.label,
                        {
                            color: colors.text,
                        },
                    ]}
                >
                    Contraseña
                </Text>

                <TextInput
                    style={[
                        styles.input,
                        {
                            backgroundColor:
                                colors.input,

                            borderColor:
                                colors.border,

                            color: colors.text,
                        },
                    ]}
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Contraseña"
                    placeholderTextColor={
                        colors.secondaryText
                    }
                    secureTextEntry
                />

                {/* REPETIR CONTRASEÑA */}

                <Text
                    style={[
                        styles.label,
                        {
                            color: colors.text,
                        },
                    ]}
                >
                    Repetir contraseña
                </Text>

                <TextInput
                    style={[
                        styles.input,
                        {
                            backgroundColor:
                                colors.input,

                            borderColor:
                                colors.border,

                            color: colors.text,
                        },
                    ]}
                    value={repeatPassword}
                    onChangeText={
                        setRepeatPassword
                    }
                    placeholder="Repite la contraseña"
                    placeholderTextColor={
                        colors.secondaryText
                    }
                    secureTextEntry
                />

                {/* ERROR */}

                {errorMessage !== "" && (
                    <View
                        style={[
                            styles.messageBox,
                            {
                                backgroundColor:
                                    colors.errorBackground,

                                borderColor:
                                    colors.errorBorder,
                            },
                        ]}
                    >
                        <Text
                            style={[
                                styles.messageText,
                                {
                                    color:
                                        colors.errorText,
                                },
                            ]}
                        >
                            ⚠ {errorMessage}
                        </Text>
                    </View>
                )}

                {/* ÉXITO */}

                {successMessage !== "" && (
                    <View
                        style={[
                            styles.messageBox,
                            {
                                backgroundColor:
                                    colors.successBackground,

                                borderColor:
                                    colors.successBorder,
                            },
                        ]}
                    >
                        <Text
                            style={[
                                styles.messageText,
                                {
                                    color:
                                        colors.successText,
                                },
                            ]}
                        >
                            ✓ {successMessage}
                        </Text>
                    </View>
                )}

                {/* CREAR CUENTA */}

                <Pressable
                    style={({ pressed }) => [
                        styles.primaryButton,
                        {
                            backgroundColor:
                                colors.primary,

                            opacity:
                                pressed || loading
                                    ? 0.7
                                    : 1,
                        },
                    ]}
                    disabled={loading}
                    onPress={signUp}
                >
                    {loading ? (
                        <ActivityIndicator
                            color="#ffffff"
                        />
                    ) : (
                        <Text
                            style={
                                styles.primaryButtonText
                            }
                        >
                            Crear cuenta
                        </Text>
                    )}
                </Pressable>

                {/* VOLVER */}

                <View
                    style={
                        styles.loginSection
                    }
                >
                    <Text
                        style={[
                            styles.loginText,
                            {
                                color:
                                    colors.secondaryText,
                            },
                        ]}
                    >
                        ¿Ya tienes una cuenta?
                    </Text>

                    <Pressable
                        onPress={() =>
                            router.replace("/login")
                        }
                    >
                        <Text
                            style={[
                                styles.loginLink,
                                {
                                    color:
                                        colors.primary,
                                },
                            ]}
                        >
                            Iniciar sesión
                        </Text>
                    </Pressable>
                </View>
            </View>
        </View>
    );
}

const styles =
    StyleSheet.create({
        container: {
            flex: 1,
            justifyContent: "center",
            padding: 20,
        },

        card: {
            borderWidth: 1,
            borderRadius: 14,
            padding: 22,
        },

        title: {
            fontSize: 28,
            fontWeight: "bold",
        },

        subtitle: {
            fontSize: 14,
            lineHeight: 20,
            marginTop: 6,
            marginBottom: 25,
        },

        label: {
            fontSize: 14,
            fontWeight: "600",
            marginBottom: 7,
        },

        input: {
            borderWidth: 1,
            borderRadius: 10,
            paddingHorizontal: 14,
            paddingVertical: 12,
            fontSize: 16,
            marginBottom: 16,
        },

        messageBox: {
            borderWidth: 1,
            borderRadius: 10,
            padding: 12,
            marginBottom: 16,
        },

        messageText: {
            fontSize: 14,
            lineHeight: 20,
            fontWeight: "500",
        },

        primaryButton: {
            borderRadius: 10,
            paddingVertical: 14,
            alignItems: "center",
            marginTop: 5,
        },

        primaryButtonText: {
            color: "#ffffff",
            fontSize: 16,
            fontWeight: "600",
        },

        loginSection: {
            alignItems: "center",
            marginTop: 24,
            gap: 6,
        },

        loginText: {
            fontSize: 14,
        },

        loginLink: {
            fontSize: 15,
            fontWeight: "700",
        },
    });