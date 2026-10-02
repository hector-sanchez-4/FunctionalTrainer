# FunctionalTrainer

FunctionalTrainer es una aplicación móvil desarrollada para facilitar la gestión y planificación de clases de entrenamiento funcional y fuerza.

La aplicación está orientada a entrenadores que necesitan gestionar alumnos, registrar lesiones o limitaciones y planificar entrenamientos teniendo en cuenta posibles conflictos entre los ejercicios seleccionados y las lesiones de los participantes.

## Funcionalidades

- Registro e inicio de sesión de entrenadores.
- Gestión de alumnos.
- Registro de lesiones y limitaciones por alumno.
- Creación y edición de clases recurrentes.
- Configuración de varios días semanales para una misma clase.
- Selección de horarios mediante selector nativo de hora.
- Asignación de alumnos a clases.
- Generación automática e incremental de próximas sesiones.
- Creación manual de sesiones.
- Separación entre próximas sesiones e historial de sesiones realizadas.
- Planificación de ejercicios para cada sesión.
- Reordenación y eliminación de ejercicios.
- Catálogo de ejercicios del sistema.
- Creación de ejercicios personalizados.
- Detección de conflictos entre ejercicios y lesiones de los alumnos.
- Asignación de ejercicios alternativos para alumnos concretos.
- Persistencia de datos mediante Supabase.
- Soporte para modo claro y oscuro.

## Tecnologías utilizadas

- React Native
- Expo
- Expo Router
- TypeScript
- Supabase
- PostgreSQL
- AsyncStorage
- Git y GitHub
- EAS Build

## Arquitectura general

La aplicación utiliza distintos contextos de React para gestionar las principales entidades:

- Autenticación
- Alumnos
- Lesiones
- Clases
- Sesiones
- Ejercicios
- Ejercicios de sesión
- Adaptaciones de ejercicios

Los datos persistentes se almacenan en Supabase y están protegidos mediante Row Level Security (RLS), de forma que cada entrenador únicamente puede acceder a sus propios datos.

## Base de datos

Entre las principales tablas utilizadas se encuentran:

- `clients`
- `injuries`
- `training_classes`
- `training_class_schedules`
- `class_clients`
- `training_sessions`
- `exercises`
- `session_exercises`
- `exercise_overrides`

El repositorio también contiene los scripts SQL utilizados durante el desarrollo en la carpeta:

```text
supabase/sql/
```

## Configuración del proyecto

### 1. Clonar el repositorio

```bash
git clone https://github.com/hector-sanchez-4/FunctionalTrainer
cd FunctionalTrainer
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
EXPO_PUBLIC_SUPABASE_URL=https://mbunzxwcuzjqicwmvgku.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_Y03d5176Ymt7ZStoJCcFZw_Lwh_HQIN
```

No deben incluirse claves privadas como `service_role` o claves `secret` dentro de la aplicación.

Puede utilizarse `.env.example` como referencia.

### 4. Iniciar la aplicación

```bash
npx expo start
```

La aplicación puede ejecutarse durante el desarrollo mediante Expo Go o las herramientas de desarrollo de Expo.

## Build para Android

Las builds se realizan utilizando EAS Build.

Para generar una versión de prueba instalable en Android:

```bash
eas build -p android --profile preview
```

Las variables de entorno correspondientes deben estar configuradas previamente en EAS.

## Seguridad

FunctionalTrainer utiliza autenticación de Supabase y políticas Row Level Security.

Las políticas RLS permiten aislar los datos de los diferentes entrenadores, evitando que un usuario pueda acceder a los alumnos, clases, lesiones
