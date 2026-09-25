import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import { supabase } from "../lib/supabase";
import { ExerciseOverride } from "../types/ExerciseOverride";
import { useAuth } from "./AuthContext";

interface ExerciseOverridesContextType {
  exerciseOverrides: ExerciseOverride[];
  loading: boolean;
  error: string | null;

  saveExerciseOverride: (
    sessionExerciseId: number,
    clientId: number,
    replacementExerciseId: number,
    notes?: string
  ) => Promise<boolean>;

  deleteExerciseOverride: (
    overrideId: number
  ) => Promise<boolean>;

  removeSessionExerciseOverrides: (
    sessionExerciseId: number
  ) => Promise<boolean>;
}

const ExerciseOverridesContext =
  createContext<
    ExerciseOverridesContextType | undefined
  >(undefined);

interface ExerciseOverridesProviderProps {
  children: ReactNode;
}

export function ExerciseOverridesProvider({
  children,
}: ExerciseOverridesProviderProps) {
  const { user } = useAuth();

  const [
    exerciseOverrides,
    setExerciseOverrides,
  ] = useState<ExerciseOverride[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    async function loadExerciseOverrides() {
      if (!user) {
        setExerciseOverrides([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      const {
        data,
        error,
      } = await supabase
        .from("exercise_overrides")
        .select(
          "id, session_exercise_id, client_id, replacement_exercise_id, notes"
        )
        .eq(
          "trainer_id",
          user.id
        )
        .order("id", {
          ascending: true,
        });

      if (error) {
        console.log(
          "Error cargando adaptaciones:",
          error.message
        );

        setError(
          "No se han podido cargar las adaptaciones."
        );

        setLoading(false);
        return;
      }

      const loadedOverrides: ExerciseOverride[] =
        (data ?? []).map(
          (override) => ({
            id:
              override.id,

            sessionExerciseId:
              override.session_exercise_id,

            clientId:
              override.client_id,

            replacementExerciseId:
              override.replacement_exercise_id,

            notes:
              override.notes ??
              undefined,
          })
        );

      setExerciseOverrides(
        loadedOverrides
      );

      setLoading(false);
    }

    loadExerciseOverrides();
  }, [user]);

  async function saveExerciseOverride(
    sessionExerciseId: number,
    clientId: number,
    replacementExerciseId: number,
    notes?: string
  ) {
    if (!user) {
      setError(
        "Debes iniciar sesión para guardar una adaptación."
      );

      return false;
    }

    setError(null);

    const {
      data: savedOverride,
      error,
    } = await supabase
      .from("exercise_overrides")
      .upsert(
        {
          trainer_id:
            user.id,

          session_exercise_id:
            sessionExerciseId,

          client_id:
            clientId,

          replacement_exercise_id:
            replacementExerciseId,

          notes:
            notes?.trim() ||
            null,
        },
        {
          onConflict:
            "session_exercise_id,client_id",
        }
      )
      .select(
        "id, session_exercise_id, client_id, replacement_exercise_id, notes"
      )
      .single();

    if (error) {
      console.log(
        "Error guardando adaptación:",
        error.message
      );

      setError(
        "No se ha podido guardar la adaptación."
      );

      return false;
    }

    const newOverride: ExerciseOverride =
    {
      id:
        savedOverride.id,

      sessionExerciseId:
        savedOverride.session_exercise_id,

      clientId:
        savedOverride.client_id,

      replacementExerciseId:
        savedOverride.replacement_exercise_id,

      notes:
        savedOverride.notes ??
        undefined,
    };

    setExerciseOverrides(
      (currentOverrides) => {
        const alreadyExists =
          currentOverrides.some(
            (override) =>
              override.sessionExerciseId ===
                sessionExerciseId &&
              override.clientId ===
                clientId
          );

        if (alreadyExists) {
          return currentOverrides.map(
            (override) =>
              override.sessionExerciseId ===
                  sessionExerciseId &&
              override.clientId ===
                  clientId
                ? newOverride
                : override
          );
        }

        return [
          ...currentOverrides,
          newOverride,
        ];
      }
    );

    return true;
  }

  async function deleteExerciseOverride(
    overrideId: number
  ) {
    if (!user) {
      return false;
    }

    setError(null);

    const { error } =
      await supabase
        .from("exercise_overrides")
        .delete()
        .eq(
          "id",
          overrideId
        )
        .eq(
          "trainer_id",
          user.id
        );

    if (error) {
      console.log(
        "Error eliminando adaptación:",
        error.message
      );

      setError(
        "No se ha podido eliminar la adaptación."
      );

      return false;
    }

    setExerciseOverrides(
      (currentOverrides) =>
        currentOverrides.filter(
          (override) =>
            override.id !==
            overrideId
        )
    );

    return true;
  }

  async function removeSessionExerciseOverrides(
    sessionExerciseId: number
  ) {
    if (!user) {
      return false;
    }

    /*
     * Normalmente estas filas ya se habrán
     * eliminado mediante ON DELETE CASCADE.
     * Esta operación también mantiene
     * sincronizado el estado local.
     */
    const { error } =
      await supabase
        .from("exercise_overrides")
        .delete()
        .eq(
          "session_exercise_id",
          sessionExerciseId
        )
        .eq(
          "trainer_id",
          user.id
        );

    if (error) {
      console.log(
        "Error eliminando adaptaciones del ejercicio:",
        error.message
      );

      return false;
    }

    setExerciseOverrides(
      (currentOverrides) =>
        currentOverrides.filter(
          (override) =>
            override.sessionExerciseId !==
            sessionExerciseId
        )
    );

    return true;
  }

  return (
    <ExerciseOverridesContext.Provider
      value={{
        exerciseOverrides,
        loading,
        error,
        saveExerciseOverride,
        deleteExerciseOverride,
        removeSessionExerciseOverrides,
      }}
    >
      {children}
    </ExerciseOverridesContext.Provider>
  );
}

export function useExerciseOverrides() {
  const context =
    useContext(
      ExerciseOverridesContext
    );

  if (!context) {
    throw new Error(
      "useExerciseOverrides debe utilizarse dentro de ExerciseOverridesProvider"
    );
  }

  return context;
}