import { useState } from "react";
import { useRouter } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";

import ClientForm from "../../components/ClientForm";
import { useClients } from "../../context/ClientsContext";

export default function ClientsScreen() {
  const {
    clients,
    addClient,
    updateClient,
    deleteClient,
  } = useClients();

  const router = useRouter();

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

  /*
   * Controla si está abierto el formulario
   * para crear un nuevo alumno.
   */
  const [isAddingClient, setIsAddingClient] =
    useState(false);

  /*
   * Guarda el id del alumno que estamos editando.
   *
   * null significa que no estamos editando ninguno.
   */
  const [editingClientId, setEditingClientId] =
    useState<number | null>(null);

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

      {/* ================================
          LISTA DE ALUMNOS
      ================================= */}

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
          <View
            key={client.id}
            style={[
              styles.card,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            {/* INFORMACIÓN DEL ALUMNO */}

            <Pressable
              style={({ pressed }) => [
                styles.clientHeader,
                {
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

            {/* BOTONES EDITAR / ELIMINAR */}

            <View style={styles.clientActions}>
              <Pressable
                style={({ pressed }) => [
                  styles.editButton,
                  {
                    opacity: pressed ? 0.6 : 1,
                  },
                ]}
                onPress={() => {
                  if (editingClientId === client.id) {
                    setEditingClientId(null);
                    return;
                  }

                  /*
                   * Cerramos el formulario de nuevo alumno
                   * para que solo haya uno abierto.
                   */
                  setIsAddingClient(false);

                  setEditingClientId(client.id);
                }}
              >
                <Text style={styles.editButtonText}>
                  {editingClientId === client.id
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
                onPress={() => {
                  deleteClient(client.id);

                  if (editingClientId === client.id) {
                    setEditingClientId(null);
                  }
                }}
              >
                <Text style={styles.deleteButtonText}>
                  Eliminar
                </Text>
              </Pressable>
            </View>

            {/* FORMULARIO DE EDICIÓN */}

            {editingClientId === client.id && (
              <ClientForm
                initialClient={client}
                onSave={(data) => {
                  updateClient(client.id, data);

                  setEditingClientId(null);
                }}
                onCancel={() =>
                  setEditingClientId(null)
                }
              />
            )}
          </View>
        ))
      )}

      {/* ================================
          AÑADIR ALUMNO
      ================================= */}

      <Pressable
        style={({ pressed }) => [
          styles.addButton,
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
          if (!isAddingClient) {
            setEditingClientId(null);
          }

          setIsAddingClient(
            (current) => !current
          );
        }}
      >
        <Text style={styles.addButtonText}>
          {isAddingClient
            ? "Cerrar formulario"
            : "+ Nuevo alumno"}
        </Text>
      </Pressable>

      {/* FORMULARIO NUEVO ALUMNO */}

      {isAddingClient && (
        <ClientForm
          onSave={(data) => {
            addClient(data);

            setIsAddingClient(false);
          }}
          onCancel={() =>
            setIsAddingClient(false)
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
  },

  clientHeader: {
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
    marginBottom: 20,
  },

  /*
   * Editar / eliminar alumno
   */

  clientActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 14,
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
   * Añadir alumno
   */

  addButton: {
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 5,
    marginBottom: 10,
  },

  addButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "600",
  },
});