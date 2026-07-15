import { ArrowRight, Mail, PhoneCall, ShieldCheck, UserCircle2 } from "lucide-react";
import { AuthLayout } from "./AuthLayout";
import { Link } from "react-router-dom";

export function RegisterPage() {
  return (
    <AuthLayout
      title="Crea tu cuenta"
      subtitle="Únete a PANORAMA como viajero, negocio turístico, aliado institucional o usuario de la plataforma."
      footerText="¿Ya tienes cuenta?"
      footerLink="/login"
      footerLinkLabel="Inicia sesión"
    >
      <form className="space-y-4">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">Nombre completo</span>
          <div className="flex items-center gap-3 rounded-2xl border border-black/10 bg-[#f8f3ea] px-4 py-3">
            <UserCircle2 size={18} className="text-[#c7994f]" />
            <input className="w-full border-none bg-transparent outline-none" placeholder="Tu nombre" />
          </div>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">Correo electrónico</span>
          <div className="flex items-center gap-3 rounded-2xl border border-black/10 bg-[#f8f3ea] px-4 py-3">
            <Mail size={18} className="text-[#c7994f]" />
            <input className="w-full border-none bg-transparent outline-none" placeholder="tu@correo.com" />
          </div>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">Teléfono o WhatsApp</span>
          <div className="flex items-center gap-3 rounded-2xl border border-black/10 bg-[#f8f3ea] px-4 py-3">
            <PhoneCall size={18} className="text-[#c7994f]" />
            <input className="w-full border-none bg-transparent outline-none" placeholder="+56 9 1234 5678" />
          </div>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">Tipo de perfil</span>
          <select className="w-full rounded-2xl border border-black/10 bg-[#f8f3ea] px-4 py-3 outline-none">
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

        <Link
          to="/app"
          className="flex items-center justify-center gap-2 rounded-full bg-[#07131f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#12253f]"
        >
          Crear cuenta <ArrowRight size={16} />
        </Link>
      </form>
    </AuthLayout>
  );
}
