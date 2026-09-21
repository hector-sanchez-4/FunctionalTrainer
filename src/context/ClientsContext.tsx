import {
  createContext,
  ReactNode,
  useContext,
  useState,
} from "react";

import { clients as initialClients } from "../data/mockData";
import { Client } from "../types/Client";

interface ClientFormData {
  name: string;
  surname: string;
  notes?: string;
}

interface ClientsContextType {
  clients: Client[];

  addClient: (
    data: ClientFormData
  ) => void;

  updateClient: (
    clientId: number,
    data: ClientFormData
  ) => void;

  deleteClient: (
    clientId: number
  ) => void;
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
  const [clients, setClients] =
    useState<Client[]>(initialClients);

  function addClient(data: ClientFormData) {
    const newId =
      Math.max(
        0,
        ...clients.map((client) => client.id)
      ) + 1;

    const newClient: Client = {
      id: newId,
      name: data.name,
      surname: data.surname,
      notes: data.notes,
    };

    setClients((currentClients) => [
      ...currentClients,
      newClient,
    ]);
  }

  function updateClient(
    clientId: number,
    data: ClientFormData
  ) {
    setClients((currentClients) =>
      currentClients.map((client) => {
        if (client.id !== clientId) {
          return client;
        }

        return {
          ...client,
          name: data.name,
          surname: data.surname,
          notes: data.notes,
        };
      })
    );
  }

  function deleteClient(
    clientId: number
  ) {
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