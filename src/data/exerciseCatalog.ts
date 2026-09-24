import { Exercise } from "../types/Exercise";

/*Catálogo de ejercicios con músculos y articulaciones implicados*/
export const exercises: Exercise[] = [
    {
        id: 1,
        name: "Sentadilla",
        muscles: [
            "cuadriceps",
            "gluteos",
            "isquiotibiales",
            "aductores"
        ],
        joints: [
            "rodilla",
            "cadera",
            "tobillo"
        ],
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

    {
        id: 7,
        name: "Sentadilla goblet",
        category: "pierna",
        muscles: [
            "cuadriceps",
            "gluteos",
            "isquiotibiales",
            "aductores",
        ],
        joints: [
            "cadera",
            "rodilla",
            "tobillo",
        ],
    },

    {
        id: 8,
        name: "Sentadilla frontal",
        category: "pierna",
        muscles: [
            "cuadriceps",
            "gluteos",
            "erectores espinales",
        ],
        joints: [
            "cadera",
            "rodilla",
            "tobillo",
        ],
    },

    {
        id: 9,
        name: "Sentadilla sumo",
        category: "pierna",
        muscles: [
            "cuadriceps",
            "gluteos",
            "aductores",
            "isquiotibiales",
        ],
        joints: [
            "cadera",
            "rodilla",
            "tobillo",
        ],
    },

    {
        id: 10,
        name: "Zancadas",
        category: "pierna",
        muscles: [
            "cuadriceps",
            "gluteos",
            "isquiotibiales",
        ],
        joints: [
            "cadera",
            "rodilla",
            "tobillo",
        ],
    },

    {
        id: 11,
        name: "Zancada hacia atrás",
        category: "pierna",
        muscles: [
            "cuadriceps",
            "gluteos",
            "isquiotibiales",
        ],
        joints: [
            "cadera",
            "rodilla",
            "tobillo",
        ],
    },

    {
        id: 12,
        name: "Sentadilla búlgara",
        category: "pierna",
        muscles: [
            "cuadriceps",
            "gluteos",
            "isquiotibiales",
        ],
        joints: [
            "cadera",
            "rodilla",
            "tobillo",
        ],
    },

    {
        id: 13,
        name: "Step up",
        category: "pierna",
        muscles: [
            "cuadriceps",
            "gluteos",
            "isquiotibiales",
        ],
        joints: [
            "cadera",
            "rodilla",
            "tobillo",
        ],
    },

    {
        id: 14,
        name: "Peso muerto convencional",
        category: "pierna",
        muscles: [
            "gluteos",
            "isquiotibiales",
            "erectores espinales",
            "trapecio",
        ],
        joints: [
            "cadera",
            "rodilla",
            "columna lumbar",
        ],
    },

    {
        id: 15,
        name: "Peso muerto rumano",
        category: "pierna",
        muscles: [
            "gluteos",
            "isquiotibiales",
            "erectores espinales",
        ],
        joints: [
            "cadera",
            "rodilla",
            "columna lumbar",
        ],
    },

    {
        id: 16,
        name: "Peso muerto sumo",
        category: "pierna",
        muscles: [
            "gluteos",
            "isquiotibiales",
            "aductores",
            "cuadriceps",
            "erectores espinales",
        ],
        joints: [
            "cadera",
            "rodilla",
            "columna lumbar",
        ],
    },

    {
        id: 17,
        name: "Buenos días",
        category: "pierna",
        muscles: [
            "isquiotibiales",
            "gluteos",
            "erectores espinales",
        ],
        joints: [
            "cadera",
            "columna lumbar",
        ],
    },

    {
        id: 18,
        name: "Puente de glúteos",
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
        id: 19,
        name: "Extensión de cuádriceps",
        category: "pierna",
        muscles: [
            "cuadriceps",
        ],
        joints: [
            "rodilla",
        ],
    },

    {
        id: 20,
        name: "Curl femoral",
        category: "pierna",
        muscles: [
            "isquiotibiales",
        ],
        joints: [
            "rodilla",
        ],
    },

    {
        id: 21,
        name: "Elevación de gemelos",
        category: "pierna",
        muscles: [
            "gemelos",
        ],
        joints: [
            "tobillo",
        ],
    },

    {
        id: 22,
        name: "Sentadilla isométrica en pared",
        category: "pierna",
        muscles: [
            "cuadriceps",
            "gluteos",
        ],
        joints: [
            "cadera",
            "rodilla",
        ],
    },

    {
        id: 23,
        name: "Zancada lateral",
        category: "pierna",
        muscles: [
            "cuadriceps",
            "gluteos",
            "aductores",
        ],
        joints: [
            "cadera",
            "rodilla",
            "tobillo",
        ],
    },

    {
        id: 24,
        name: "Press militar",
        category: "empuje",
        muscles: [
            "deltoides anterior",
            "deltoides lateral",
            "triceps",
            "trapecio",
        ],
        joints: [
            "hombro",
            "codo",
            "muñeca",
        ],
    },

    {
        id: 25,
        name: "Press de hombros con mancuernas",
        category: "empuje",
        muscles: [
            "deltoides anterior",
            "deltoides lateral",
            "triceps",
        ],
        joints: [
            "hombro",
            "codo",
            "muñeca",
        ],
    },

    {
        id: 26,
        name: "Flexiones",
        category: "empuje",
        muscles: [
            "pectoral",
            "triceps",
            "deltoides anterior",
        ],
        joints: [
            "hombro",
            "codo",
            "muñeca",
        ],
    },

    {
        id: 27,
        name: "Flexiones inclinadas",
        category: "empuje",
        muscles: [
            "pectoral",
            "triceps",
            "deltoides anterior",
        ],
        joints: [
            "hombro",
            "codo",
            "muñeca",
        ],
    },

    {
        id: 28,
        name: "Fondos en paralelas",
        category: "empuje",
        muscles: [
            "pectoral",
            "triceps",
            "deltoides anterior",
        ],
        joints: [
            "hombro",
            "codo",
            "muñeca",
        ],
    },

    {
        id: 29,
        name: "Press banca inclinado",
        category: "empuje",
        muscles: [
            "pectoral",
            "deltoides anterior",
            "triceps",
        ],
        joints: [
            "hombro",
            "codo",
            "muñeca",
        ],
    },

    {
        id: 30,
        name: "Press banca con mancuernas",
        category: "empuje",
        muscles: [
            "pectoral",
            "deltoides anterior",
            "triceps",
        ],
        joints: [
            "hombro",
            "codo",
            "muñeca",
        ],
    },

    {
        id: 31,
        name: "Aperturas con mancuernas",
        category: "empuje",
        muscles: [
            "pectoral",
            "deltoides anterior",
        ],
        joints: [
            "hombro",
        ],
    },

    {
        id: 32,
        name: "Elevaciones laterales",
        category: "empuje",
        muscles: [
            "deltoides lateral",
            "trapecio",
        ],
        joints: [
            "hombro",
        ],
    },

    {
        id: 33,
        name: "Elevaciones frontales",
        category: "empuje",
        muscles: [
            "deltoides anterior",
        ],
        joints: [
            "hombro",
        ],
    },

    {
        id: 34,
        name: "Extensión de triceps sobre la cabeza",
        category: "empuje",
        muscles: [
            "triceps",
        ],
        joints: [
            "hombro",
            "codo",
        ],
    },

    {
        id: 35,
        name: "Flexiones diamante",
        category: "empuje",
        muscles: [
            "triceps",
            "pectoral",
            "deltoides anterior",
        ],
        joints: [
            "hombro",
            "codo",
            "muñeca",
        ],
    },

    {
        id: 36,
        name: "Dominadas",
        category: "tiron",
        muscles: [
            "dorsal ancho",
            "biceps",
            "romboides",
            "trapecio",
            "deltoides posterior",
        ],
        joints: [
            "hombro",
            "codo",
        ],
    },

    {
        id: 37,
        name: "Dominadas asistidas",
        category: "tiron",
        muscles: [
            "dorsal ancho",
            "biceps",
            "romboides",
            "trapecio",
        ],
        joints: [
            "hombro",
            "codo",
        ],
    },

    {
        id: 38,
        name: "Jalón al pecho",
        category: "tiron",
        muscles: [
            "dorsal ancho",
            "biceps",
            "romboides",
            "trapecio",
        ],
        joints: [
            "hombro",
            "codo",
        ],
    },

    {
        id: 39,
        name: "Remo sentado en polea",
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
        id: 40,
        name: "Remo con mancuerna",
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
        id: 41,
        name: "Remo invertido",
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
        id: 42,
        name: "Face pull",
        category: "tiron",
        muscles: [
            "deltoides posterior",
            "romboides",
            "trapecio",
        ],
        joints: [
            "hombro",
            "codo",
        ],
    },

    {
        id: 43,
        name: "Pájaros con mancuernas",
        category: "tiron",
        muscles: [
            "deltoides posterior",
            "romboides",
            "trapecio",
        ],
        joints: [
            "hombro",
        ],
    },

    {
        id: 44,
        name: "Curl de biceps",
        category: "tiron",
        muscles: [
            "biceps",
        ],
        joints: [
            "codo",
            "muñeca",
        ],
    },

    {
        id: 45,
        name: "Curl martillo",
        category: "tiron",
        muscles: [
            "biceps",
        ],
        joints: [
            "codo",
            "muñeca",
        ],
    },

    {
        id: 46,
        name: "Encogimientos de hombros",
        category: "tiron",
        muscles: [
            "trapecio",
        ],
        joints: [
            "hombro",
        ],
    },

    {
        id: 47,
        name: "Crunch abdominal",
        category: "core",
        muscles: [
            "recto abdominal",
        ],
        joints: [
            "columna lumbar",
        ],
    },

    {
        id: 48,
        name: "Crunch inverso",
        category: "core",
        muscles: [
            "recto abdominal",
            "transverso abdominal",
        ],
        joints: [
            "cadera",
            "columna lumbar",
        ],
    },

    {
        id: 49,
        name: "Dead bug",
        category: "core",
        muscles: [
            "recto abdominal",
            "transverso abdominal",
            "oblicuos",
        ],
        joints: [
            "cadera",
            "hombro",
            "columna lumbar",
        ],
    },

    {
        id: 50,
        name: "Bird dog",
        category: "core",
        muscles: [
            "transverso abdominal",
            "oblicuos",
            "erectores espinales",
            "gluteos",
        ],
        joints: [
            "cadera",
            "hombro",
            "columna lumbar",
        ],
    },

    {
        id: 51,
        name: "Plancha lateral",
        category: "core",
        muscles: [
            "oblicuos",
            "transverso abdominal",
            "recto abdominal",
        ],
        joints: [
            "hombro",
            "codo",
        ],
    },

    {
        id: 52,
        name: "Hollow hold",
        category: "core",
        muscles: [
            "recto abdominal",
            "transverso abdominal",
        ],
        joints: [
            "cadera",
            "columna lumbar",
        ],
    },

    {
        id: 53,
        name: "Russian twist",
        category: "core",
        muscles: [
            "oblicuos",
            "recto abdominal",
            "transverso abdominal",
        ],
        joints: [
            "columna toracica",
            "columna lumbar",
        ],
    },

    {
        id: 54,
        name: "Pallof press",
        category: "core",
        muscles: [
            "oblicuos",
            "transverso abdominal",
            "recto abdominal",
        ],
        joints: [
            "hombro",
            "codo",
        ],
    },

    {
        id: 55,
        name: "Superman",
        category: "core",
        muscles: [
            "erectores espinales",
            "gluteos",
        ],
        joints: [
            "columna lumbar",
            "cadera",
            "hombro",
        ],
    },

    {
        id: 56,
        name: "Mountain climbers",
        category: "cardio",
        muscles: [
            "cuadriceps",
            "gluteos",
            "recto abdominal",
            "transverso abdominal",
            "deltoides anterior",
        ],
        joints: [
            "cadera",
            "rodilla",
            "tobillo",
            "hombro",
            "muñeca",
        ],
    },

    {
        id: 57,
        name: "Jumping jacks",
        category: "cardio",
        muscles: [
            "cuadriceps",
            "gluteos",
            "gemelos",
            "deltoides lateral",
        ],
        joints: [
            "cadera",
            "rodilla",
            "tobillo",
            "hombro",
        ],
    },

    {
        id: 58,
        name: "Rodillas altas",
        category: "cardio",
        muscles: [
            "cuadriceps",
            "gluteos",
            "gemelos",
            "recto abdominal",
        ],
        joints: [
            "cadera",
            "rodilla",
            "tobillo",
        ],
    },

    {
        id: 59,
        name: "Burpees",
        category: "cuerpo_completo",
        muscles: [
            "pectoral",
            "triceps",
            "deltoides anterior",
            "cuadriceps",
            "gluteos",
            "gemelos",
            "recto abdominal",
        ],
        joints: [
            "hombro",
            "codo",
            "muñeca",
            "cadera",
            "rodilla",
            "tobillo",
        ],
    },

    {
        id: 60,
        name: "Saltar a la comba",
        category: "cardio",
        muscles: [
            "gemelos",
            "cuadriceps",
        ],
        joints: [
            "tobillo",
            "rodilla",
            "muñeca",
        ],
    },

    {
        id: 61,
        name: "Sentadilla con salto",
        category: "cardio",
        muscles: [
            "cuadriceps",
            "gluteos",
            "isquiotibiales",
            "gemelos",
        ],
        joints: [
            "cadera",
            "rodilla",
            "tobillo",
        ],
    },

    {
        id: 62,
        name: "Salto al cajón",
        category: "cardio",
        muscles: [
            "cuadriceps",
            "gluteos",
            "isquiotibiales",
            "gemelos",
        ],
        joints: [
            "cadera",
            "rodilla",
            "tobillo",
        ],
    },

    {
        id: 63,
        name: "Bear crawl",
        category: "cuerpo_completo",
        muscles: [
            "deltoides anterior",
            "triceps",
            "recto abdominal",
            "transverso abdominal",
            "cuadriceps",
            "gluteos",
        ],
        joints: [
            "hombro",
            "codo",
            "muñeca",
            "cadera",
            "rodilla",
        ],
    },

    {
        id: 64,
        name: "Kettlebell swing",
        category: "cuerpo_completo",
        muscles: [
            "gluteos",
            "isquiotibiales",
            "erectores espinales",
            "recto abdominal",
            "deltoides anterior",
        ],
        joints: [
            "cadera",
            "rodilla",
            "hombro",
            "columna lumbar",
        ],
    },

    {
        id: 65,
        name: "Thruster",
        category: "cuerpo_completo",
        muscles: [
            "cuadriceps",
            "gluteos",
            "deltoides anterior",
            "deltoides lateral",
            "triceps",
            "recto abdominal",
        ],
        joints: [
            "cadera",
            "rodilla",
            "tobillo",
            "hombro",
            "codo",
            "muñeca",
        ],
    },

    {
        id: 66,
        name: "Farmer walk",
        category: "cuerpo_completo",
        muscles: [
            "trapecio",
            "recto abdominal",
            "transverso abdominal",
            "oblicuos",
            "gluteos",
            "cuadriceps",
            "gemelos",
        ],
        joints: [
            "hombro",
            "muñeca",
            "cadera",
            "rodilla",
            "tobillo",
        ],
    },

    {
        id: 67,
        name: "Remo ergómetro",
        category: "cardio",
        muscles: [
            "cuadriceps",
            "gluteos",
            "dorsal ancho",
            "romboides",
            "biceps",
            "erectores espinales",
        ],
        joints: [
            "cadera",
            "rodilla",
            "tobillo",
            "hombro",
            "codo",
        ],
    },

    {
        id: 68,
        name: "Bicicleta estática",
        category: "cardio",
        muscles: [
            "cuadriceps",
            "gluteos",
            "isquiotibiales",
            "gemelos",
        ],
        joints: [
            "cadera",
            "rodilla",
            "tobillo",
        ],
    },

    {
        id: 69,
        name: "Rotación torácica",
        category: "movilidad",
        muscles: [
            "oblicuos",
            "erectores espinales",
        ],
        joints: [
            "columna toracica",
        ],
    },

    {
        id: 70,
        name: "Movilidad de hombros",
        category: "movilidad",
        muscles: [
            "deltoides anterior",
            "deltoides lateral",
            "deltoides posterior",
            "trapecio",
        ],
        joints: [
            "hombro",
        ],
    },

    {
        id: 71,
        name: "Movilidad de tobillo",
        category: "movilidad",
        muscles: [
            "gemelos",
        ],
        joints: [
            "tobillo",
        ],
    },

    {
        id: 72,
        name: "Sentadilla profunda de movilidad",
        category: "movilidad",
        muscles: [
            "aductores",
            "gluteos",
            "cuadriceps",
            "gemelos",
        ],
        joints: [
            "cadera",
            "rodilla",
            "tobillo",
        ],
    },
];