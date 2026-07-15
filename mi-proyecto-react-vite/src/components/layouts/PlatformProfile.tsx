import { Building2, MapPin, MessageSquareText, Star, UserCircle2 } from "lucide-react";

export function PlatformProfile() {
  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <section className="rounded-[2rem] border border-black/10 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-3">
          <UserCircle2 className="text-[#c7994f]" size={20} />
          <p className="text-sm uppercase tracking-[0.3em] text-[#c7994f]">Perfil</p>
        </div>
        <h2 className="mt-4 text-3xl font-semibold text-slate-900">Perfil de negocio o lugar</h2>
        <div className="mt-6 rounded-[1.5rem] border border-black/10 bg-[#f8f3ea] p-6">
          <div className="flex items-center gap-3">
            <Building2 className="text-[#c7994f]" size={18} />
            <p className="font-semibold text-slate-900">Nombre del negocio</p>
          </div>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-600">
            <MapPin size={16} />
            <span>Valparaíso, Chile</span>
          </div>
          <div className="mt-5 flex items-center gap-2 text-sm text-slate-700">
            <Star size={16} className="text-[#c7994f]" />
            <span>4.8 · 34 opiniones</span>
          </div>
        </div>
      </section>

      <section className="rounded-[2rem] border border-black/10 bg-[#f8f3ea] p-8 shadow-sm">
        <div className="flex items-center gap-3">
          <MessageSquareText className="text-[#c7994f]" size={20} />
          <p className="text-sm uppercase tracking-[0.3em] text-[#c7994f]">Opiniones</p>
        </div>
        <div className="mt-6 space-y-4">
          {[
            "Muy buena experiencia, el lugar tiene una energía especial y completa información.",
            "Es útil ver referencias reales antes de decidir visitar o reservar.",
            "La comunidad aporta contexto que no se encuentra en los mapas tradicionales.",
          ].map((opinion) => (
            <div key={opinion} className="rounded-2xl border border-black/10 bg-white p-4 text-sm leading-7 text-slate-700">
              {opinion}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
