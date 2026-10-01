import {
  useEffect,
  useState,
} from "react";

import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
} from "react-native";

import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";

import type {
  TrainingClassFormData,
} from "../context/TrainingClassesContext";

import type {
  DayOfWeek,
  TrainingClass,
} from "../types/TrainingClass";

interface TrainingClassFormProps {
  initialTrainingClass?: TrainingClass;

  onSave: (
    data: TrainingClassFormData
  ) => void | Promise<void>;

  onCancel: () => void;
}

const daysOfWeek: {
  value: DayOfWeek;
  label: string;
}[] = [
  {
    value: "lunes",
    label: "Lunes",
  },
  {
    value: "martes",
    label: "Martes",
  },
  {
    value: "miércoles",
    label: "Miércoles",
  },
  {
    value: "jueves",
    label: "Jueves",
  },
  {
    value: "viernes",
    label: "Viernes",
  },
  {
    value: "sábado",
    label: "Sábado",
  },
  {
    value: "domingo",
    label: "Domingo",
  },
];

type OpenSelector =
  | "days"
  | null;

type ActiveTimePicker =
  | "start"
  | "end"
  | null;

function formatTime(
  date: Date
) {
  const hour =
    date
      .getHours()
      .toString()
      .padStart(2, "0");

  const minute =
    date
      .getMinutes()
      .toString()
      .padStart(2, "0");

  return `${hour}:${minute}`;
}

function timeToDate(
  time: string,
  defaultHour: number
) {
  const date =
    new Date();

  if (time !== "") {
    const [
      hour,
      minute,
    ] = time
      .split(":")
      .map(Number);

    date.setHours(
      hour,
      minute,
      0,
      0
    );
  } else {
    date.setHours(
      defaultHour,
      0,
      0,
      0
    );
  }

  return date;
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
    selectedDays,
    setSelectedDays,
  ] = useState<DayOfWeek[]>([]);

  const [
    startTime,
    setStartTime,
  ] = useState("");

  const [
    endTime,
    setEndTime,
  ] = useState("");

  const [
    openSelector,
    setOpenSelector,
  ] = useState<OpenSelector>(
    null
  );

  const [
    activeTimePicker,
    setActiveTimePicker,
  ] =
    useState<ActiveTimePicker>(
      null
    );

  const [error, setError] =
    useState("");

  useEffect(() => {
    if (initialTrainingClass) {
      setName(
        initialTrainingClass.name
      );

      setSelectedDays(
        Array.from(
          new Set(
            initialTrainingClass.schedules.map(
              (schedule) =>
                schedule.dayOfWeek
            )
          )
        )
      );

      const firstSchedule =
        initialTrainingClass
          .schedules[0];

      setStartTime(
        firstSchedule
          ? firstSchedule.startTime.slice(
              0,
              5
            )
          : ""
      );

      setEndTime(
        firstSchedule
          ? firstSchedule.endTime.slice(
              0,
              5
            )
          : ""
      );
    } else {
      setName("");

      setSelectedDays([]);

      setStartTime("");
      setEndTime("");
    }

    setOpenSelector(null);

    setActiveTimePicker(
      null
    );

    setError("");
  }, [initialTrainingClass]);

  function toggleSelector(
    selector: OpenSelector
  ) {
    setActiveTimePicker(
      null
    );

    setOpenSelector(
      (currentSelector) =>
        currentSelector ===
        selector
          ? null
          : selector
    );
  }

  function toggleDay(
    day: DayOfWeek
  ) {
    setSelectedDays(
      (currentDays) => {
        if (
          currentDays.includes(
            day
          )
        ) {
          return currentDays.filter(
            (currentDay) =>
              currentDay !== day
          );
        }

        return [
          ...currentDays,
          day,
        ];
      }
    );

    setError("");
  }

  function getSelectedDaysText() {
    if (
      selectedDays.length === 0
    ) {
      return "Seleccionar día o días";
    }

    return daysOfWeek
      .filter(
        (day) =>
          selectedDays.includes(
            day.value
          )
      )
      .map(
        (day) =>
          day.label
      )
      .join(", ");
  }

  function openTimePicker(
    picker: "start" | "end"
  ) {
    setOpenSelector(null);

    if (
      picker === "start" &&
      startTime === ""
    ) {
      setStartTime(
        "09:00"
      );
    }

    if (
      picker === "end" &&
      endTime === ""
    ) {
      setEndTime(
        "10:00"
      );
    }

    setActiveTimePicker(
      picker
    );

    setError("");
  }

  function handleTimeChange(
    event: DateTimePickerEvent,
    selectedDate?: Date
  ) {
    if (
      Platform.OS ===
      "android"
    ) {
      setActiveTimePicker(
        null
      );
    }

    if (
      event.type ===
        "dismissed" ||
      !selectedDate
    ) {
      return;
    }

    const selectedTime =
      formatTime(
        selectedDate
      );

    if (
      activeTimePicker ===
      "start"
    ) {
      setStartTime(
        selectedTime
      );
    }

    if (
      activeTimePicker ===
      "end"
    ) {
      setEndTime(
        selectedTime
      );
    }

    setError("");
  }

  async function handleSave() {
    if (name.trim() === "") {
      setError(
        "Introduce un nombre para la clase."
      );

      return;
    }

    if (
      selectedDays.length === 0
    ) {
      setError(
        "Selecciona al menos un día de la semana."
      );

      return;
    }

    if (
      startTime === ""
    ) {
      setError(
        "Selecciona la hora de inicio."
      );

      return;
    }

    if (
      endTime === ""
    ) {
      setError(
        "Selecciona la hora de finalización."
      );

      return;
    }

    if (
      endTime <= startTime
    ) {
      setError(
        "La hora de finalización debe ser posterior a la hora de inicio."
      );

      return;
    }

    const orderedDays =
      daysOfWeek
        .filter(
          (day) =>
            selectedDays.includes(
              day.value
            )
        )
        .map(
          (day) =>
            day.value
        );

    setError("");

    await onSave({
      name:
        name.trim(),

      daysOfWeek:
        orderedDays,

      startTime,

      endTime,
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
            color:
              colors.text,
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
          {
            color:
              colors.text,
          },
        ]}
      >
        Nombre
      </Text>

      <TextInput
        style={[
          styles.input,
          {
            color:
              colors.text,

            backgroundColor:
              colors.inputBackground,

            borderColor:
              colors.border,
          },
        ]}
        value={name}
        onChangeText={
          setName
        }
        placeholder="Ej: Fuerza"
        placeholderTextColor={
          colors.secondaryText
        }
      />

      <Text
        style={[
          styles.label,
          {
            color:
              colors.text,
          },
        ]}
      >
        Días de la semana
      </Text>

      <Pressable
        style={[
          styles.selector,
          {
            backgroundColor:
              colors.inputBackground,

            borderColor:
              openSelector ===
                "days"
                ? colors.primary
                : colors.border,
          },
        ]}
        onPress={() =>
          toggleSelector(
            "days"
          )
        }
      >
        <Text
          style={{
            color:
              selectedDays.length >
              0
                ? colors.text
                : colors.secondaryText,
          }}
        >
          {
            getSelectedDaysText()
          }
        </Text>

        <Text
          style={{
            color:
              colors.secondaryText,
          }}
        >
          {openSelector ===
            "days"
            ? "▲"
            : "▼"}
        </Text>
      </Pressable>

      {openSelector ===
        "days" && (
        <View
          style={[
            styles.daysContainer,
            {
              borderColor:
                colors.border,

              backgroundColor:
                colors.inputBackground,
            },
          ]}
        >
          {daysOfWeek.map(
            (day) => {
              const selected =
                selectedDays.includes(
                  day.value
                );

              return (
                <Pressable
                  key={
                    day.value
                  }
                  style={[
                    styles.dayOption,
                    {
                      borderColor:
                        selected
                          ? colors.primary
                          : colors.border,

                      backgroundColor:
                        selected
                          ? colors.primary
                          : colors.background,
                    },
                  ]}
                  onPress={() =>
                    toggleDay(
                      day.value
                    )
                  }
                >
                  <Text
                    style={{
                      color:
                        selected
                          ? "#ffffff"
                          : colors.text,

                      fontWeight:
                        selected
                          ? "600"
                          : "400",
                    }}
                  >
                    {selected
                      ? "✓ "
                      : ""}
                    {day.label}
                  </Text>
                </Pressable>
              );
            }
          )}
        </View>
      )}

      <Text
        style={[
          styles.label,
          {
            color:
              colors.text,
          },
        ]}
      >
        Hora de inicio
      </Text>

      <Pressable
        style={[
          styles.timeButton,
          {
            backgroundColor:
              colors.inputBackground,

            borderColor:
              activeTimePicker ===
                "start"
                ? colors.primary
                : colors.border,
          },
        ]}
        onPress={() =>
          openTimePicker(
            "start"
          )
        }
      >
        <Text
          style={[
            styles.timeButtonText,
            {
              color:
                startTime !== ""
                  ? colors.text
                  : colors.secondaryText,
            },
          ]}
        >
          {startTime !== ""
            ? startTime
            : "Seleccionar hora"}
        </Text>

        <Text
          style={{
            color:
              colors.secondaryText,
          }}
        >
          ▼
        </Text>
      </Pressable>

      {activeTimePicker ===
        "start" && (
        <View
          style={[
            styles.timePickerContainer,
            {
              backgroundColor:
                colors.inputBackground,

              borderColor:
                colors.border,
            },
          ]}
        >
          <DateTimePicker
            value={timeToDate(
              startTime,
              9
            )}
            mode="time"
            display="spinner"
            is24Hour={true}
            onChange={
              handleTimeChange
            }
          />

          {Platform.OS ===
            "ios" && (
            <Pressable
              style={
                styles.closePickerButton
              }
              onPress={() =>
                setActiveTimePicker(
                  null
                )
              }
            >
              <Text
                style={
                  styles.closePickerButtonText
                }
              >
                Aceptar
              </Text>
            </Pressable>
          )}
        </View>
      )}

      <Text
        style={[
          styles.label,
          {
            color:
              colors.text,
          },
        ]}
      >
        Hora de finalización
      </Text>

      <Pressable
        style={[
          styles.timeButton,
          {
            backgroundColor:
              colors.inputBackground,

            borderColor:
              activeTimePicker ===
                "end"
                ? colors.primary
                : colors.border,
          },
        ]}
        onPress={() =>
          openTimePicker(
            "end"
          )
        }
      >
        <Text
          style={[
            styles.timeButtonText,
            {
              color:
                endTime !== ""
                  ? colors.text
                  : colors.secondaryText,
            },
          ]}
        >
          {endTime !== ""
            ? endTime
            : "Seleccionar hora"}
        </Text>

        <Text
          style={{
            color:
              colors.secondaryText,
          }}
        >
          ▼
        </Text>
      </Pressable>

      {activeTimePicker ===
        "end" && (
        <View
          style={[
            styles.timePickerContainer,
            {
              backgroundColor:
                colors.inputBackground,

              borderColor:
                colors.border,
            },
          ]}
        >
          <DateTimePicker
            value={timeToDate(
              endTime,
              10
            )}
            mode="time"
            display="spinner"
            is24Hour={true}
            onChange={
              handleTimeChange
            }
          />

          {Platform.OS ===
            "ios" && (
            <Pressable
              style={
                styles.closePickerButton
              }
              onPress={() =>
                setActiveTimePicker(
                  null
                )
              }
            >
              <Text
                style={
                  styles.closePickerButtonText
                }
              >
                Aceptar
              </Text>
            </Pressable>
          )}
        </View>
      )}

      {error !== "" && (
        <Text
          style={
            styles.error
          }
        >
          {error}
        </Text>
      )}

      <View
        style={
          styles.actions
        }
      >
        <Pressable
          style={
            styles.saveButton
          }
          onPress={
            handleSave
          }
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
          style={
            styles.cancelButton
          }
          onPress={
            onCancel
          }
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

    selector: {
      borderWidth: 1,
      borderRadius: 8,
      minHeight: 44,
      paddingHorizontal: 12,
      paddingVertical: 10,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 10,
    },

    daysContainer: {
      borderWidth: 1,
      borderRadius: 8,
      padding: 8,
      marginTop: 5,
      gap: 6,
    },

    dayOption: {
      borderWidth: 1,
      borderRadius: 7,
      paddingVertical: 9,
      paddingHorizontal: 12,
    },

    timeButton: {
      borderWidth: 1,
      borderRadius: 8,
      minHeight: 46,
      paddingHorizontal: 12,
      paddingVertical: 11,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },

    timeButtonText: {
      fontSize: 16,
      fontWeight: "500",
    },

    timePickerContainer: {
      marginTop: 6,
      padding: 8,
      borderWidth: 1,
      borderRadius: 10,
    },

    closePickerButton: {
      backgroundColor:
        "#2563eb",
      paddingVertical: 9,
      borderRadius: 8,
      alignItems: "center",
      marginTop: 5,
    },

    closePickerButtonText: {
      color: "#ffffff",
      fontWeight: "600",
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