import { MessageCircleMore, Send, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const threads = [
  { id: "1", from: "Soporte", detail: "Solicitud de permisos revisada y aprobada.", status: "Leído" },
  { id: "2", from: "Cliente premium", detail: "Quiere modificar la hora de la reserva para el sábado.", status: "Pendiente" },
  { id: "3", from: "Equipo operativo", detail: "Se comparte el plan de la próxima ruta guiada.", status: "Nuevo" },
];

export function PlatformMessages() {
  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#c7994f]">Mensajes</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">Centro de comunicación con clientes y equipos</h2>
          </div>
          <button className="rounded-full bg-[#07131f] px-5 py-3 text-sm font-semibold text-white">Nuevo mensaje</button>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          {threads.map((thread) => (
            <Link key={thread.id} to={`/app/mensajes/${thread.id}`} className="block rounded-[1.5rem] border border-black/10 bg-[#f8f3ea] p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <MessageCircleMore className="text-[#c7994f]" size={16} />
                    <p className="font-semibold text-slate-900">{thread.from}</p>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{thread.detail}</p>
                </div>
                <span className="rounded-full border border-[#c7994f]/30 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#c7994f]">
                  {thread.status}
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="rounded-[2rem] border border-black/10 bg-[#07131f] p-6 text-white shadow-sm">
          <div className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-[#f2d7aa]">
            <Sparkles size={16} />
            Mensaje rápido
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            Mantén una comunicación ágil con tus clientes, equipos y aliados sin perder el seguimiento de cada conversación.
          </p>
          <div className="mt-5 rounded-[1.25rem] border border-white/10 bg-white/10 p-4">
            <textarea className="min-h-28 w-full resize-none border-none bg-transparent text-sm text-slate-100 outline-none" placeholder="Escribe un mensaje..." />
            <div className="mt-3 flex justify-end">
              <button className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#07131f]">
                <Send size={16} />
                Enviar
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
