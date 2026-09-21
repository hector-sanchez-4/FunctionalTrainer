/**
 * Ficha del alumno
 */
import { useState } from "react";
import { useLocalSearchParams } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
} from "react-native";

import InjuryForm from "../../components/InjuryForm";
import { injuries } from "../../data/mockData";
import { useClients } from "../../context/ClientsContext";
import { Injury } from "../../types/Injury";



export default function ClientDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const {clients} = useClients();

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

  // El id llega desde la ruta como texto.
  const clientId = Number(id);

  /*
   * Guardamos las lesiones de este alumno en estado local
   * para poder añadir, editar y eliminar lesiones.
   */
  const [localInjuries, setLocalInjuries] =
    useState<Injury[]>(() =>
      injuries.filter(
        (injury) => injury.clientId === clientId
      )
    );

  /*
   * Controla si está abierto el formulario
   * para añadir una nueva lesión.
   */
  const [isAddingInjury, setIsAddingInjury] =
    useState(false);

  /*
   * Notas actuales del alumno
   */
  const [localNotes, setLocalNotes] =
    useState(() => {
      const currentClient = clients.find(
        (client) => client.id === clientId
      );

      return currentClient?.notes ?? "";
    });

  /*
   * Controla si estamos editando las notas.
   */
  const [isEditingNotes, setIsEditingNotes] =
    useState(false);

  /*
   * Contenido temporal mientras editamos.
   */
  const [editNotes, setEditNotes] =
    useState(localNotes);

  /*
   * Guarda el id de la lesión que estamos editando.
   *
   * null significa que no estamos editando ninguna.
   */
  const [editingInjuryId, setEditingInjuryId] =
    useState<number | null>(null);

  // Buscamos al alumno correspondiente.
  const client = clients.find(
    (client) => client.id === clientId
  );

  // Si no existe el alumno mostramos un mensaje.
  if (!client) {
    return (
      <View
        style={[
          styles.errorContainer,
          {
            backgroundColor: colors.background,
          },
        ]}
      >
        <Text style={{ color: colors.text }}>
          No se ha encontrado el alumno.
        </Text>
      </View>
    );
  }

  /*
   * Añade una nueva lesión al estado local.
   */
  function addInjury(data: {
    name: string;
    description?: string;
    affectedMuscles: string[];
    affectedJoints: string[];
  }) {
    /*
     * Generamos un id temporal.
     *
     * Cuando utilicemos Supabase,
     * el id vendrá de la base de datos.
     */
    const newId =
      Math.max(
        0,
        ...injuries.map((injury) => injury.id),
        ...localInjuries.map((injury) => injury.id)
      ) + 1;

    const newInjury: Injury = {
      id: newId,
      clientId: clientId,
      name: data.name,
      description: data.description,
      muscles: data.affectedMuscles,
      joints: data.affectedJoints,
    };

    setLocalInjuries((currentInjuries) => [
      ...currentInjuries,
      newInjury,
    ]);

    setIsAddingInjury(false);
  }

  /*
   * Actualiza una lesión existente.
   */
  function updateInjury(
    injuryId: number,
    data: {
      name: string;
      description?: string;
      affectedMuscles: string[];
      affectedJoints: string[];
    }
  ) {
    setLocalInjuries((currentInjuries) =>
      currentInjuries.map((injury) => {
        if (injury.id !== injuryId) {
          return injury;
        }

        return {
          ...injury,
          name: data.name,
          description: data.description,
          affectedMuscles: data.affectedMuscles,
          affectedJoints: data.affectedJoints,
        };
      })
    );

    setEditingInjuryId(null);
  }

  /*
   * Elimina una lesión.
   */
  function removeInjury(injuryId: number) {
    setLocalInjuries((currentInjuries) =>
      currentInjuries.filter(
        (injury) => injury.id !== injuryId
      )
    );

    /*
     * Si estábamos editando esa misma lesión,
     * cerramos también el formulario.
     */
    if (editingInjuryId === injuryId) {
      setEditingInjuryId(null);
    }
  }

  /*
 * Comienza la edición de las notas.
 */
  function startEditingNotes() {
    setEditNotes(localNotes);
    setIsEditingNotes(true);
  }

  /*
   * Guarda las notas.
   */
  function saveNotes() {
    setLocalNotes(editNotes.trim());
    setIsEditingNotes(false);
  }

  /*
   * Cancela la edición.
   */
  function cancelEditingNotes() {
    setEditNotes(localNotes);
    setIsEditingNotes(false);
  }

  return (
    <ScrollView
      style={{
        backgroundColor: colors.background,
      }}
      contentContainerStyle={styles.container}
    >
      {/* ================================
          INFORMACIÓN DEL ALUMNO
      ================================= */}

      <Text
        style={[
          styles.title,
          {
            color: colors.text,
          },
        ]}
      >
        {client.name} {client.surname}
      </Text>

      {/* ================================
          NOTAS
      ================================= */}

      <Text
  style={[
    styles.sectionTitle,
    {
      color: colors.text,
    },
  ]}
>
  Notas
</Text>

<View
  style={[
    styles.card,
    {
      backgroundColor: colors.card,
      borderColor: colors.border,
    },
  ]}
>
  {isEditingNotes ? (
    <>
      <TextInput
        style={[
          styles.notesInput,
          {
            color: colors.text,
            borderColor: colors.border,
            backgroundColor: isDark
              ? "#292929"
              : "#f5f5f5",
          },
        ]}
        value={editNotes}
        onChangeText={setEditNotes}
        placeholder="Añade notas sobre el alumno..."
        placeholderTextColor={
          colors.secondaryText
        }
        multiline
      />

      <View style={styles.notesActions}>
        <Pressable
          style={styles.saveNotesButton}
          onPress={saveNotes}
        >
          <Text style={styles.saveNotesButtonText}>
            Guardar
          </Text>
        </Pressable>

        <Pressable
          style={styles.cancelNotesButton}
          onPress={cancelEditingNotes}
        >
          <Text style={styles.cancelNotesButtonText}>
            Cancelar
          </Text>
        </Pressable>
      </View>
    </>
  ) : (
    <>
      {localNotes !== "" ? (
        <Text
          style={[
            styles.notes,
            {
              color: colors.text,
            },
          ]}
        >
          {localNotes}
        </Text>
      ) : (
        <Text
          style={[
            styles.emptyText,
            {
              color: colors.secondaryText,
            },
          ]}
        >
          Este alumno no tiene notas registradas.
        </Text>
      )}

      <View style={styles.notesViewActions}>
        <Pressable
          style={styles.editButton}
          onPress={startEditingNotes}
        >
          <Text style={styles.editButtonText}>
            Editar
          </Text>
        </Pressable>
      </View>
    </>
  )}
</View>

      {/* ================================
          LESIONES
      ================================= */}

      <Text
        style={[
          styles.sectionTitle,
          {
            color: colors.text,
          },
        ]}
      >
        Lesiones y limitaciones
      </Text>

      {localInjuries.length === 0 ? (
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <Text
            style={[
              styles.emptyText,
              {
                color: colors.secondaryText,
              },
            ]}
          >
            No hay lesiones o limitaciones registradas.
          </Text>
        </View>
      ) : (
        localInjuries.map((injury) => (
          <View key={injury.id}>
            {/* TARJETA DE LA LESIÓN */}

            <View
              style={[
                styles.injuryCard,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                },
              ]}
            >
              {/* NOMBRE */}

              <Text
                style={[
                  styles.injuryName,
                  {
                    color: colors.text,
                  },
                ]}
              >
                {injury.name}
              </Text>

              {/* DESCRIPCIÓN */}

              {injury.description && (
                <Text
                  style={[
                    styles.description,
                    {
                      color: colors.secondaryText,
                    },
                  ]}
                >
                  {injury.description}
                </Text>
              )}

              {/* MÚSCULOS AFECTADOS */}

              <Text
                style={[
                  styles.subsectionTitle,
                  {
                    color: colors.text,
                  },
                ]}
              >
                Músculos afectados
              </Text>

              {injury.muscles.length > 0 ? (
                injury.muscles.map((muscle) => (
                  <Text
                    key={muscle}
                    style={[
                      styles.listItem,
                      {
                        color: colors.secondaryText,
                      },
                    ]}
                  >
                    • {muscle}
                  </Text>
                ))
              ) : (
                <Text
                  style={[
                    styles.emptySmallText,
                    {
                      color: colors.secondaryText,
                    },
                  ]}
                >
                  Ninguno registrado
                </Text>
              )}

              {/* ARTICULACIONES AFECTADAS */}

              <Text
                style={[
                  styles.subsectionTitle,
                  {
                    color: colors.text,
                  },
                ]}
              >
                Articulaciones afectadas
              </Text>

              {injury.joints.length > 0 ? (
                injury.joints.map((joint) => (
                  <Text
                    key={joint}
                    style={[
                      styles.listItem,
                      {
                        color: colors.secondaryText,
                      },
                    ]}
                  >
                    • {joint}
                  </Text>
                ))
              ) : (
                <Text
                  style={[
                    styles.emptySmallText,
                    {
                      color: colors.secondaryText,
                    },
                  ]}
                >
                  Ninguna registrada
                </Text>
              )}

              {/* BOTONES EDITAR / ELIMINAR */}

              <View style={styles.injuryActions}>
                <Pressable
                  style={({ pressed }) => [
                    styles.editButton,
                    {
                      opacity: pressed ? 0.6 : 1,
                    },
                  ]}
                  onPress={() => {
                    /*
                     * Si ya estamos editando esta lesión,
                     * cerramos el formulario.
                     */
                    if (editingInjuryId === injury.id) {
                      setEditingInjuryId(null);
                      return;
                    }

                    /*
                     * Cerramos el formulario de añadir
                     * para que solo haya uno abierto.
                     */
                    setIsAddingInjury(false);

                    setEditingInjuryId(injury.id);
                  }}
                >
                  <Text style={styles.editButtonText}>
                    {editingInjuryId === injury.id
                      ? "Cerrar"
                      : "Editar"}
                  </Text>
                </Pressable>

                <Pressable
                  style={({ pressed }) => [
                    styles.deleteButton,
                    {
                      opacity: pressed ? 0.6 : 1,
                    },
                  ]}
                  onPress={() =>
                    removeInjury(injury.id)
                  }
                >
                  <Text style={styles.deleteButtonText}>
                    Eliminar
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* ================================
                FORMULARIO DE EDICIÓN
            ================================= */}

            {editingInjuryId === injury.id && (
              <InjuryForm
                initialInjury={injury}
                onSave={(data) =>
                  updateInjury(injury.id, data)
                }
                onCancel={() =>
                  setEditingInjuryId(null)
                }
              />
            )}
          </View>
        ))
      )}

      {/* ================================
          AÑADIR LESIÓN
      ================================= */}

      <Pressable
        style={({ pressed }) => [
          styles.addInjuryButton,
          {
            backgroundColor: colors.primary,
            opacity: pressed ? 0.8 : 1,
          },
        ]}
        onPress={() => {
          /*
           * Si abrimos el formulario para añadir,
           * cerramos cualquier edición abierta.
           */
          if (!isAddingInjury) {
            setEditingInjuryId(null);
          }

          setIsAddingInjury(
            (current) => !current
          );
        }}
      >
        <Text style={styles.addInjuryButtonText}>
          {isAddingInjury
            ? "Cerrar formulario"
            : "+ Añadir lesión"}
        </Text>
      </Pressable>

      {/* ================================
          FORMULARIO PARA NUEVA LESIÓN
      ================================= */}

      {isAddingInjury && (
        <InjuryForm
          onSave={addInjury}
          onCancel={() =>
            setIsAddingInjury(false)
          }
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },

  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 25,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 12,
  },

  card: {
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 15,
  },

  notes: {
    fontSize: 15,
    lineHeight: 22,
  },

  injuryCard: {
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 14,
  },

  injuryName: {
    fontSize: 18,
    fontWeight: "700",
  },

  description: {
    fontSize: 14,
    marginTop: 6,
    marginBottom: 12,
    lineHeight: 20,
  },

  subsectionTitle: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 12,
    marginBottom: 5,
  },

  listItem: {
    fontSize: 14,
    marginTop: 2,
  },

  emptyText: {
    fontSize: 15,
  },

  emptySmallText: {
    fontSize: 14,
    fontStyle: "italic",
  },

  /*
   * Botones Editar / Eliminar
   */

  injuryActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 16,
  },

  editButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#2563eb",
  },

  editButtonText: {
    color: "#2563eb",
    fontWeight: "600",
  },

  deleteButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#dc2626",
  },

  deleteButtonText: {
    color: "#dc2626",
    fontWeight: "600",
  },

  /*
   * Botón añadir lesión
   */

  addInjuryButton: {
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 5,
    marginBottom: 10,
  },

  addInjuryButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "600",
  },

  notesInput: {
  minHeight: 100,
  borderWidth: 1,
  borderRadius: 8,
  paddingHorizontal: 12,
  paddingVertical: 10,
  fontSize: 15,
  textAlignVertical: "top",
},

notesViewActions: {
  flexDirection: "row",
  justifyContent: "flex-end",
  marginTop: 14,
},

notesActions: {
  flexDirection: "row",
  gap: 10,
  marginTop: 14,
},

saveNotesButton: {
  backgroundColor: "#2563eb",
  paddingVertical: 9,
  paddingHorizontal: 16,
  borderRadius: 8,
},

saveNotesButtonText: {
  color: "#ffffff",
  fontWeight: "600",
},

cancelNotesButton: {
  paddingVertical: 9,
  paddingHorizontal: 14,
},

cancelNotesButtonText: {
  color: "#dc2626",
  fontWeight: "600",
},
});