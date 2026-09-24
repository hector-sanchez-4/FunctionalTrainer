import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import { supabase } from "../lib/supabase";
import { Client } from "../types/Client";
import { useAuth } from "./AuthContext";

interface ClientFormData {
  name: string;
  surname: string;
  notes?: string;
}

interface ClientsContextType {
  clients: Client[];
  loading: boolean;
  error: string | null;

  addClient: (
    data: ClientFormData
  ) => Promise<void>;

  updateClient: (
    clientId: number,
    data: ClientFormData
  ) => Promise<void>;

  deleteClient: (
    clientId: number
  ) => Promise<void>;
}

const ClientsContext =
  createContext<ClientsContextType | undefined>(
    undefined
  );

interface ClientsProviderProps {
  children: ReactNode;
}

export function ClientsProvider({
  children,
}: ClientsProviderProps) {
  const { user } = useAuth();

  const [clients, setClients] =
    useState<Client[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    async function loadClients() {
      if (!user) {
        setClients([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      const { data, error } =
        await supabase
          .from("clients")
          .select(
            "id, name, surname, notes"
          )
          .order("surname", {
            ascending: true,
          })
          .order("name", {
            ascending: true,
          });

      if (error) {
        console.log(
          "Error cargando alumnos:",
          error.message
        );

        setError(
          "No se han podido cargar los alumnos."
        );

        setLoading(false);
        return;
      }

      const loadedClients: Client[] =
        (data ?? []).map((client) => ({
          id: client.id,
          name: client.name,
          surname: client.surname,
          notes: client.notes ?? undefined,
        }));

      setClients(loadedClients);
      setLoading(false);
    }

    loadClients();
  }, [user]);

  async function addClient(
    data: ClientFormData
  ) {
    if (!user) {
      setError(
        "Debes iniciar sesión para crear un alumno."
      );
      return;
    }

    setError(null);

    const {
      data: createdClient,
      error,
    } = await supabase
      .from("clients")
      .insert({
        trainer_id: user.id,
        name: data.name.trim(),
        surname: data.surname.trim(),
        notes:
          data.notes?.trim() || null,
      })
      .select(
        "id, name, surname, notes"
      )
      .single();

    if (error) {
      console.log(
        "Error creando alumno:",
        error.message
      );

      setError(
        "No se ha podido crear el alumno."
      );

      return;
    }

    const newClient: Client = {
      id: createdClient.id,
      name: createdClient.name,
      surname: createdClient.surname,
      notes:
        createdClient.notes ??
        undefined,
    };

    setClients((currentClients) => [
      ...currentClients,
      newClient,
    ]);
  }

  async function updateClient(
    clientId: number,
    data: ClientFormData
  ) {
    if (!user) {
      setError(
        "Debes iniciar sesión para modificar un alumno."
      );
      return;
    }

    setError(null);

    const {
      data: updatedClient,
      error,
    } = await supabase
      .from("clients")
      .update({
        name: data.name.trim(),
        surname: data.surname.trim(),
        notes:
          data.notes?.trim() || null,
      })
      .eq("id", clientId)
      .select(
        "id, name, surname, notes"
      )
      .single();

    if (error) {
      console.log(
        "Error modificando alumno:",
        error.message
      );

      setError(
        "No se ha podido modificar el alumno."
      );

      return;
    }

    setClients((currentClients) =>
      currentClients.map((client) => {
        if (
          client.id !== clientId
        ) {
          return client;
        }

        return {
          id: updatedClient.id,
          name: updatedClient.name,
          surname:
            updatedClient.surname,
          notes:
            updatedClient.notes ??
            undefined,
        };
      })
    );
  }

  async function deleteClient(
    clientId: number
  ) {
    if (!user) {
      setError(
        "Debes iniciar sesión para eliminar un alumno."
      );
      return;
    }

    setError(null);

    const { error } =
      await supabase
        .from("clients")
        .delete()
        .eq("id", clientId);

    if (error) {
      console.log(
        "Error eliminando alumno:",
        error.message
      );

      setError(
        "No se ha podido eliminar el alumno."
      );

      return;
    }

    setClients((currentClients) =>
      currentClients.filter(
        (client) =>
          client.id !== clientId
      )
    );
  }

  return (
    <ClientsContext.Provider
      value={{
        clients,
        loading,
        error,
        addClient,
        updateClient,
        deleteClient,
      }}
    >
      {children}
    </ClientsContext.Provider>
  );
}

export function useClients() {
  const context =
    useContext(ClientsContext);

  if (!context) {
    throw new Error(
      "useClients debe utilizarse dentro de ClientsProvider"
    );
  }

  return context;
}