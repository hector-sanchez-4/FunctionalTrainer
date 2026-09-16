import { Client } from "../types/Client";
import { Injury } from "../types/Injury";
import { Exercise } from "../types/Exercise";
import { TrainingClass } from "../types/TrainingClass";
import { TrainingSession } from "../types/TrainingSession";
import { SessionExercise } from "../types/SessionExercise";
import { ExerciseOverride } from "../types/ExerciseOverride";


/* =====================================================
   ALUMNOS
===================================================== */

export const clients: Client[] = [
  {
    id: 1,
    name: "Juan",
    surname: "García",
    notes: "Está empezando con entrenamiento de fuerza",
  },
  {
    id: 2,
    name: "María",
    surname: "López",
    notes: "Entrena desde hace dos años",
  },
  {
    id: 3,
    name: "Carlos",
    surname: "Martín",
  },
  {
    id: 4,
    name: "Ana",
    surname: "Ruiz",
  },
];


/* =====================================================
   LESIONES
===================================================== */

export const injuries: Injury[] = [
  {
    id: 1,
    clientId: 1,
    name: "Molestias hombro derecho",
    description: "Molestias al elevar el brazo",
    bodyRegions: ["hombro"],
  },
  {
    id: 2,
    clientId: 2,
    name: "Molestias rodilla izquierda",
    bodyRegions: ["rodilla"],
  },
];


/* =====================================================
   EJERCICIOS DISPONIBLES
===================================================== */

export const exercises: Exercise[] = [
  {
    id: 1,
    name: "Sentadilla",
    bodyRegions: [
      "rodilla",
      "cuadriceps",
      "gluteos",
      "cadera",
    ],
  },

  {
    id: 2,
    name: "Press banca",
    bodyRegions: [
      "pectoral",
      "hombro",
      "triceps",
      "codo",
    ],
  },

  {
    id: 3,
    name: "Remo",
    bodyRegions: [
      "espalda",
      "biceps",
      "hombro",
    ],
  },

  {
    id: 4,
    name: "Plancha",
    bodyRegions: [
      "core",
      "hombro",
    ],
  },

  {
    id: 5,
    name: "Hip thrust",
    bodyRegions: [
      "gluteos",
      "cadera",
    ],
  },

  {
    id: 6,
    name: "Press tríceps en polea",
    bodyRegions: [
      "triceps",
      "codo",
    ],
  },
];


/* =====================================================
   CLASES RECURRENTES
===================================================== */

export const trainingClasses: TrainingClass[] = [
  {
    id: 1,
    name: "Funcional mañana",

    dayOfWeek: "Miércoles",

    startTime: "09:00",
    endTime: "10:00",

    clientIds: [1, 2, 3, 4],
  },
];


/* =====================================================
   SESIONES PROGRAMADAS
===================================================== */

export const trainingSessions: TrainingSession[] = [
  {
    id: 1,

    trainingClassId: 1,

    date: "2026-09-23",

    status: "planeada",
  },

  {
    id: 2,

    trainingClassId: 1,

    date: "2026-09-30",

    status: "planeada",
  },
];


/* =====================================================
   EJERCICIOS PLANIFICADOS
===================================================== */

export const sessionExercises: SessionExercise[] = [
  {
    id: 1,

    sessionId: 1,
    exerciseId: 1,

    order: 1,

    sets: 4,
    reps: 10,
  },

  {
    id: 2,

    sessionId: 1,
    exerciseId: 2,

    order: 2,

    sets: 4,
    reps: 10,
  },

  {
    id: 3,

    sessionId: 1,
    exerciseId: 3,

    order: 3,

    sets: 3,
    reps: 12,
  },
];


/* =====================================================
   ADAPTACIONES
===================================================== */

export const exerciseOverrides: ExerciseOverride[] = [
  {
    id: 1,

    sessionExerciseId: 2,

    clientId: 1,

    replacementExerciseId: 6,

    notes: "Alternativa por molestias de hombro",
  },

  {
    id: 2,

    sessionExerciseId: 1,

    clientId: 2,

    replacementExerciseId: 5,

    notes: "Alternativa por molestias de rodilla",
  },
];