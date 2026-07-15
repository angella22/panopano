import { ArrowLeft, Clock3, MessageCircleMore, Sparkles } from "lucide-react";
import { Link, useParams } from "react-router-dom";

const messageDetails = {
  "1": {
    from: "Soporte",
    subject: "Solicitud de permisos revisada y aprobada",
    body: "Tu solicitud de permisos para operar nuevas rutas de recomendación fue revisada y aprobada. Puedes invitar a más clientes desde la sección Operaciones.",
    status: "Leído",
    time: "Hace 18 min",
  },
  "2": {
    from: "Cliente premium",
    subject: "Modificación de reserva para el sábado",
    body: "Necesitamos mover la reserva a las 16:30 para ajustar el itinerario del grupo y mantener el horario del paseo.",
    status: "Pendiente",
    time: "Hace 1 h",
  },
  "3": {
    from: "Equipo operativo",
    subject: "Plan de la próxima ruta guiada",
    body: "Todo está listo para la ruta guiada de mañana. Se comparte el material de apoyo, las referencias y el punto de encuentro.",
    status: "Nuevo",
    time: "Hace 2 h",
  },
} as const;

export function PlatformMessageDetail() {
  const { id } = useParams();
  const thread = messageDetails[id as keyof typeof messageDetails] ?? messageDetails["1"];

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
        <Link to="/app/mensajes" className="inline-flex items-center gap-2 text-sm font-semibold text-[#07131f] transition hover:text-[#c7994f]">
          <ArrowLeft size={16} />
          Volver al centro de mensajes
        </Link>
        <div className="mt-5 rounded-[1.5rem] border border-black/10 bg-[#f8f3ea] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#c7994f]">Mensaje</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">{thread.subject}</h2>
            </div>
            <div className="rounded-full border border-[#c7994f]/30 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#c7994f]">
              {thread.status}
            </div>
          </div>
          <div className="mt-6 flex items-center gap-2 text-sm text-slate-600">
            <MessageCircleMore size={16} className="text-[#c7994f]" />
            <span>{thread.from}</span>
            <span className="text-slate-400">•</span>
            <span className="flex items-center gap-1">
              <Clock3 size={14} />
              {thread.time}
            </span>
          </div>
          <p className="mt-5 text-sm leading-8 text-slate-700">{thread.body}</p>
        </div>
      </section>

      <section className="rounded-[2rem] border border-black/10 bg-[#07131f] p-6 text-white shadow-sm">
        <div className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-[#f2d7aa]">
          <Sparkles size={16} />
          Seguimiento útil
        </div>
        <p className="mt-3 text-sm leading-7 text-slate-300">
          Esta vista simula el comportamiento típico de una conversación real: estado, contexto y respuesta rápida para que la plataforma se sienta más cercana al uso diario.
        </p>
      </section>
    </div>
  );
}
