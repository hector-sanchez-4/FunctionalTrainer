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

const hours =
  Array.from(
    {
      length: 24,
    },
    (_, index) =>
      index
        .toString()
        .padStart(2, "0")
  );

const minutes =
  Array.from(
    {
      length: 60,
    },
    (_, index) =>
      index
        .toString()
        .padStart(2, "0")
  );

type OpenSelector =
  | "days"
  | "startHour"
  | "startMinute"
  | "endHour"
  | "endMinute"
  | null;

function splitTime(
  time?: string
) {
  if (!time) {
    return {
      hour: "",
      minute: "",
    };
  }

  const [
    hour = "",
    minute = "",
  ] = time
    .slice(0, 5)
    .split(":");

  return {
    hour,
    minute,
  };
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
    startHour,
    setStartHour,
  ] = useState("");

  const [
    startMinute,
    setStartMinute,
  ] = useState("");

  const [
    endHour,
    setEndHour,
  ] = useState("");

  const [
    endMinute,
    setEndMinute,
  ] = useState("");

  const [
    openSelector,
    setOpenSelector,
  ] = useState<OpenSelector>(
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

      const start =
        splitTime(
          firstSchedule?.startTime
        );

      const end =
        splitTime(
          firstSchedule?.endTime
        );

      setStartHour(
        start.hour
      );

      setStartMinute(
        start.minute
      );

      setEndHour(
        end.hour
      );

      setEndMinute(
        end.minute
      );
    } else {
      setName("");

      setSelectedDays([]);

      setStartHour("");
      setStartMinute("");

      setEndHour("");
      setEndMinute("");
    }

    setOpenSelector(null);
    setError("");
  }, [initialTrainingClass]);

  function toggleSelector(
    selector: OpenSelector
  ) {
    setOpenSelector(
      (currentSelector) =>
        currentSelector === selector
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
      startHour === "" ||
      startMinute === ""
    ) {
      setError(
        "Selecciona la hora de inicio."
      );

      return;
    }

    if (
      endHour === "" ||
      endMinute === ""
    ) {
      setError(
        "Selecciona la hora de finalización."
      );

      return;
    }

    const startTime =
      `${startHour}:${startMinute}`;

    const endTime =
      `${endHour}:${endMinute}`;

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
              selectedDays.length > 0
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

      <View
        style={
          styles.timeRow
        }
      >
        <View
          style={
            styles.timeSelectorContainer
          }
        >
          <Pressable
            style={[
              styles.timeSelector,
              {
                backgroundColor:
                  colors.inputBackground,

                borderColor:
                  openSelector ===
                    "startHour"
                    ? colors.primary
                    : colors.border,
              },
            ]}
            onPress={() =>
              toggleSelector(
                "startHour"
              )
            }
          >
            <Text
              style={{
                color:
                  startHour
                    ? colors.text
                    : colors.secondaryText,
              }}
            >
              {startHour ||
                "Hora"}
            </Text>
          </Pressable>
        </View>

        <Text
          style={[
            styles.timeSeparator,
            {
              color:
                colors.text,
            },
          ]}
        >
          :
        </Text>

        <View
          style={
            styles.timeSelectorContainer
          }
        >
          <Pressable
            style={[
              styles.timeSelector,
              {
                backgroundColor:
                  colors.inputBackground,

                borderColor:
                  openSelector ===
                    "startMinute"
                    ? colors.primary
                    : colors.border,
              },
            ]}
            onPress={() =>
              toggleSelector(
                "startMinute"
              )
            }
          >
            <Text
              style={{
                color:
                  startMinute
                    ? colors.text
                    : colors.secondaryText,
              }}
            >
              {startMinute ||
                "Min"}
            </Text>
          </Pressable>
        </View>
      </View>

      {openSelector ===
        "startHour" && (
        <View
          style={
            styles.optionsGrid
          }
        >
          {hours.map(
            (hour) => (
              <Pressable
                key={hour}
                style={[
                  styles.numberOption,
                  {
                    borderColor:
                      startHour ===
                        hour
                        ? colors.primary
                        : colors.border,

                    backgroundColor:
                      startHour ===
                        hour
                        ? colors.primary
                        : colors.inputBackground,
                  },
                ]}
                onPress={() => {
                  setStartHour(
                    hour
                  );

                  setOpenSelector(
                    null
                  );
                }}
              >
                <Text
                  style={{
                    color:
                      startHour ===
                        hour
                        ? "#ffffff"
                        : colors.text,
                  }}
                >
                  {hour}
                </Text>
              </Pressable>
            )
          )}
        </View>
      )}

      {openSelector ===
        "startMinute" && (
        <View
          style={
            styles.optionsGrid
          }
        >
          {minutes.map(
            (minute) => (
              <Pressable
                key={minute}
                style={[
                  styles.numberOption,
                  {
                    borderColor:
                      startMinute ===
                        minute
                        ? colors.primary
                        : colors.border,

                    backgroundColor:
                      startMinute ===
                        minute
                        ? colors.primary
                        : colors.inputBackground,
                  },
                ]}
                onPress={() => {
                  setStartMinute(
                    minute
                  );

                  setOpenSelector(
                    null
                  );
                }}
              >
                <Text
                  style={{
                    color:
                      startMinute ===
                        minute
                        ? "#ffffff"
                        : colors.text,
                  }}
                >
                  {minute}
                </Text>
              </Pressable>
            )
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

      <View
        style={
          styles.timeRow
        }
      >
        <View
          style={
            styles.timeSelectorContainer
          }
        >
          <Pressable
            style={[
              styles.timeSelector,
              {
                backgroundColor:
                  colors.inputBackground,

                borderColor:
                  openSelector ===
                    "endHour"
                    ? colors.primary
                    : colors.border,
              },
            ]}
            onPress={() =>
              toggleSelector(
                "endHour"
              )
            }
          >
            <Text
              style={{
                color:
                  endHour
                    ? colors.text
                    : colors.secondaryText,
              }}
            >
              {endHour ||
                "Hora"}
            </Text>
          </Pressable>
        </View>

        <Text
          style={[
            styles.timeSeparator,
            {
              color:
                colors.text,
            },
          ]}
        >
          :
        </Text>

        <View
          style={
            styles.timeSelectorContainer
          }
        >
          <Pressable
            style={[
              styles.timeSelector,
              {
                backgroundColor:
                  colors.inputBackground,

                borderColor:
                  openSelector ===
                    "endMinute"
                    ? colors.primary
                    : colors.border,
              },
            ]}
            onPress={() =>
              toggleSelector(
                "endMinute"
              )
            }
          >
            <Text
              style={{
                color:
                  endMinute
                    ? colors.text
                    : colors.secondaryText,
              }}
            >
              {endMinute ||
                "Min"}
            </Text>
          </Pressable>
        </View>
      </View>

      {openSelector ===
        "endHour" && (
        <View
          style={
            styles.optionsGrid
          }
        >
          {hours.map(
            (hour) => (
              <Pressable
                key={hour}
                style={[
                  styles.numberOption,
                  {
                    borderColor:
                      endHour ===
                        hour
                        ? colors.primary
                        : colors.border,

                    backgroundColor:
                      endHour ===
                        hour
                        ? colors.primary
                        : colors.inputBackground,
                  },
                ]}
                onPress={() => {
                  setEndHour(
                    hour
                  );

                  setOpenSelector(
                    null
                  );
                }}
              >
                <Text
                  style={{
                    color:
                      endHour ===
                        hour
                        ? "#ffffff"
                        : colors.text,
                  }}
                >
                  {hour}
                </Text>
              </Pressable>
            )
          )}
        </View>
      )}

      {openSelector ===
        "endMinute" && (
        <View
          style={
            styles.optionsGrid
          }
        >
          {minutes.map(
            (minute) => (
              <Pressable
                key={minute}
                style={[
                  styles.numberOption,
                  {
                    borderColor:
                      endMinute ===
                        minute
                        ? colors.primary
                        : colors.border,

                    backgroundColor:
                      endMinute ===
                        minute
                        ? colors.primary
                        : colors.inputBackground,
                  },
                ]}
                onPress={() => {
                  setEndMinute(
                    minute
                  );

                  setOpenSelector(
                    null
                  );
                }}
              >
                <Text
                  style={{
                    color:
                      endMinute ===
                        minute
                        ? "#ffffff"
                        : colors.text,
                  }}
                >
                  {minute}
                </Text>
              </Pressable>
            )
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

    timeRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },

    timeSelectorContainer: {
      flex: 1,
    },

    timeSelector: {
      borderWidth: 1,
      borderRadius: 8,
      paddingVertical: 11,
      paddingHorizontal: 12,
      alignItems: "center",
    },

    timeSeparator: {
      fontSize: 22,
      fontWeight: "600",
    },

    optionsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 6,
      marginTop: 7,
      marginBottom: 5,
    },

    numberOption: {
      width: 45,
      paddingVertical: 8,
      borderWidth: 1,
      borderRadius: 7,
      alignItems: "center",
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