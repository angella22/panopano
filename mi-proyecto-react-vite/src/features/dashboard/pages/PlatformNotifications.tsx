import { BellRing, CheckCircle2, Clock3, Sparkles } from "lucide-react";

const notifications = [
  { title: "Nueva reserva confirmada", detail: "El cliente confirmó una visita premium para mañana a las 10:00", time: "Hace 10 min" },
  { title: "Actualización de ficha pendiente", detail: "Faltan fotos y descripción para publicar el cambio de disponibilidad", time: "Hace 1 hora" },
  { title: "Mensaje de soporte", detail: "El equipo de soporte respondió a tu solicitud de acceso", time: "Hace 3 horas" },
];

export function PlatformNotifications() {
  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#c7994f]">Notificaciones</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">Actividad reciente y alertas importantes</h2>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-black/10 bg-[#f8f3ea] px-4 py-2 text-sm text-slate-700">
            <BellRing size={16} className="text-[#c7994f]" />
            3 nuevas
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          {notifications.map((item) => (
            <div key={item.title} className="rounded-[1.5rem] border border-black/10 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">{item.title}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{item.detail}</p>
                </div>
                <div className="rounded-full bg-[#f8f3ea] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#c7994f]">
                  {item.time}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-[2rem] border border-black/10 bg-[#07131f] p-6 text-white shadow-sm">
          <div className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-[#f2d7aa]">
            <Sparkles size={16} />
            Centro de alertas
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            Revisa mensajes urgentes, cambios de estado y tareas pendientes para agilizar la operación del día.
          </p>
          <div className="mt-5 space-y-3">
            <div className="flex items-center gap-2 rounded-[1rem] bg-white/10 px-4 py-3 text-sm text-slate-200">
              <CheckCircle2 size={16} className="text-[#c7994f]" />
              Sin bloqueos críticos
            </div>
            <div className="flex items-center gap-2 rounded-[1rem] bg-white/10 px-4 py-3 text-sm text-slate-200">
              <Clock3 size={16} className="text-[#c7994f]" />
              2 tareas por revisar hoy
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
