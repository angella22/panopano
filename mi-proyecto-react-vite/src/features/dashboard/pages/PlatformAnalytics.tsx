import { BarChart3, TrendingDown, TrendingUp } from "lucide-react";

const metrics = [
  { label: "Tasa de conversión", value: "18.4%", change: "+2.1%" },
  { label: "Visitas mensuales", value: "8.2k", change: "+12.8%" },
  { label: "Reservas activas", value: "126", change: "+6.4%" },
];

export function PlatformAnalytics() {
  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <BarChart3 className="text-[#c7994f]" size={20} />
          <p className="text-sm uppercase tracking-[0.3em] text-[#c7994f]">Analíticas</p>
        </div>
        <h2 className="mt-3 text-3xl font-semibold text-slate-900">Indicadores de rendimiento y comportamiento</h2>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {metrics.map((metric) => (
          <div key={metric.label} className="rounded-[1.5rem] border border-black/10 bg-[#f8f3ea] p-5 shadow-sm">
            <p className="text-sm text-slate-600">{metric.label}</p>
            <div className="mt-3 flex items-end justify-between">
              <span className="text-3xl font-semibold text-slate-900">{metric.value}</span>
              <span className="flex items-center gap-1 text-sm font-semibold text-emerald-600">
                {metric.change.includes("-") ? <TrendingDown size={16} /> : <TrendingUp size={16} />}
                {metric.change}
              </span>
            </div>
          </div>
        ))}
      </section>

      <section className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[1.5rem] bg-[#07131f] p-6 text-white">
            <p className="text-sm uppercase tracking-[0.3em] text-[#f2d7aa]">Tendencia</p>
            <p className="mt-3 text-2xl font-semibold">Crecimiento consolidado de la red de experiencias</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              El desempeño del canal de turismo se ha mantenido estable con un aumento notable en interacción y reservas.
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-black/10 bg-[#fbfaf8] p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#c7994f]">Observación</p>
            <div className="mt-4 space-y-3 text-sm text-slate-700">
              <div className="rounded-[1rem] bg-white px-4 py-3">Mayor interés en experiencias premium y viajes de fin de semana.</div>
              <div className="rounded-[1rem] bg-white px-4 py-3">El contenido visual sigue siendo el principal impulsor de conversión.</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
