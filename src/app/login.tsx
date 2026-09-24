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

export default function LoginScreen() {
  const router = useRouter();

  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [errorMessage, setErrorMessage] =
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
  };

  async function signIn() {
    setErrorMessage("");

    if (!email.trim() || !password) {
      setErrorMessage(
        "Introduce el correo electrónico y la contraseña."
      );

      return;
    }

    setLoading(true);

    const { error } =
      await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

    setLoading(false);

    if (error) {
      console.log(
        "Error Supabase login:",
        error.message
      );

      setErrorMessage(
        translateAuthError(
          error.message
        )
      );

      return;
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
          Functional Trainer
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
          Inicia sesión para gestionar tus clases
          y alumnos.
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

        {/* LOGIN */}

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
          onPress={signIn}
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
              Iniciar sesión
            </Text>
          )}
        </Pressable>

        {/* REGISTRO */}

        <View
          style={
            styles.registerSection
          }
        >
          <Text
            style={[
              styles.registerText,
              {
                color:
                  colors.secondaryText,
              },
            ]}
          >
            ¿No tienes una cuenta?
          </Text>

          <Pressable
            onPress={() =>
              router.push("/registro")
            }
          >
            <Text
              style={[
                styles.registerLink,
                {
                  color:
                    colors.primary,
                },
              ]}
            >
              Crear cuenta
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

    registerSection: {
      alignItems: "center",
      marginTop: 24,
      gap: 6,
    },

    registerText: {
      fontSize: 14,
    },

    registerLink: {
      fontSize: 15,
      fontWeight: "700",
    },
  });