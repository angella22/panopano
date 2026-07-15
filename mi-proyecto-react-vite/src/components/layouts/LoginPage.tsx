import { useState } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { AuthLayout } from "./AuthLayout";
import { Link } from "react-router-dom";

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AuthLayout
      title="Inicia sesión"
      subtitle="Accede a la plataforma de PANORAMA para explorar lugares, gestionar perfiles y participar en la comunidad."
      footerText="¿No tienes cuenta?"
      footerLink="/registro"
      footerLinkLabel="Crea una cuenta"
    >
      <form className="space-y-4">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">Correo electrónico</span>
          <div className="flex items-center gap-3 rounded-2xl border border-black/10 bg-[#f8f3ea] px-4 py-3">
            <Mail size={18} className="text-[#c7994f]" />
            <input className="w-full border-none bg-transparent outline-none" placeholder="tu@correo.com" />
          </div>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">Contraseña</span>
          <div className="flex items-center gap-3 rounded-2xl border border-black/10 bg-[#f8f3ea] px-4 py-3">
            <Lock size={18} className="text-[#c7994f]" />
            <input
              type={showPassword ? "text" : "password"}
              className="w-full border-none bg-transparent outline-none"
              placeholder="••••••••"
            />
            <button type="button" onClick={() => setShowPassword((prev) => !prev)} className="text-slate-500">
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </label>

        <div className="flex items-center justify-between text-sm text-slate-600">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="rounded border-black/10" />
            <span>Recordarme</span>
          </label>
          <a href="#" className="font-semibold text-[#07131f] hover:text-[#c7994f]">
            ¿Olvidaste tu contraseña?
          </a>
        </div>

        <Link
          to="/app"
          className="flex items-center justify-center gap-2 rounded-full bg-[#07131f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#12253f]"
        >
          Ingresar a la plataforma
        </Link>
      </form>
    </AuthLayout>
  );
}
