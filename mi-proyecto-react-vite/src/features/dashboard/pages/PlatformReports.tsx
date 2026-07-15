import { FileBarChart2, TrendingUp } from "lucide-react";

const reports = [
  { title: "Reporte de reservas", detail: "Resumen de visitas, confirmaciones y pendientes del mes." },
  { title: "Reporte de engagement", detail: "Interacciones, opiniones y alcance de los contenidos publicados." },
  { title: "Reporte de calidad", detail: "Indicadores generales de satisfacción y rendimiento del servicio." },
];

export function PlatformReports() {
  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#c7994f]">Reportes</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">Resumen ejecutivo y métricas clave</h2>
          </div>
          <button className="rounded-full bg-[#07131f] px-5 py-3 text-sm font-semibold text-white">Exportar PDF</button>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {reports.map((report) => (
          <div key={report.title} className="rounded-[1.5rem] border border-black/10 bg-[#f8f3ea] p-5 shadow-sm">
            <div className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-[#c7994f]">
              <FileBarChart2 size={16} />
              {report.title}
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-600">{report.detail}</p>
            <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-emerald-600">
              <TrendingUp size={16} />
              Tendencia positiva
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
