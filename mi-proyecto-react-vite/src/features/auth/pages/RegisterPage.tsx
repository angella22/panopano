import { useMemo, useState } from "react";
import { ArrowRight, Eye, EyeOff, Lock, Mail, PhoneCall, ShieldCheck, UserCircle2 } from "lucide-react";
import { AuthLayout } from "../components/AuthLayout";
import { useNavigate } from "react-router-dom";
import { getPasswordStrength, validateConfirmPassword, validateEmail, validateFullName, validatePassword, validatePhone } from "../utils";
import type { RegisterFormValues } from "../types";
import { AuthInputField } from "../components/AuthInputField";

const initialValues: RegisterFormValues = {
  fullName: "",
  email: "",
  phone: "",
  role: "Viajero",
  password: "",
  confirmPassword: "",
};

export function RegisterPage() {
  const [values, setValues] = useState<RegisterFormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterFormValues, string>>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const canSubmit = useMemo(() => {
    return (
      validateFullName(values.fullName) &&
      validateEmail(values.email.trim()) &&
      validatePhone(values.phone) &&
      validatePassword(values.password) &&
      validateConfirmPassword(values.confirmPassword, values.password)
    );
  }, [values.confirmPassword, values.email, values.fullName, values.password, values.phone]);

  const passwordStrength = useMemo(() => getPasswordStrength(values.password), [values.password]);

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (name === "fullName") {
      setErrors((prev) => ({ ...prev, fullName: validateFullName(value) ? "" : "Ingresa un nombre real con al menos 2 caracteres" }));
    }
    if (name === "email") {
      setErrors((prev) => ({ ...prev, email: validateEmail(value.trim()) ? "" : "Ingresa un correo válido" }));
    }
    if (name === "phone") {
      setErrors((prev) => ({ ...prev, phone: validatePhone(value) ? "" : "Ingresa un teléfono válido" }));
    }
    if (name === "password") {
      setErrors((prev) => ({
        ...prev,
        password: validatePassword(value) ? "" : "Usa al menos 8 caracteres, una mayúscula, una minúscula y un número",
        confirmPassword: nextValues.confirmPassword && !validateConfirmPassword(nextValues.confirmPassword, value) ? "Las contraseñas no coinciden" : "",
      }));
    }
    if (name === "confirmPassword") {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: validateConfirmPassword(value, nextValues.password) ? "" : "Las contraseñas no coinciden",
      }));
    }
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors = {
      fullName: validateFullName(values.fullName) ? "" : "Ingresa un nombre real con al menos 2 caracteres",
      email: validateEmail(values.email.trim()) ? "" : "Ingresa un correo válido",
      phone: validatePhone(values.phone) ? "" : "Ingresa un teléfono válido",
      password: validatePassword(values.password) ? "" : "Usa al menos 8 caracteres, una mayúscula, una minúscula y un número",
      confirmPassword: validateConfirmPassword(values.confirmPassword, values.password) ? "" : "Las contraseñas no coinciden",
    };
    setErrors(nextErrors);
    if (!nextErrors.fullName && !nextErrors.email && !nextErrors.phone && !nextErrors.password && !nextErrors.confirmPassword) {
      window.localStorage.setItem("panorama-auth", JSON.stringify({ isAuthenticated: true, email: values.email, fullName: values.fullName }));
      navigate("/app");
    }
  }

  return (
    <AuthLayout
      title="Crea tu cuenta"
      subtitle="Únete a PANORAMA como viajero, negocio turístico, aliado institucional o usuario de la plataforma."
      footerText="¿Ya tienes cuenta?"
      footerLink="/login"
      footerLinkLabel="Inicia sesión"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <AuthInputField
          label="Nombre completo"
          name="fullName"
          value={values.fullName}
          onChange={handleChange}
          placeholder="Tu nombre"
          error={errors.fullName}
          icon={<UserCircle2 size={18} className={errors.fullName ? "text-red-500" : "text-[#c7994f]"} />}
        />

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
          label="Teléfono o WhatsApp"
          name="phone"
          value={values.phone}
          onChange={handleChange}
          placeholder="+56 9 1234 5678"
          inputMode="tel"
          error={errors.phone}
          icon={<PhoneCall size={18} className={errors.phone ? "text-red-500" : "text-[#c7994f]"} />}
        />

        <AuthInputField
          label="Contraseña"
          name="password"
          value={values.password}
          onChange={handleChange}
          placeholder="Crea una contraseña"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          error={errors.password}
          icon={<Lock size={18} className={errors.password ? "text-red-500" : "text-[#c7994f]"} />}
          rightContent={
            <button type="button" onClick={() => setShowPassword((prev) => !prev)} className="text-slate-500" aria-label="Mostrar u ocultar contraseña">
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
        />
        {values.password ? (
          <div className="mt-2 flex items-center justify-between text-xs">
            <span className={`font-medium ${passwordStrength.color}`}>{passwordStrength.label}</span>
            <span className="text-slate-500">Usa al menos 8 caracteres</span>
          </div>
        ) : null}

        <AuthInputField
          label="Confirmar contraseña"
          name="confirmPassword"
          value={values.confirmPassword}
          onChange={handleChange}
          placeholder="Repite la contraseña"
          type={showConfirmPassword ? "text" : "password"}
          autoComplete="new-password"
          error={errors.confirmPassword}
          icon={<Lock size={18} className={errors.confirmPassword ? "text-red-500" : "text-[#c7994f]"} />}
          rightContent={
            <button type="button" onClick={() => setShowConfirmPassword((prev) => !prev)} className="text-slate-500" aria-label="Mostrar u ocultar confirmación de contraseña">
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
        />

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">Tipo de perfil</span>
          <select name="role" value={values.role} onChange={handleChange} className="w-full rounded-2xl border border-black/10 bg-[#f8f3ea] px-4 py-3 outline-none">
            <option>Viajero</option>
            <option>Negocio turístico</option>
            <option>Aliado institucional</option>
            <option>Administrador</option>
          </select>
        </label>

        <div className="rounded-2xl border border-[#c7994f]/20 bg-[#f7f2ea] p-4 text-sm text-slate-600">
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-[#c7994f]" size={18} />
            <span>Tu información se usará para crear una cuenta segura y participar en la comunidad PANORAMA.</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#07131f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#12253f] disabled:cursor-not-allowed disabled:opacity-60"
        >
          Crear cuenta <ArrowRight size={16} />
        </button>
      </form>
    </AuthLayout>
  );
}
