import { useMemo, useState } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { AuthLayout } from "../components/AuthLayout";
import { useNavigate } from "react-router-dom";
import { validateEmail, validatePassword } from "../utils";
import type { LoginFormValues } from "../types";
import { AuthInputField } from "../components/AuthInputField";

const initialValues: LoginFormValues = {
  email: "",
  password: "",
  remember: false,
};

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [values, setValues] = useState<LoginFormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof LoginFormValues, string>>>({});
  const navigate = useNavigate();

  const canSubmit = useMemo(() => {
    return validateEmail(values.email.trim()) && validatePassword(values.password);
  }, [values.email, values.password]);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = event.target;
    const nextValue = type === "checkbox" ? checked : value;
    setValues((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    if (name === "email") {
      setErrors((prev) => ({ ...prev, email: validateEmail(value.trim()) ? "" : "Ingresa un correo válido" }));
    }

    if (name === "password") {
      setErrors((prev) => ({ ...prev, password: validatePassword(value) ? "" : "La contraseña debe tener al menos 8 caracteres, incluidas mayúsculas, minúsculas y un número" }));
    }
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors = {
      email: validateEmail(values.email.trim()) ? "" : "Ingresa un correo válido",
      password: validatePassword(values.password) ? "" : "La contraseña debe tener al menos 8 caracteres, incluidas mayúsculas, minúsculas y un número",
    };
    setErrors(nextErrors);
    if (!nextErrors.email && !nextErrors.password) {
      window.localStorage.setItem("panorama-auth", JSON.stringify({ isAuthenticated: true, email: values.email }));
      navigate("/app");
    }
  }

  return (
    <AuthLayout
      title="Inicia sesión"
      subtitle="Accede a la plataforma de PANORAMA para explorar lugares, gestionar perfiles y participar en la comunidad."
      footerText="¿No tienes cuenta?"
      footerLink="/registro"
      footerLinkLabel="Crea una cuenta"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <AuthInputField
          label="Correo electrónico"
          name="email"
          value={values.email}
          onChange={handleChange}
          placeholder="tu@correo.com"
          type="email"
          autoComplete="email"
          error={errors.email}
          icon={<Mail size={18} className={errors.email ? "text-red-500" : "text-[#c7994f]"} />}
        />

        <AuthInputField
          label="Contraseña"
          name="password"
          value={values.password}
          onChange={handleChange}
          placeholder="••••••••"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          error={errors.password}
          icon={<Lock size={18} className={errors.password ? "text-red-500" : "text-[#c7994f]"} />}
          rightContent={
            <button type="button" onClick={() => setShowPassword((prev) => !prev)} className="text-slate-500" aria-label="Mostrar u ocultar contraseña">
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
        />

        <div className="flex items-center justify-between text-sm text-slate-600">
          <label className="flex items-center gap-2">
            <input name="remember" checked={values.remember} onChange={handleChange} type="checkbox" className="rounded border-black/10" />
            <span>Recordarme</span>
          </label>
          <a href="#" className="font-semibold text-[#07131f] hover:text-[#c7994f]">
            ¿Olvidaste tu contraseña?
          </a>
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#07131f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#12253f] disabled:cursor-not-allowed disabled:opacity-60"
        >
          Ingresar a la plataforma
        </button>
      </form>
    </AuthLayout>
  );
}
