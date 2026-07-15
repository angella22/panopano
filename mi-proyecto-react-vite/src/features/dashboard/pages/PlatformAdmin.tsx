import { CheckCircle2, ShieldCheck, Users } from "lucide-react";

export function PlatformAdmin() {
  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-black/10 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-[#c7994f]" size={20} />
          <p className="text-sm uppercase tracking-[0.3em] text-[#c7994f]">Administración</p>
        </div>
        <h2 className="mt-4 text-3xl font-semibold text-slate-900">Gestión de contenido y moderación</h2>
        <p className="mt-4 text-base leading-8 text-slate-600">
          El panel de administración permite revisar negocios, mantener la calidad de la información y asegurar que las referencias sean útiles para la comunidad.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[1.75rem] border border-black/10 bg-[#f8f3ea] p-6">
          <div className="flex items-center gap-3">
            <Users size={18} className="text-[#c7994f]" />
            <h3 className="text-xl font-semibold text-slate-900">Usuarios activos</h3>
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-600">Monitoreo de usuarios registrados, perfiles y actividad reciente.</p>
        </div>
        <div className="rounded-[1.75rem] border border-black/10 bg-[#f8f3ea] p-6">
          <div className="flex items-center gap-3">
            <CheckCircle2 size={18} className="text-[#c7994f]" />
            <h3 className="text-xl font-semibold text-slate-900">Contenido verificado</h3>
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-600">Revisión de perfiles, opiniones y referencias para mejorar la confianza del ecosistema.</p>
        </div>
      </section>
    </div>
  );
}
