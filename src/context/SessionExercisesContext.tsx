import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import { supabase } from "../lib/supabase";
import { SessionExercise } from "../types/SessionExercise";
import { useAuth } from "./AuthContext";

interface SessionExerciseUpdateData {
  sets?: number;
  reps?: number;
  notes?: string;
}

interface SessionExercisesContextType {
  sessionExercises: SessionExercise[];
  loading: boolean;
  error: string | null;

  addSessionExercise: (
    sessionId: number,
    exerciseId: number
  ) => Promise<boolean>;

  updateSessionExercise: (
    sessionExerciseId: number,
    data: SessionExerciseUpdateData
  ) => Promise<boolean>;

  deleteSessionExercise: (
    sessionExerciseId: number
  ) => Promise<boolean>;

  moveSessionExercise: (
    sessionId: number,
    sessionExerciseId: number,
    direction: "up" | "down"
  ) => Promise<boolean>;
}

const SessionExercisesContext =
  createContext<
    SessionExercisesContextType | undefined
  >(undefined);

interface SessionExercisesProviderProps {
  children: ReactNode;
}

export function SessionExercisesProvider({
  children,
}: SessionExercisesProviderProps) {
  const { user } = useAuth();

  const [
    sessionExercises,
    setSessionExercises,
  ] = useState<SessionExercise[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    async function loadSessionExercises() {
      if (!user) {
        setSessionExercises([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      const {
        data,
        error,
      } = await supabase
        .from("session_exercises")
        .select(
          "id, session_id, exercise_id, sort_order, sets, reps, notes"
        )
        .eq(
          "trainer_id",
          user.id
        )
        .order("session_id", {
          ascending: true,
        })
        .order("sort_order", {
          ascending: true,
        });

      if (error) {
        console.log(
          "Error cargando ejercicios de sesiones:",
          error.message
        );

        setError(
          "No se ha podido cargar la planificación."
        );

        setLoading(false);
        return;
      }

      const loadedExercises: SessionExercise[] =
        (data ?? []).map(
          (sessionExercise) => ({
            id:
              sessionExercise.id,

            sessionId:
              sessionExercise.session_id,

            exerciseId:
              sessionExercise.exercise_id,

            order:
              sessionExercise.sort_order,

            sets:
              sessionExercise.sets ??
              undefined,

            reps:
              sessionExercise.reps ??
              undefined,

            notes:
              sessionExercise.notes ??
              undefined,
          })
        );

      setSessionExercises(
        loadedExercises
      );

      setLoading(false);
    }

    loadSessionExercises();
  }, [user]);

  async function addSessionExercise(
    sessionId: number,
    exerciseId: number
  ) {
    if (!user) {
      setError(
        "Debes iniciar sesión para añadir ejercicios."
      );

      return false;
    }

    setError(null);

    const exercisesForSession =
      sessionExercises.filter(
        (sessionExercise) =>
          sessionExercise.sessionId ===
          sessionId
      );

    const newOrder =
      exercisesForSession.length === 0
        ? 1
        : Math.max(
          ...exercisesForSession.map(
            (sessionExercise) =>
              sessionExercise.order
          )
        ) + 1;

    const {
      data: createdExercise,
      error,
    } = await supabase
      .from("session_exercises")
      .insert({
        trainer_id:
          user.id,

        session_id:
          sessionId,

        exercise_id:
          exerciseId,

        sort_order:
          newOrder,
      })
      .select(
        "id, session_id, exercise_id, sort_order, sets, reps, notes"
      )
      .single();

    if (error) {
      console.log(
        "Error añadiendo ejercicio a sesión:",
        error.message
      );

      setError(
        "No se ha podido añadir el ejercicio."
      );

      return false;
    }

    const newSessionExercise: SessionExercise =
    {
      id:
        createdExercise.id,

      sessionId:
        createdExercise.session_id,

      exerciseId:
        createdExercise.exercise_id,

      order:
        createdExercise.sort_order,

      sets:
        createdExercise.sets ??
        undefined,

      reps:
        createdExercise.reps ??
        undefined,

      notes:
        createdExercise.notes ??
        undefined,
    };

    setSessionExercises(
      (currentExercises) => [
        ...currentExercises,
        newSessionExercise,
      ]
    );

    return true;
  }

  async function updateSessionExercise(
    sessionExerciseId: number,
    data: SessionExerciseUpdateData
  ) {
    if (!user) {
      setError(
        "Debes iniciar sesión para modificar ejercicios."
      );

      return false;
    }

    setError(null);

    const {
      data: updatedExercise,
      error,
    } = await supabase
      .from("session_exercises")
      .update({
        sets:
          data.sets ?? null,

        reps:
          data.reps ?? null,

        notes:
          data.notes?.trim() ||
          null,
      })
      .eq(
        "id",
        sessionExerciseId
      )
      .eq(
        "trainer_id",
        user.id
      )
      .select(
        "id, session_id, exercise_id, sort_order, sets, reps, notes"
      )
      .single();

    if (error) {
      console.log(
        "Error modificando ejercicio de sesión:",
        error.message
      );

      setError(
        "No se ha podido modificar el ejercicio."
      );

      return false;
    }

    setSessionExercises(
      (currentExercises) =>
        currentExercises.map(
          (sessionExercise) => {
            if (
              sessionExercise.id !==
              sessionExerciseId
            ) {
              return sessionExercise;
            }

            return {
              id:
                updatedExercise.id,

              sessionId:
                updatedExercise.session_id,

              exerciseId:
                updatedExercise.exercise_id,

              order:
                updatedExercise.sort_order,

              sets:
                updatedExercise.sets ??
                undefined,

              reps:
                updatedExercise.reps ??
                undefined,

              notes:
                updatedExercise.notes ??
                undefined,
            };
          }
        )
    );

    return true;
  }

  async function deleteSessionExercise(
    sessionExerciseId: number
  ) {
    if (!user) {
      setError(
        "Debes iniciar sesión para eliminar ejercicios."
      );

      return false;
    }

    setError(null);

    /*
     * Guardamos el ejercicio antes de borrarlo
     * para saber a qué sesión pertenece.
     */
    const exerciseToDelete =
      sessionExercises.find(
        (sessionExercise) =>
          sessionExercise.id ===
          sessionExerciseId
      );

    if (!exerciseToDelete) {
      return false;
    }

    const { error } =
      await supabase
        .from("session_exercises")
        .delete()
        .eq(
          "id",
          sessionExerciseId
        )
        .eq(
          "trainer_id",
          user.id
        );

    if (error) {
      console.log(
        "Error eliminando ejercicio de sesión:",
        error.message
      );

      setError(
        "No se ha podido eliminar el ejercicio."
      );

      return false;
    }

    /*
     * Obtenemos los ejercicios restantes
     * de esa sesión y recalculamos el orden.
     */
    const remainingExercises =
      sessionExercises
        .filter(
          (sessionExercise) =>
            sessionExercise.sessionId ===
            exerciseToDelete.sessionId &&
            sessionExercise.id !==
            sessionExerciseId
        )
        .sort(
          (a, b) =>
            a.order - b.order
        );

    /*
     * Actualizamos en Supabase los órdenes
     * que hayan cambiado.
     */
    for (
      let index = 0;
      index < remainingExercises.length;
      index++
    ) {
      const sessionExercise =
        remainingExercises[index];

      const newOrder = index + 1;

      if (
        sessionExercise.order !==
        newOrder
      ) {
        const {
          error: orderError,
        } = await supabase
          .from("session_exercises")
          .update({
            sort_order: newOrder,
          })
          .eq(
            "id",
            sessionExercise.id
          )
          .eq(
            "trainer_id",
            user.id
          );

        if (orderError) {
          console.log(
            "Error reordenando después de eliminar:",
            orderError.message
          );

          setError(
            "El ejercicio se ha eliminado, pero no se ha podido actualizar el orden."
          );

          return false;
        }
      }
    }

    /*
     * Actualizamos también el estado local.
     */
    setSessionExercises(
      (currentExercises) =>
        currentExercises
          .filter(
            (sessionExercise) =>
              sessionExercise.id !==
              sessionExerciseId
          )
          .map(
            (sessionExercise) => {
              if (
                sessionExercise.sessionId !==
                exerciseToDelete.sessionId
              ) {
                return sessionExercise;
              }

              const newIndex =
                remainingExercises.findIndex(
                  (remainingExercise) =>
                    remainingExercise.id ===
                    sessionExercise.id
                );

              return {
                ...sessionExercise,
                order:
                  newIndex + 1,
              };
            }
          )
    );

    return true;
  }

  async function moveSessionExercise(
    sessionId: number,
    sessionExerciseId: number,
    direction: "up" | "down"
  ) {
    if (!user) {
      return false;
    }

    const exercisesForSession =
      sessionExercises
        .filter(
          (sessionExercise) =>
            sessionExercise.sessionId ===
            sessionId
        )
        .sort(
          (a, b) =>
            a.order - b.order
        );

    const currentIndex =
      exercisesForSession.findIndex(
        (sessionExercise) =>
          sessionExercise.id ===
          sessionExerciseId
      );

    if (currentIndex === -1) {
      return false;
    }

    const targetIndex =
      direction === "up"
        ? currentIndex - 1
        : currentIndex + 1;

    if (
      targetIndex < 0 ||
      targetIndex >=
      exercisesForSession.length
    ) {
      return false;
    }

    const currentExercise =
      exercisesForSession[currentIndex];

    const targetExercise =
      exercisesForSession[targetIndex];

    const currentOrder =
      currentExercise.order;

    const targetOrder =
      targetExercise.order;

    /*
     * Usamos temporalmente un número negativo
     * para evitar el UNIQUE(session_id, sort_order).
     */
    const temporaryOrder =
      -1000000 -
      currentExercise.id;

    const firstUpdate =
      await supabase
        .from("session_exercises")
        .update({
          sort_order:
            temporaryOrder,
        })
        .eq(
          "id",
          currentExercise.id
        )
        .eq(
          "trainer_id",
          user.id
        );

    if (firstUpdate.error) {
      console.log(
        "Error reordenando ejercicio:",
        firstUpdate.error.message
      );

      return false;
    }

    const secondUpdate =
      await supabase
        .from("session_exercises")
        .update({
          sort_order:
            currentOrder,
        })
        .eq(
          "id",
          targetExercise.id
        )
        .eq(
          "trainer_id",
          user.id
        );

    if (secondUpdate.error) {
      console.log(
        "Error reordenando ejercicio:",
        secondUpdate.error.message
      );

      return false;
    }

    const thirdUpdate =
      await supabase
        .from("session_exercises")
        .update({
          sort_order:
            targetOrder,
        })
        .eq(
          "id",
          currentExercise.id
        )
        .eq(
          "trainer_id",
          user.id
        );

    if (thirdUpdate.error) {
      console.log(
        "Error reordenando ejercicio:",
        thirdUpdate.error.message
      );

      return false;
    }

    setSessionExercises(
      (currentExercises) =>
        currentExercises.map(
          (sessionExercise) => {
            if (
              sessionExercise.id ===
              currentExercise.id
            ) {
              return {
                ...sessionExercise,
                order:
                  targetOrder,
              };
            }

            if (
              sessionExercise.id ===
              targetExercise.id
            ) {
              return {
                ...sessionExercise,
                order:
                  currentOrder,
              };
            }

            return sessionExercise;
          }
        )
    );

    return true;
  }

  return (
    <SessionExercisesContext.Provider
      value={{
        sessionExercises,
        loading,
        error,
        addSessionExercise,
        updateSessionExercise,
        deleteSessionExercise,
        moveSessionExercise,
      }}
    >
      {children}
    </SessionExercisesContext.Provider>
  );
}

export function useSessionExercises() {
  const context =
    useContext(
      SessionExercisesContext
    );

  if (!context) {
    throw new Error(
      "useSessionExercises debe utilizarse dentro de SessionExercisesProvider"
    );
  }

  return context;
}