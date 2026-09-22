import { Stack } from "expo-router";
import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router/react-navigation";
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';
import { ClientsProvider } from "../context/ClientsContext";

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { InjuriesProvider } from "@/context/InjuriesContext";
import { TrainingClassesProvider } from "@/context/TrainingClassesContext";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <ClientsProvider>
      <InjuriesProvider>
        <TrainingClassesProvider>
          <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
            <AnimatedSplashOverlay />

            <Stack>
              <Stack.Screen
                name="index"
                options={{
                  title: "Inicio",
                }}
              />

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

              <Stack.Screen
                name="sesiones/[id]/planificar"
                options={{
                  title: "Planificar entrenamiento",
                }}
              />
            </Stack>
          </ThemeProvider>
        </TrainingClassesProvider>
      </InjuriesProvider>
    </ClientsProvider>
  );
}
