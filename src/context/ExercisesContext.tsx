import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

import { supabase } from "../lib/supabase";
import { Exercise } from "../types/Exercise";
import { useAuth } from "./AuthContext";

interface ExercisesContextType {
    exercises: Exercise[];
    loading: boolean;
    error: string | null;
}

const ExercisesContext =
    createContext<
        ExercisesContextType | undefined
    >(undefined);

interface ExercisesProviderProps {
    children: ReactNode;
}

export function ExercisesProvider({
    children,
}: ExercisesProviderProps) {
    const { user } = useAuth();

    const [exercises, setExercises] =
        useState<Exercise[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState<string | null>(null);

    useEffect(() => {
        async function loadExercises() {
            if (!user) {
                setExercises([]);
                setLoading(false);
                return;
            }

            setLoading(true);
            setError(null);

            const {
                data,
                error,
            } = await supabase
                .from("exercises")
                .select(
                    "id, name, description, category, muscles, joints"
                )
                .order("id", {
                    ascending: true,
                });

            if (error) {
                console.log(
                    "Error cargando ejercicios:",
                    error.message
                );

                setError(
                    "No se han podido cargar los ejercicios."
                );

                setLoading(false);
                return;
            }

            const loadedExercises: Exercise[] =
                (data ?? []).map(
                    (exercise) => ({
                        id:
                            exercise.id,

                        name:
                            exercise.name,

                        description:
                            exercise.description ??
                            undefined,

                        category:
                            exercise.category as Exercise["category"],

                        muscles:
                            exercise.muscles ??
                            [],

                        joints:
                            exercise.joints ??
                            [],
                    })
                );

            setExercises(
                loadedExercises
            );

            setLoading(false);
        }

        loadExercises();
    }, [user]);

    return (
        <ExercisesContext.Provider
            value={{
                exercises,
                loading,
                error,
            }}
        >
            {children}
        </ExercisesContext.Provider>
    );
}

export function useExercises() {
    const context =
        useContext(
            ExercisesContext
        );

    if (!context) {
        throw new Error(
            "useExercises debe utilizarse dentro de ExercisesProvider"
        );
    }

    return context;
}