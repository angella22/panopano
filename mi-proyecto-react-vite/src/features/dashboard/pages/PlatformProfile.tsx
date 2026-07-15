import { Building2, Camera, Clock3, MapPin, MessageSquareText, Sparkles, Star, UserCircle2 } from "lucide-react";

const services = ["Expediciones guiadas", "Catas locales", "Tours premium"];
const highlights = [
  { label: "Disponibilidad", value: "12 reservas esta semana" },
  { label: "Respuesta", value: "<2 horas" },
  { label: "Categoría", value: "Negocio premium" },
];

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
            <p className="font-semibold text-slate-900">Cerro El Plomo Experiences</p>
          </div>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-600">
            <MapPin size={16} />
            <span>Valparaíso, Chile</span>
          </div>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-600">
            <Clock3 size={16} />
            <span>09:00 - 21:00</span>
          </div>
          <div className="mt-5 flex items-center gap-2 text-sm text-slate-700">
            <Star size={16} className="text-[#c7994f]" />
            <span>4.8 · 34 opiniones</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {services.map((service) => (
              <span key={service} className="rounded-full border border-[#c7994f]/30 bg-white px-3 py-1 text-sm text-slate-700">
                {service}
              </span>
            ))}
          </div>
          <div className="mt-5 space-y-2">
            {highlights.map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-2xl bg-white px-3 py-3 text-sm">
                <span className="text-slate-500">{item.label}</span>
                <span className="font-semibold text-slate-700">{item.value}</span>
              </div>
            ))}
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

        <div className="mt-6 rounded-[1.5rem] border border-black/10 bg-white p-5">
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-[#c7994f]">
            <Camera size={15} />
            Galería
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-20 rounded-[1.25rem] bg-gradient-to-br from-[#07131f] via-[#16324f] to-[#c7994f]" />
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-[1.5rem] bg-[#07131f] p-5 text-white">
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-[#f2d7aa]">
            <Sparkles size={15} />
            Próximo paso
          </div>
          <p className="mt-3 text-sm leading-7 text-slate-200">Revisa disponibilidad, mejora tus fotos y publica una actualización destacada.</p>
          <button className="mt-4 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#07131f]">
            Publicar actualización
          </button>
        </div>
      </section>
    </div>
  );
}
