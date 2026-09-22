import {
  useEffect,
  useState,
} from "react";

import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
} from "react-native";

import { TrainingClass } from "../types/TrainingClass";

interface TrainingClassFormData {
  name: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
}

interface TrainingClassFormProps {
  initialTrainingClass?: TrainingClass;

  onSave: (
    data: TrainingClassFormData
  ) => void;

  onCancel: () => void;
}

export default function TrainingClassForm({
  initialTrainingClass,
  onSave,
  onCancel,
}: TrainingClassFormProps) {
  const colorScheme =
    useColorScheme();

  const isDark =
    colorScheme === "dark";

  const colors = {
    background:
      isDark
        ? "#1e1e1e"
        : "#ffffff",

    inputBackground:
      isDark
        ? "#292929"
        : "#f5f5f5",

    text:
      isDark
        ? "#ffffff"
        : "#111111",

    secondaryText:
      isDark
        ? "#bbbbbb"
        : "#555555",

    border:
      isDark
        ? "#444444"
        : "#dddddd",

    primary: "#2563eb",
  };

  const [name, setName] =
    useState("");

  const [
    dayOfWeek,
    setDayOfWeek,
  ] = useState("");

  const [
    startTime,
    setStartTime,
  ] = useState("");

  const [
    endTime,
    setEndTime,
  ] = useState("");

  const [error, setError] =
    useState("");

  useEffect(() => {
    if (initialTrainingClass) {
      setName(
        initialTrainingClass.name
      );

      setDayOfWeek(
        initialTrainingClass.dayOfWeek
      );

      setStartTime(
        initialTrainingClass.startTime
      );

      setEndTime(
        initialTrainingClass.endTime
      );
    } else {
      setName("");
      setDayOfWeek("");
      setStartTime("");
      setEndTime("");
    }

    setError("");
  }, [initialTrainingClass]);

  function handleSave() {
    if (name.trim() === "") {
      setError(
        "Introduce un nombre para la clase."
      );

      return;
    }

    if (dayOfWeek.trim() === "") {
      setError(
        "Introduce el día de la semana."
      );

      return;
    }

    if (startTime.trim() === "") {
      setError(
        "Introduce la hora de inicio."
      );

      return;
    }

    if (endTime.trim() === "") {
      setError(
        "Introduce la hora de finalización."
      );

      return;
    }

    onSave({
      name: name.trim(),

      dayOfWeek:
        dayOfWeek.trim(),

      startTime:
        startTime.trim(),

      endTime:
        endTime.trim(),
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
        {initialTrainingClass
          ? "Editar clase"
          : "Nueva clase"}
      </Text>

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
            backgroundColor:
              colors.inputBackground,
            borderColor:
              colors.border,
          },
        ]}
        value={name}
        onChangeText={setName}
        placeholder="Ej: Fuerza miércoles"
        placeholderTextColor={
          colors.secondaryText
        }
      />

      <Text
        style={[
          styles.label,
          { color: colors.text },
        ]}
      >
        Día de la semana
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
        value={dayOfWeek}
        onChangeText={setDayOfWeek}
        placeholder="Ej: Miércoles"
        placeholderTextColor={
          colors.secondaryText
        }
      />

      <Text
        style={[
          styles.label,
          { color: colors.text },
        ]}
      >
        Hora de inicio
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
        value={startTime}
        onChangeText={setStartTime}
        placeholder="09:00"
        placeholderTextColor={
          colors.secondaryText
        }
      />

      <Text
        style={[
          styles.label,
          { color: colors.text },
        ]}
      >
        Hora de finalización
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
        value={endTime}
        onChangeText={setEndTime}
        placeholder="10:00"
        placeholderTextColor={
          colors.secondaryText
        }
      />

      {error !== "" && (
        <Text style={styles.error}>
          {error}
        </Text>
      )}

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
            {initialTrainingClass
              ? "Guardar cambios"
              : "Crear clase"}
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