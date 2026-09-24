import { useRouter } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";

import { supabase } from "../lib/supabase";

export default function HomeScreen() {


  const router = useRouter();

  /**
   * Funcion cerrar sesion
   */
  async function signOut() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.log(
        "Error al cerrar sesión:",
        error.message
      );
    }
  }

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

  return (
    <ScrollView
      style={{
        backgroundColor: colors.background,
      }}
      contentContainerStyle={styles.container}
    >
      {/* CABECERA */}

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
            color: colors.secondaryText,
          },
        ]}
      >
        Gestión de clases y entrenamientos
      </Text>

      {/* CLASES */}

      <Pressable
        style={({ pressed }) => [
          styles.card,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            opacity: pressed ? 0.7 : 1,
          },
        ]}
        onPress={() => router.push("/clases")}
      >
        <View style={styles.cardContent}>
          <View>
            <Text
              style={[
                styles.cardTitle,
                {
                  color: colors.text,
                },
              ]}
            >
              Clases
            </Text>

            <Text
              style={[
                styles.cardDescription,
                {
                  color: colors.secondaryText,
                },
              ]}
            >
              Consulta las clases y planifica sesiones.
            </Text>
          </View>

          <Text
            style={[
              styles.arrow,
              {
                color: colors.secondaryText,
              },
            ]}
          >
            ›
          </Text>
        </View>
      </Pressable>

      {/* ALUMNOS */}

      <Pressable
        style={({ pressed }) => [
          styles.card,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            opacity: pressed ? 0.7 : 1,
          },
        ]}
        onPress={() => router.push("/alumnos")}
      >
        <View style={styles.cardContent}>
          <View>
            <Text
              style={[
                styles.cardTitle,
                {
                  color: colors.text,
                },
              ]}
            >
              Alumnos
            </Text>

            <Text
              style={[
                styles.cardDescription,
                {
                  color: colors.secondaryText,
                },
              ]}
            >
              Consulta notas, lesiones y limitaciones.
            </Text>
          </View>

          <Text
            style={[
              styles.arrow,
              {
                color: colors.secondaryText,
              },
            ]}
          >
            ›
          </Text>
        </View>
      </Pressable>

      {/* EJERCICIOS */}

      <Pressable
        style={({ pressed }) => [
          styles.card,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            opacity: pressed ? 0.7 : 1,
          },
        ]}
        onPress={() => router.push("/ejercicios")}
      >
        <View style={styles.cardContent}>
          <View>
            <Text
              style={[
                styles.cardTitle,
                {
                  color: colors.text,
                },
              ]}
            >
              Ejercicios
            </Text>

            <Text
              style={[
                styles.cardDescription,
                {
                  color: colors.secondaryText,
                },
              ]}
            >
              Consulta el catálogo de ejercicios.
            </Text>
          </View>

          <Text
            style={[
              styles.arrow,
              {
                color: colors.secondaryText,
              },
            ]}
          >
            ›
          </Text>
        </View>
      </Pressable>
      <Pressable
        style={({ pressed }) => [
          styles.logoutButton,
          {
            borderColor: colors.border,
            backgroundColor: colors.card,
            opacity: pressed ? 0.7 : 1,
          },
        ]}
        onPress={signOut}
      >
        <Text
          style={[
            styles.logoutText,
            {
              color: colors.text,
            },
          ]}
        >
          Cerrar sesión
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
  },

  subtitle: {
    fontSize: 16,
    marginTop: 6,
    marginBottom: 30,
  },

  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 18,
    marginBottom: 14,
  },

  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
  },

  cardDescription: {
    fontSize: 14,
    marginTop: 5,
    maxWidth: 280,
  },

  arrow: {
    fontSize: 30,
    marginLeft: 15,
  },

  logoutButton: {
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: "center",
    marginTop: 20,
  },

  logoutText: {
    fontSize: 15,
    fontWeight: "600",
  },
});