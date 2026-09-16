import { useTheme } from "expo-router/react-navigation";
import { useRouter } from "expo-router";

import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { trainingClasses } from "@/data/mockData";

export default function ClassesScreen() {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.container}
    >
      <Text
        style={[
          styles.title,
          { color: colors.text },
        ]}
      >
        Mis clases
      </Text>

      {trainingClasses.map((trainingClass) => (
        <Pressable
          key={trainingClass.id}
          style={[
            styles.card,
            {
              borderColor: colors.border,
              backgroundColor: colors.card,
            },
          ]}
          onPress={() =>
            router.push({
              pathname: "/clases/[id]",
              params: {
                id: trainingClass.id.toString(),
              },
            })
          }
        >
          <Text
            style={[
              styles.className,
              { color: colors.text },
            ]}
          >
            {trainingClass.name}
          </Text>

          <Text
            style={[
              styles.info,
              { color: colors.text },
            ]}
          >
            {trainingClass.dayOfWeek}
          </Text>

          <Text
            style={[
              styles.info,
              { color: colors.text },
            ]}
          >
            {trainingClass.startTime} - {trainingClass.endTime}
          </Text>

          <View style={styles.footer}>
            <Text style={{ color: colors.text }}>
              {trainingClass.clientIds.length} alumnos
            </Text>

            <Text
              style={[
                styles.link,
                { color: colors.primary },
              ]}
            >
              Ver clase →
            </Text>
          </View>
        </Pressable>
      ))}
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
    padding: 18,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 16,
  },

  className: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },

  info: {
    fontSize: 16,
    marginBottom: 4,
  },

  footer: {
    marginTop: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  link: {
    fontWeight: "600",
  },
});