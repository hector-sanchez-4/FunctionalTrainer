export function translateAuthError(
  message: string
): string {
  switch (message) {
    case "Invalid login credentials":
      return "Correo o contraseña incorrectos.";

    case "Email not confirmed":
      return "Debes confirmar tu correo electrónico antes de iniciar sesión.";

    case "User already registered":
      return "Ya existe una cuenta con este correo electrónico.";

    case "Password should be at least 6 characters":
      return "La contraseña debe tener al menos 6 caracteres.";

    case "Unable to validate email address: invalid format":
      return "Introduce un correo electrónico válido.";

    default:
      return "Ha ocurrido un error. Inténtalo de nuevo.";
  }
}