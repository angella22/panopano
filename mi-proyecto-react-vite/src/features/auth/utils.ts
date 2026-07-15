export function validateEmail(value: string) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value.trim());
}

export function validateFullName(value: string) {
  const normalized = value.trim();
  return normalized.length >= 2 && /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s.'-]+$/.test(normalized);
}

export function validatePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

export function validatePassword(value: string) {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(value);
}

export function validateConfirmPassword(value: string, password: string) {
  return value.length > 0 && value === password;
}

export function getPasswordStrength(value: string) {
  let score = 0;
  if (value.length >= 8) score += 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1;
  if (/\d/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;

  if (score <= 1) {
    return { label: "Débil", color: "text-red-600" };
  }
  if (score <= 2) {
    return { label: "Media", color: "text-amber-600" };
  }
  if (score <= 3) {
    return { label: "Fuerte", color: "text-emerald-600" };
  }
  return { label: "Muy fuerte", color: "text-emerald-700" };
}
