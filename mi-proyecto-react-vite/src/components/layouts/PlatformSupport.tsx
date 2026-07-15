import { LifeBuoy, MessageSquareText, PhoneCall, ShieldCheck } from "lucide-react";

export function PlatformSupport() {
  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-black/10 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-3">
          <LifeBuoy className="text-[#c7994f]" size={20} />
          <p className="text-sm uppercase tracking-[0.3em] text-[#c7994f]">Soporte</p>
        </div>
        <h2 className="mt-4 text-3xl font-semibold text-slate-900">Área de soporte técnico y atención</h2>
        <p className="mt-4 text-base leading-8 text-slate-600">
          Aquí se concentra lo necesario para resolver incidencias, atender requerimientos y acompañar a usuarios y operadores del ecosistema.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[1.75rem] border border-black/10 bg-[#f8f3ea] p-6">
          <div className="flex items-center gap-3">
            <MessageSquareText size={18} className="text-[#c7994f]" />
            <h3 className="text-xl font-semibold text-slate-900">Tickets activos</h3>
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-600">Seguimiento de solicitudes de usuarios, negocios y administradores.</p>
        </div>
        <div className="rounded-[1.75rem] border border-black/10 bg-[#f8f3ea] p-6">
          <div className="flex items-center gap-3">
            <PhoneCall size={18} className="text-[#c7994f]" />
            <h3 className="text-xl font-semibold text-slate-900">Canales de contacto</h3>
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-600">Atención vía correo, WhatsApp o seguimiento dentro de la plataforma.</p>
        </div>
      </section>

      <section className="rounded-[2rem] border border-black/10 bg-[#07131f] p-8 text-white shadow-sm">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-[#c7994f]" size={20} />
          <p className="text-sm uppercase tracking-[0.3em] text-[#f7d9a7]">Objetivo</p>
        </div>
        <p className="mt-4 text-sm leading-7 text-slate-300">
          Mantener el funcionamiento de la plataforma, resolver incidencias y reforzar la confianza de toda la comunidad turística.
        </p>
      </section>
    </div>
  );
}
