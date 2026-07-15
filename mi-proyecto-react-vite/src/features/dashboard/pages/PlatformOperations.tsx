import { CalendarDays, CheckCircle2, Clock3, Sparkles } from "lucide-react";

const operations = [
  { title: "Reserva de paseo premium", status: "Confirmada", time: "Hoy · 09:30" },
  { title: "Solicitud de colaboración", status: "Pendiente", time: "Mañana · 11:00" },
  { title: "Actualización de ficha", status: "En revisión", time: "Próxima semana" },
];

export function PlatformOperations() {
  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#c7994f]">Operaciones</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">Gestión de reservas y solicitudes</h2>
          </div>
          <button className="rounded-full bg-[#07131f] px-5 py-3 text-sm font-semibold text-white">Nueva operación</button>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-black/10 bg-[#f8f3ea] p-6 shadow-sm">
          <div className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-[#c7994f]">
            <CalendarDays size={16} />
            Resumen semanal
          </div>
          <div className="mt-5 space-y-3">
            {[
              { label: "Solicitudes nuevas", value: "14" },
              { label: "Reservas compleadas", value: "9" },
              { label: "Tiempo promedio de respuesta", value: "1h 42m" },
            ].map((item) => (
              <div key={item.label} className="rounded-[1.25rem] bg-white px-4 py-3 text-sm text-slate-700">
                <div className="flex items-center justify-between">
                  <span>{item.label}</span>
                  <span className="font-semibold text-[#07131f]">{item.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-[#c7994f]">
            <Clock3 size={16} />
            Actividad reciente
          </div>
          <div className="mt-5 space-y-4">
            {operations.map((operation) => (
              <div key={operation.title} className="rounded-[1.5rem] border border-black/10 bg-[#fbfaf8] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">{operation.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{operation.time}</p>
                  </div>
                  <span className="rounded-full border border-[#c7994f]/30 bg-[#f8f3ea] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#c7994f]">
                    {operation.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-[2rem] border border-black/10 bg-[#07131f] p-6 text-white shadow-sm">
        <div className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-[#f2d7aa]">
          <Sparkles size={16} />
          Recomendación de flujo
        </div>
        <p className="mt-3 text-sm leading-7 text-slate-300">
          Mantén al día las reservas, prioriza las solicitudes urgentes y usa las notificaciones para cerrar operaciones sin fricción.
        </p>
        <div className="mt-4 flex items-center gap-2 text-sm text-slate-200">
          <CheckCircle2 size={16} className="text-[#c7994f]" />
          Flujo listo para seguimiento manual o automatizado
        </div>
      </section>
    </div>
  );
}
