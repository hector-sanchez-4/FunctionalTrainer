import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import { supabase } from "../lib/supabase";
import { Injury } from "../types/Injury";
import { useAuth } from "./AuthContext";

interface InjuryFormData {
  name: string;
  description?: string;
  affectedMuscles: string[];
  affectedJoints: string[];
}

interface InjuriesContextType {
  injuries: Injury[];
  loading: boolean;
  error: string | null;

  addInjury: (
    clientId: number,
    data: InjuryFormData
  ) => Promise<void>;

  updateInjury: (
    injuryId: number,
    data: InjuryFormData
  ) => Promise<void>;

  deleteInjury: (
    injuryId: number
  ) => Promise<void>;
}

const InjuriesContext =
  createContext<InjuriesContextType | undefined>(
    undefined
  );

interface InjuriesProviderProps {
  children: ReactNode;
}

export function InjuriesProvider({
  children,
}: InjuriesProviderProps) {
  const { user } = useAuth();

  const [injuries, setInjuries] =
    useState<Injury[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    async function loadInjuries() {
      if (!user) {
        setInjuries([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      const { data, error } =
        await supabase
          .from("injuries")
          .select(
            "id, client_id, name, description, muscles, joints"
          )
          .order("created_at", {
            ascending: true,
          });

      if (error) {
        console.log(
          "Error cargando lesiones:",
          error.message
        );

        setError(
          "No se han podido cargar las lesiones."
        );

        setLoading(false);
        return;
      }

      const loadedInjuries: Injury[] =
        (data ?? []).map((injury) => ({
          id: injury.id,
          clientId: injury.client_id,
          name: injury.name,

          description:
            injury.description ??
            undefined,

          muscles:
            injury.muscles ?? [],

          joints:
            injury.joints ?? [],
        }));

      setInjuries(loadedInjuries);
      setLoading(false);
    }

    loadInjuries();
  }, [user]);

  async function addInjury(
    clientId: number,
    data: InjuryFormData
  ) {
    if (!user) {
      setError(
        "Debes iniciar sesión para crear una lesión."
      );
      return;
    }

    setError(null);

    const {
      data: createdInjury,
      error,
    } = await supabase
      .from("injuries")
      .insert({
        trainer_id: user.id,
        client_id: clientId,

        name: data.name.trim(),

        description:
          data.description?.trim() ||
          null,

        muscles:
          data.affectedMuscles,

        joints:
          data.affectedJoints,
      })
      .select(
        "id, client_id, name, description, muscles, joints"
      )
      .single();

    if (error) {
      console.log(
        "Error creando lesión:",
        error.message
      );

      setError(
        "No se ha podido crear la lesión."
      );

      return;
    }

    const newInjury: Injury = {
      id: createdInjury.id,

      clientId:
        createdInjury.client_id,

      name:
        createdInjury.name,

      description:
        createdInjury.description ??
        undefined,

      muscles:
        createdInjury.muscles ?? [],

      joints:
        createdInjury.joints ?? [],
    };

    setInjuries(
      (currentInjuries) => [
        ...currentInjuries,
        newInjury,
      ]
    );
  }

  async function updateInjury(
    injuryId: number,
    data: InjuryFormData
  ) {
    if (!user) {
      setError(
        "Debes iniciar sesión para modificar una lesión."
      );
      return;
    }

    setError(null);

    const {
      data: updatedInjury,
      error,
    } = await supabase
      .from("injuries")
      .update({
        name: data.name.trim(),

        description:
          data.description?.trim() ||
          null,

        muscles:
          data.affectedMuscles,

        joints:
          data.affectedJoints,
      })
      .eq("id", injuryId)
      .select(
        "id, client_id, name, description, muscles, joints"
      )
      .single();

    if (error) {
      console.log(
        "Error modificando lesión:",
        error.message
      );

      setError(
        "No se ha podido modificar la lesión."
      );

      return;
    }

    setInjuries(
      (currentInjuries) =>
        currentInjuries.map(
          (injury) => {
            if (
              injury.id !== injuryId
            ) {
              return injury;
            }

            return {
              id: updatedInjury.id,

              clientId:
                updatedInjury.client_id,

              name:
                updatedInjury.name,

              description:
                updatedInjury.description ??
                undefined,

              muscles:
                updatedInjury.muscles ??
                [],

              joints:
                updatedInjury.joints ??
                [],
            };
          }
        )
    );
  }

  async function deleteInjury(
    injuryId: number
  ) {
    if (!user) {
      setError(
        "Debes iniciar sesión para eliminar una lesión."
      );
      return;
    }

    setError(null);

    const { error } =
      await supabase
        .from("injuries")
        .delete()
        .eq("id", injuryId);

    if (error) {
      console.log(
        "Error eliminando lesión:",
        error.message
      );

      setError(
        "No se ha podido eliminar la lesión."
      );

      return;
    }

    setInjuries(
      (currentInjuries) =>
        currentInjuries.filter(
          (injury) =>
            injury.id !== injuryId
        )
    );
  }

  return (
    <InjuriesContext.Provider
      value={{
        injuries,
        loading,
        error,
        addInjury,
        updateInjury,
        deleteInjury,
      }}
    >
      {children}
    </InjuriesContext.Provider>
  );
}

export function useInjuries() {
  const context =
    useContext(InjuriesContext);

  if (!context) {
    throw new Error(
      "useInjuries debe utilizarse dentro de InjuriesProvider"
    );
  }

  return context;
}