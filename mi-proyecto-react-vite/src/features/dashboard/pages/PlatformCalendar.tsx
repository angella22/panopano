import { CalendarDays, Clock3, Sparkles } from "lucide-react";

const events = [
  { title: "Ruta guiada premium", date: "Lunes · 09:30", type: "Reserva" },
  { title: "Revisión de contenido", date: "Martes · 14:00", type: "Equipo" },
  { title: "Sesión con aliado", date: "Miércoles · 16:30", type: "Colaboración" },
];

export function PlatformCalendar() {
  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#c7994f]">Calendario</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">Organiza tus actividades y compromisos</h2>
          </div>
          <button className="rounded-full bg-[#07131f] px-5 py-3 text-sm font-semibold text-white">Agregar evento</button>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border border-black/10 bg-[#f8f3ea] p-6 shadow-sm">
          <div className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-[#c7994f]">
            <CalendarDays size={16} />
            Próximos eventos
          </div>
          <div className="mt-5 space-y-4">
            {events.map((item) => (
              <div key={item.title} className="rounded-[1.25rem] bg-white p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{item.date}</p>
                  </div>
                  <span className="rounded-full border border-[#c7994f]/30 bg-[#f8f3ea] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#c7994f]">
                    {item.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-black/10 bg-[#07131f] p-6 text-white shadow-sm">
          <div className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-[#f2d7aa]">
            <Sparkles size={16} />
            Vista diaria
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            Mantén un control claro del día, prioriza tareas y evita solapes entre operaciones, reuniones y reservas.
          </p>
          <div className="mt-5 flex items-center gap-2 rounded-[1rem] bg-white/10 px-4 py-3 text-sm text-slate-200">
            <Clock3 size={16} className="text-[#c7994f]" />
            6 tareas programadas para hoy
          </div>
        </div>
      </section>
    </div>
  );
}
