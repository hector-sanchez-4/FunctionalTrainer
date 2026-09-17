import { Exercise, ExerciseCategory } from "../types/Exercise";

/*Catálogo de ejercicios con músculos y articulaciones implicados*/
export const exercises: Exercise[] = [
    {
        id: 1,
        name: "Sentadilla",
        muscles: ["cuadriceps", "gluteos", "isquiotibiales", "aductores"],
        joints: ["rodilla", "cadera", "tobillo"],
        category: "pierna" 

    },

    {
        id: 2,
        name: "Press banca",
        muscles: [
            "pectoral",
            "triceps",
            "deltoides anterior"
        ],
        joints: [
            "hombro",
            "codo",
            "muñeca"
        ],
        category: "empuje"
    },

    {
    id: 3,

    name: "Remo",

    category: "tiron",

    muscles: [
      "dorsal ancho",
      "romboides",
      "trapecio",
      "biceps",
      "deltoides posterior",
    ],

    joints: [
      "hombro",
      "codo",
    ],
  },

  {
    id: 4,

    name: "Plancha",

    category: "core",

    muscles: [
      "recto abdominal",
      "transverso abdominal",
      "oblicuos",
    ],

    joints: [
      "hombro",
      "codo",
    ],
  },

  {
    id: 5,

    name: "Hip thrust",

    category: "pierna",

    muscles: [
      "gluteos",
      "isquiotibiales",
    ],

    joints: [
      "cadera",
    ],
  },

  {
    id: 6,

    name: "Press triceps en polea",

    category: "empuje",

    muscles: [
      "triceps",
    ],

    joints: [
      "codo",
    ],
  },
];