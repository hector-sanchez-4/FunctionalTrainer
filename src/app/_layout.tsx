import { TrainingSessionsProvider } from "@/context/TrainingSessionsContext";
import { Stack } from "expo-router";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "expo-router/react-navigation";
import * as SplashScreen from "expo-splash-screen";
import { SessionExercisesProvider } from "@/context/SessionExercisesContext";
import { ExerciseOverridesProvider } from "@/context/ExerciseOverridesContext";

import {
  ActivityIndicator,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";

import { AnimatedSplashOverlay } from "@/components/animated-icon";

import { AuthProvider, useAuth } from "@/context/AuthContext";
import { ClientsProvider } from "@/context/ClientsContext";
import { InjuriesProvider } from "@/context/InjuriesContext";
import { TrainingClassesProvider } from "@/context/TrainingClassesContext";
import { ExercisesProvider } from "@/context/ExercisesContext";

SplashScreen.preventAutoHideAsync();

/*
 * RootLayout solamente se encarga de colocar
 * todos los Providers de la aplicación.
 */
export default function RootLayout() {
  return (
    <AuthProvider>
      <ClientsProvider>
        <InjuriesProvider>
          <TrainingClassesProvider>
            <TrainingSessionsProvider>
              <ExercisesProvider>
                <SessionExercisesProvider>
                  <ExerciseOverridesProvider>
                    <RootNavigator />
                  </ExerciseOverridesProvider>
                </SessionExercisesProvider>
              </ExercisesProvider>
            </TrainingSessionsProvider>
          </TrainingClassesProvider>
        </InjuriesProvider>
      </ClientsProvider>
    </AuthProvider>
  );
}

/*
 * RootNavigator sí puede utilizar useAuth(),
 * porque se encuentra dentro de AuthProvider.
 */
function RootNavigator() {
  const colorScheme = useColorScheme();

  const {
    session,
    loading,
  } = useAuth();

  /*
   * Mientras Supabase comprueba si existe
   * una sesión guardada, no mostramos todavía
   * ni login ni la aplicación.
   *
   * Esto evita que aparezca el login durante
   * unas décimas antes de recuperar una sesión.
   */
  if (loading) {
    return (
      <View
        style={[
          styles.loadingContainer,
          {
            backgroundColor:
              colorScheme === "dark"
                ? "#121212"
                : "#f7f7f7",
          },
        ]}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ThemeProvider
      value={
        colorScheme === "dark"
          ? DarkTheme
          : DefaultTheme
      }
    >
      <AnimatedSplashOverlay />

      <Stack>
        {/* =================================
            USUARIO NO AUTENTICADO
        ================================= */}

        <Stack.Protected guard={!session}>
          <Stack.Screen
            name="login"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="registro"
            options={{
              title: "Crear cuenta",
            }}
          />
        </Stack.Protected>

        {/* =================================
            USUARIO AUTENTICADO
        ================================= */}

        <Stack.Protected guard={!!session}>
          <Stack.Screen
            name="index"
            options={{
              title: "Inicio",
            }}
          />

          {/* CLASES */}

          <Stack.Screen
            name="clases/index"
            options={{
              title: "Mis clases",
            }}
          />

          <Stack.Screen
            name="clases/[id]"
            options={{
              title: "Detalle de clase",
            }}
          />

          {/* ALUMNOS */}

          <Stack.Screen
            name="alumnos/index"
            options={{
              title: "Alumnos",
            }}
          />

          <Stack.Screen
            name="alumnos/[id]"
            options={{
              title: "Detalle del alumno",
            }}
          />

          {/* EJERCICIOS */}

          <Stack.Screen
            name="ejercicios/index"
            options={{
              title: "Ejercicios",
            }}
          />

          {/* SESIONES */}

          <Stack.Screen
            name="sesiones/[id]"
            options={{
              title: "Sesión",
            }}
          />

          <Stack.Screen
            name="sesiones/[id]/planificar"
            options={{
              title: "Planificar entrenamiento",
            }}
          />
        </Stack.Protected>
      </Stack>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});