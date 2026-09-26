begin;

insert into public.exercises (
  id,
  trainer_id,
  name,
  description,
  category,
  muscles,
  joints,
  is_system
)
values
(
  1,
  null,
  'Sentadilla',
  null,
  'pierna',
  array['cuadriceps', 'gluteos', 'isquiotibiales', 'aductores'],
  array['rodilla', 'cadera', 'tobillo'],
  true
),
(
  2,
  null,
  'Press banca',
  null,
  'empuje',
  array['pectoral', 'triceps', 'deltoides anterior'],
  array['hombro', 'codo', 'muñeca'],
  true
),
(
  3,
  null,
  'Remo',
  null,
  'tiron',
  array['dorsal ancho', 'romboides', 'trapecio', 'biceps', 'deltoides posterior'],
  array['hombro', 'codo'],
  true
),
(
  4,
  null,
  'Plancha',
  null,
  'core',
  array['recto abdominal', 'transverso abdominal', 'oblicuos'],
  array['hombro', 'codo'],
  true
),
(
  5,
  null,
  'Hip thrust',
  null,
  'pierna',
  array['gluteos', 'isquiotibiales'],
  array['cadera'],
  true
),
(
  6,
  null,
  'Press triceps en polea',
  null,
  'empuje',
  array['triceps'],
  array['codo'],
  true
),
(
  7,
  null,
  'Sentadilla goblet',
  null,
  'pierna',
  array['cuadriceps', 'gluteos', 'isquiotibiales', 'aductores'],
  array['cadera', 'rodilla', 'tobillo'],
  true
),
(
  8,
  null,
  'Sentadilla frontal',
  null,
  'pierna',
  array['cuadriceps', 'gluteos', 'erectores espinales'],
  array['cadera', 'rodilla', 'tobillo'],
  true
),
(
  9,
  null,
  'Sentadilla sumo',
  null,
  'pierna',
  array['cuadriceps', 'gluteos', 'aductores', 'isquiotibiales'],
  array['cadera', 'rodilla', 'tobillo'],
  true
),
(
  10,
  null,
  'Zancadas',
  null,
  'pierna',
  array['cuadriceps', 'gluteos', 'isquiotibiales'],
  array['cadera', 'rodilla', 'tobillo'],
  true
),
(
  11,
  null,
  'Zancada hacia atrás',
  null,
  'pierna',
  array['cuadriceps', 'gluteos', 'isquiotibiales'],
  array['cadera', 'rodilla', 'tobillo'],
  true
),
(
  12,
  null,
  'Sentadilla búlgara',
  null,
  'pierna',
  array['cuadriceps', 'gluteos', 'isquiotibiales'],
  array['cadera', 'rodilla', 'tobillo'],
  true
),
(
  13,
  null,
  'Step up',
  null,
  'pierna',
  array['cuadriceps', 'gluteos', 'isquiotibiales'],
  array['cadera', 'rodilla', 'tobillo'],
  true
),
(
  14,
  null,
  'Peso muerto convencional',
  null,
  'pierna',
  array['gluteos', 'isquiotibiales', 'erectores espinales', 'trapecio'],
  array['cadera', 'rodilla', 'columna lumbar'],
  true
),
(
  15,
  null,
  'Peso muerto rumano',
  null,
  'pierna',
  array['gluteos', 'isquiotibiales', 'erectores espinales'],
  array['cadera', 'rodilla', 'columna lumbar'],
  true
),
(
  16,
  null,
  'Peso muerto sumo',
  null,
  'pierna',
  array['gluteos', 'isquiotibiales', 'aductores', 'cuadriceps', 'erectores espinales'],
  array['cadera', 'rodilla', 'columna lumbar'],
  true
),
(
  17,
  null,
  'Buenos días',
  null,
  'pierna',
  array['isquiotibiales', 'gluteos', 'erectores espinales'],
  array['cadera', 'columna lumbar'],
  true
),
(
  18,
  null,
  'Puente de glúteos',
  null,
  'pierna',
  array['gluteos', 'isquiotibiales'],
  array['cadera'],
  true
),
(
  19,
  null,
  'Extensión de cuádriceps',
  null,
  'pierna',
  array['cuadriceps'],
  array['rodilla'],
  true
),
(
  20,
  null,
  'Curl femoral',
  null,
  'pierna',
  array['isquiotibiales'],
  array['rodilla'],
  true
),
(
  21,
  null,
  'Elevación de gemelos',
  null,
  'pierna',
  array['gemelos'],
  array['tobillo'],
  true
),
(
  22,
  null,
  'Sentadilla isométrica en pared',
  null,
  'pierna',
  array['cuadriceps', 'gluteos'],
  array['cadera', 'rodilla'],
  true
),
(
  23,
  null,
  'Zancada lateral',
  null,
  'pierna',
  array['cuadriceps', 'gluteos', 'aductores'],
  array['cadera', 'rodilla', 'tobillo'],
  true
),
(
  24,
  null,
  'Press militar',
  null,
  'empuje',
  array['deltoides anterior', 'deltoides lateral', 'triceps', 'trapecio'],
  array['hombro', 'codo', 'muñeca'],
  true
),
(
  25,
  null,
  'Press de hombros con mancuernas',
  null,
  'empuje',
  array['deltoides anterior', 'deltoides lateral', 'triceps'],
  array['hombro', 'codo', 'muñeca'],
  true
),
(
  26,
  null,
  'Flexiones',
  null,
  'empuje',
  array['pectoral', 'triceps', 'deltoides anterior'],
  array['hombro', 'codo', 'muñeca'],
  true
),
(
  27,
  null,
  'Flexiones inclinadas',
  null,
  'empuje',
  array['pectoral', 'triceps', 'deltoides anterior'],
  array['hombro', 'codo', 'muñeca'],
  true
),
(
  28,
  null,
  'Fondos en paralelas',
  null,
  'empuje',
  array['pectoral', 'triceps', 'deltoides anterior'],
  array['hombro', 'codo', 'muñeca'],
  true
),
(
  29,
  null,
  'Press banca inclinado',
  null,
  'empuje',
  array['pectoral', 'deltoides anterior', 'triceps'],
  array['hombro', 'codo', 'muñeca'],
  true
),
(
  30,
  null,
  'Press banca con mancuernas',
  null,
  'empuje',
  array['pectoral', 'deltoides anterior', 'triceps'],
  array['hombro', 'codo', 'muñeca'],
  true
),
(
  31,
  null,
  'Aperturas con mancuernas',
  null,
  'empuje',
  array['pectoral', 'deltoides anterior'],
  array['hombro'],
  true
),
(
  32,
  null,
  'Elevaciones laterales',
  null,
  'empuje',
  array['deltoides lateral', 'trapecio'],
  array['hombro'],
  true
),
(
  33,
  null,
  'Elevaciones frontales',
  null,
  'empuje',
  array['deltoides anterior'],
  array['hombro'],
  true
),
(
  34,
  null,
  'Extensión de triceps sobre la cabeza',
  null,
  'empuje',
  array['triceps'],
  array['hombro', 'codo'],
  true
),
(
  35,
  null,
  'Flexiones diamante',
  null,
  'empuje',
  array['triceps', 'pectoral', 'deltoides anterior'],
  array['hombro', 'codo', 'muñeca'],
  true
),
(
  36,
  null,
  'Dominadas',
  null,
  'tiron',
  array['dorsal ancho', 'biceps', 'romboides', 'trapecio', 'deltoides posterior'],
  array['hombro', 'codo'],
  true
),
(
  37,
  null,
  'Dominadas asistidas',
  null,
  'tiron',
  array['dorsal ancho', 'biceps', 'romboides', 'trapecio'],
  array['hombro', 'codo'],
  true
),
(
  38,
  null,
  'Jalón al pecho',
  null,
  'tiron',
  array['dorsal ancho', 'biceps', 'romboides', 'trapecio'],
  array['hombro', 'codo'],
  true
),
(
  39,
  null,
  'Remo sentado en polea',
  null,
  'tiron',
  array['dorsal ancho', 'romboides', 'trapecio', 'biceps', 'deltoides posterior'],
  array['hombro', 'codo'],
  true
),
(
  40,
  null,
  'Remo con mancuerna',
  null,
  'tiron',
  array['dorsal ancho', 'romboides', 'trapecio', 'biceps', 'deltoides posterior'],
  array['hombro', 'codo'],
  true
),
(
  41,
  null,
  'Remo invertido',
  null,
  'tiron',
  array['dorsal ancho', 'romboides', 'trapecio', 'biceps', 'deltoides posterior'],
  array['hombro', 'codo'],
  true
),
(
  42,
  null,
  'Face pull',
  null,
  'tiron',
  array['deltoides posterior', 'romboides', 'trapecio'],
  array['hombro', 'codo'],
  true
),
(
  43,
  null,
  'Pájaros con mancuernas',
  null,
  'tiron',
  array['deltoides posterior', 'romboides', 'trapecio'],
  array['hombro'],
  true
),
(
  44,
  null,
  'Curl de biceps',
  null,
  'tiron',
  array['biceps'],
  array['codo', 'muñeca'],
  true
),
(
  45,
  null,
  'Curl martillo',
  null,
  'tiron',
  array['biceps'],
  array['codo', 'muñeca'],
  true
),
(
  46,
  null,
  'Encogimientos de hombros',
  null,
  'tiron',
  array['trapecio'],
  array['hombro'],
  true
),
(
  47,
  null,
  'Crunch abdominal',
  null,
  'core',
  array['recto abdominal'],
  array['columna lumbar'],
  true
),
(
  48,
  null,
  'Crunch inverso',
  null,
  'core',
  array['recto abdominal', 'transverso abdominal'],
  array['cadera', 'columna lumbar'],
  true
),
(
  49,
  null,
  'Dead bug',
  null,
  'core',
  array['recto abdominal', 'transverso abdominal', 'oblicuos'],
  array['cadera', 'hombro', 'columna lumbar'],
  true
),
(
  50,
  null,
  'Bird dog',
  null,
  'core',
  array['transverso abdominal', 'oblicuos', 'erectores espinales', 'gluteos'],
  array['cadera', 'hombro', 'columna lumbar'],
  true
),
(
  51,
  null,
  'Plancha lateral',
  null,
  'core',
  array['oblicuos', 'transverso abdominal', 'recto abdominal'],
  array['hombro', 'codo'],
  true
),
(
  52,
  null,
  'Hollow hold',
  null,
  'core',
  array['recto abdominal', 'transverso abdominal'],
  array['cadera', 'columna lumbar'],
  true
),
(
  53,
  null,
  'Russian twist',
  null,
  'core',
  array['oblicuos', 'recto abdominal', 'transverso abdominal'],
  array['columna toracica', 'columna lumbar'],
  true
),
(
  54,
  null,
  'Pallof press',
  null,
  'core',
  array['oblicuos', 'transverso abdominal', 'recto abdominal'],
  array['hombro', 'codo'],
  true
),
(
  55,
  null,
  'Superman',
  null,
  'core',
  array['erectores espinales', 'gluteos'],
  array['columna lumbar', 'cadera', 'hombro'],
  true
),
(
  56,
  null,
  'Mountain climbers',
  null,
  'cardio',
  array['cuadriceps', 'gluteos', 'recto abdominal', 'transverso abdominal', 'deltoides anterior'],
  array['cadera', 'rodilla', 'tobillo', 'hombro', 'muñeca'],
  true
),
(
  57,
  null,
  'Jumping jacks',
  null,
  'cardio',
  array['cuadriceps', 'gluteos', 'gemelos', 'deltoides lateral'],
  array['cadera', 'rodilla', 'tobillo', 'hombro'],
  true
),
(
  58,
  null,
  'Rodillas altas',
  null,
  'cardio',
  array['cuadriceps', 'gluteos', 'gemelos', 'recto abdominal'],
  array['cadera', 'rodilla', 'tobillo'],
  true
),
(
  59,
  null,
  'Burpees',
  null,
  'cuerpo_completo',
  array['pectoral', 'triceps', 'deltoides anterior', 'cuadriceps', 'gluteos', 'gemelos', 'recto abdominal'],
  array['hombro', 'codo', 'muñeca', 'cadera', 'rodilla', 'tobillo'],
  true
),
(
  60,
  null,
  'Saltar a la comba',
  null,
  'cardio',
  array['gemelos', 'cuadriceps'],
  array['tobillo', 'rodilla', 'muñeca'],
  true
),
(
  61,
  null,
  'Sentadilla con salto',
  null,
  'cardio',
  array['cuadriceps', 'gluteos', 'isquiotibiales', 'gemelos'],
  array['cadera', 'rodilla', 'tobillo'],
  true
),
(
  62,
  null,
  'Salto al cajón',
  null,
  'cardio',
  array['cuadriceps', 'gluteos', 'isquiotibiales', 'gemelos'],
  array['cadera', 'rodilla', 'tobillo'],
  true
),
(
  63,
  null,
  'Bear crawl',
  null,
  'cuerpo_completo',
  array['deltoides anterior', 'triceps', 'recto abdominal', 'transverso abdominal', 'cuadriceps', 'gluteos'],
  array['hombro', 'codo', 'muñeca', 'cadera', 'rodilla'],
  true
),
(
  64,
  null,
  'Kettlebell swing',
  null,
  'cuerpo_completo',
  array['gluteos', 'isquiotibiales', 'erectores espinales', 'recto abdominal', 'deltoides anterior'],
  array['cadera', 'rodilla', 'hombro', 'columna lumbar'],
  true
),
(
  65,
  null,
  'Thruster',
  null,
  'cuerpo_completo',
  array['cuadriceps', 'gluteos', 'deltoides anterior', 'deltoides lateral', 'triceps', 'recto abdominal'],
  array['cadera', 'rodilla', 'tobillo', 'hombro', 'codo', 'muñeca'],
  true
),
(
  66,
  null,
  'Farmer walk',
  null,
  'cuerpo_completo',
  array['trapecio', 'recto abdominal', 'transverso abdominal', 'oblicuos', 'gluteos', 'cuadriceps', 'gemelos'],
  array['hombro', 'muñeca', 'cadera', 'rodilla', 'tobillo'],
  true
),
(
  67,
  null,
  'Remo ergómetro',
  null,
  'cardio',
  array['cuadriceps', 'gluteos', 'dorsal ancho', 'romboides', 'biceps', 'erectores espinales'],
  array['cadera', 'rodilla', 'tobillo', 'hombro', 'codo'],
  true
),
(
  68,
  null,
  'Bicicleta estática',
  null,
  'cardio',
  array['cuadriceps', 'gluteos', 'isquiotibiales', 'gemelos'],
  array['cadera', 'rodilla', 'tobillo'],
  true
),
(
  69,
  null,
  'Rotación torácica',
  null,
  'movilidad',
  array['oblicuos', 'erectores espinales'],
  array['columna toracica'],
  true
),
(
  70,
  null,
  'Movilidad de hombros',
  null,
  'movilidad',
  array['deltoides anterior', 'deltoides lateral', 'deltoides posterior', 'trapecio'],
  array['hombro'],
  true
),
(
  71,
  null,
  'Movilidad de tobillo',
  null,
  'movilidad',
  array['gemelos'],
  array['tobillo'],
  true
),
(
  72,
  null,
  'Sentadilla profunda de movilidad',
  null,
  'movilidad',
  array['aductores', 'gluteos', 'cuadriceps', 'gemelos'],
  array['cadera', 'rodilla', 'tobillo'],
  true
);

select setval(
  pg_get_serial_sequence(
    'public.exercises',
    'id'
  ),
  (
    select max(id)
    from public.exercises
  ),
  true
);

commit;