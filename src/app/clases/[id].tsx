import { StyleSheet, Text, View } from "react-native";

export default function ClassDetailScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Detalle de la clase
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
});