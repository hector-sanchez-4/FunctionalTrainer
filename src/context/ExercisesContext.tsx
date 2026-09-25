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

export interface ExerciseFormData {
    name: string;
    description?: string;
    category: Exercise["category"];
    muscles: string[];
    joints: string[];
}

interface ExercisesContextType {
    exercises: Exercise[];
    loading: boolean;
    error: string | null;

    addExercise: (
        data: ExerciseFormData
    ) => Promise<boolean>;

    updateExercise: (
        exerciseId: number,
        data: ExerciseFormData
    ) => Promise<boolean>;

    deleteExercise: (
        exerciseId: number
    ) => Promise<boolean>;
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
                setError(null);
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
                    "id, name, description, category, muscles, joints, is_system"
                )
                .order("name", {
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

                        isSystem:
                            exercise.is_system,
                    })
                );

            setExercises(
                loadedExercises
            );

            setLoading(false);
        }

        loadExercises();
    }, [user]);

    async function addExercise(
        data: ExerciseFormData
    ) {
        if (!user) {
            setError(
                "Debes iniciar sesión para crear ejercicios."
            );

            return false;
        }

        if (data.name.trim() === "") {
            setError(
                "El ejercicio debe tener un nombre."
            );

            return false;
        }

        setError(null);

        const {
            data: createdExercise,
            error,
        } = await supabase
            .from("exercises")
            .insert({
                trainer_id:
                    user.id,

                name:
                    data.name.trim(),

                description:
                    data.description?.trim() ||
                    null,

                category:
                    data.category,

                muscles:
                    data.muscles,

                joints:
                    data.joints,

                is_system:
                    false,
            })
            .select(
                "id, name, description, category, muscles, joints, is_system"
            )
            .single();

        if (error) {
            console.log(
                "Error creando ejercicio:",
                error.message
            );

            setError(
                "No se ha podido crear el ejercicio."
            );

            return false;
        }

        const newExercise: Exercise = {
            id:
                createdExercise.id,

            name:
                createdExercise.name,

            description:
                createdExercise.description ??
                undefined,

            category:
                createdExercise.category as Exercise["category"],

            muscles:
                createdExercise.muscles ??
                [],

            joints:
                createdExercise.joints ??
                [],

            isSystem:
                createdExercise.is_system,
        };

        setExercises(
            (currentExercises) =>
                [
                    ...currentExercises,
                    newExercise,
                ].sort((a, b) =>
                    a.name.localeCompare(
                        b.name,
                        "es",
                        {
                            sensitivity: "base",
                        }
                    )
                )
        );

        return true;
    }

    async function updateExercise(
        exerciseId: number,
        data: ExerciseFormData
    ) {
        if (!user) {
            setError(
                "Debes iniciar sesión para modificar ejercicios."
            );

            return false;
        }

        if (data.name.trim() === "") {
            setError(
                "El ejercicio debe tener un nombre."
            );

            return false;
        }

        setError(null);

        const {
            data: updatedExercise,
            error,
        } = await supabase
            .from("exercises")
            .update({
                name:
                    data.name.trim(),

                description:
                    data.description?.trim() ||
                    null,

                category:
                    data.category,

                muscles:
                    data.muscles,

                joints:
                    data.joints,
            })
            .eq(
                "id",
                exerciseId
            )
            .eq(
                "trainer_id",
                user.id
            )
            .eq(
                "is_system",
                false
            )
            .select(
                "id, name, description, category, muscles, joints, is_system"
            )
            .single();

        if (error) {
            console.log(
                "Error modificando ejercicio:",
                error.message
            );

            setError(
                "No se ha podido modificar el ejercicio."
            );

            return false;
        }

        const mappedExercise: Exercise = {
            id:
                updatedExercise.id,

            name:
                updatedExercise.name,

            description:
                updatedExercise.description ??
                undefined,

            category:
                updatedExercise.category as Exercise["category"],

            muscles:
                updatedExercise.muscles ??
                [],

            joints:
                updatedExercise.joints ??
                [],

            isSystem:
                updatedExercise.is_system,
        };

        setExercises(
            (currentExercises) =>
                currentExercises
                    .map(
                        (exercise) =>
                            exercise.id === exerciseId
                                ? mappedExercise
                                : exercise
                    )
                    .sort((a, b) =>
                        a.name.localeCompare(
                            b.name,
                            "es",
                            {
                                sensitivity: "base",
                            }
                        )
                    )
        );
        return true;
    }

    async function deleteExercise(
        exerciseId: number
    ) {
        if (!user) {
            setError(
                "Debes iniciar sesión para eliminar ejercicios."
            );

            return false;
        }

        setError(null);

        const { error } =
            await supabase
                .from("exercises")
                .delete()
                .eq(
                    "id",
                    exerciseId
                )
                .eq(
                    "trainer_id",
                    user.id
                )
                .eq(
                    "is_system",
                    false
                );

        if (error) {
            console.log(
                "Error eliminando ejercicio:",
                error.code,
                error.message,
                error.details
            );

            if (error.code === "23503") {
                setError(
                    "No puedes eliminar este ejercicio porque está siendo utilizado en una sesión o como alternativa."
                );
            } else {
                setError(
                    "No se ha podido eliminar el ejercicio."
                );
            }

            return false;
        }

        setExercises(
            (currentExercises) =>
                currentExercises.filter(
                    (exercise) =>
                        exercise.id !== exerciseId
                )
        );

        return true;
    }

    return (
        <ExercisesContext.Provider
            value={{
                exercises,
                loading,
                error,
                addExercise,
                updateExercise,
                deleteExercise,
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