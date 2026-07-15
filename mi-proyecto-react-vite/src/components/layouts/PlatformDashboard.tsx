import { ArrowRight, Building2, Compass, MessageSquareText, ShieldCheck, Users } from "lucide-react";

const cards = [
  { title: "Lugares recientes", text: "Explora nuevos panoramas, servicios y experiencias del territorio.", icon: Compass },
  { title: "Negocios activos", text: "Gestiona perfiles de pymes turísticas y su presencia en la plataforma.", icon: Building2 },
  { title: "Opiniones", text: "Revisa comentarios y referencias compartidas por la comunidad.", icon: MessageSquareText },
];

export function PlatformDashboard() {
  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-black/10 bg-white p-8 shadow-sm">
        <p className="text-sm uppercase tracking-[0.3em] text-[#c7994f]">Inicio</p>
        <h2 className="mt-3 text-3xl font-semibold text-slate-900">Bienvenido al ecosistema PANORAMA</h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
          Aquí puedes descubrir lugares, revisar comentarios de usuarios, gestionar negocios asociados y participar en una red turística más conectada.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#" className="inline-flex items-center gap-2 rounded-full bg-[#07131f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#12253f]">
            Explorar lugares <ArrowRight size={16} />
          </a>
          <a href="#" className="inline-flex items-center rounded-full border border-black/10 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-[#f7f2ea]">
            Ver opiniones recientes
          </a>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <article key={card.title} className="rounded-[1.75rem] border border-black/10 bg-[#f8f3ea] p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#c7994f]">
                <Icon size={20} />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">{card.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{card.text}</p>
            </article>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border border-black/10 bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-[#c7994f]" size={20} />
            <p className="text-sm uppercase tracking-[0.3em] text-[#c7994f]">Roles</p>
          </div>
          <h3 className="mt-4 text-2xl font-semibold text-slate-900">Usuarios, administradores y soporte técnico</h3>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Cada perfil tiene un propósito claro: descubrir, moderar, gestionar y apoyar a la comunidad para que la información sea útil y confiable.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-[#f7f2ea] p-4">
              <Users size={18} className="text-[#c7994f]" />
              <p className="mt-3 text-sm font-semibold text-slate-900">Usuario</p>
            </div>
            <div className="rounded-2xl bg-[#f7f2ea] p-4">
              <ShieldCheck size={18} className="text-[#c7994f]" />
              <p className="mt-3 text-sm font-semibold text-slate-900">Admin</p>
            </div>
            <div className="rounded-2xl bg-[#f7f2ea] p-4">
              <MessageSquareText size={18} className="text-[#c7994f]" />
              <p className="mt-3 text-sm font-semibold text-slate-900">Soporte</p>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-black/10 bg-[#07131f] p-8 text-white shadow-sm">
          <p className="text-sm uppercase tracking-[0.3em] text-[#f7d9a7]">Próximamente</p>
          <h3 className="mt-3 text-2xl font-semibold">Revisión de perfiles de negocio y lugar</h3>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            Se integrará la ficha de cada negocio con información de contacto, fotos, referencias y opiniones compartidas por la comunidad.
          </p>
        </div>
      </section>
    </div>
  );
}
