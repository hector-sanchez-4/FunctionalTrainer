import { useRouter } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";

import { clients } from "../../data/mockData";

export default function ClientsScreen() {
  const router = useRouter();

  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const colors = {
    background: isDark ? "#121212" : "#f7f7f7",
    card: isDark ? "#1e1e1e" : "#ffffff",
    text: isDark ? "#ffffff" : "#111111",
    secondaryText: isDark ? "#bbbbbb" : "#555555",
    border: isDark ? "#333333" : "#dddddd",
  };

  return (
    <ScrollView
      style={{
        backgroundColor: colors.background,
      }}
      contentContainerStyle={styles.container}
    >
      <Text
        style={[
          styles.title,
          {
            color: colors.text,
          },
        ]}
      >
        Alumnos
      </Text>

      {clients.length === 0 ? (
        <Text
          style={[
            styles.emptyText,
            {
              color: colors.secondaryText,
            },
          ]}
        >
          No hay alumnos registrados.
        </Text>
      ) : (
        clients.map((client) => (
          <Pressable
            key={client.id}
            style={({ pressed }) => [
              styles.card,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
            onPress={() =>
              router.push({
                pathname: "/alumnos/[id]",
                params: {
                  id: client.id.toString(),
                },
              })
            }
          >
            <View style={styles.clientInfo}>
              <Text
                style={[
                  styles.clientName,
                  {
                    color: colors.text,
                  },
                ]}
              >
                {client.name} {client.surname}
              </Text>

              {client.notes && (
                <Text
                  numberOfLines={2}
                  style={[
                    styles.notes,
                    {
                      color: colors.secondaryText,
                    },
                  ]}
                >
                  {client.notes}
                </Text>
              )}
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
          </Pressable>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  card: {
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 12,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  clientInfo: {
    flex: 1,
  },

  clientName: {
    fontSize: 18,
    fontWeight: "600",
  },

  notes: {
    fontSize: 14,
    marginTop: 5,
    marginRight: 10,
  },

  arrow: {
    fontSize: 28,
    marginLeft: 10,
  },

  emptyText: {
    fontSize: 15,
  },
});