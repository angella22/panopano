import { Compass, MapPin, Search, Sparkles, TrendingUp } from "lucide-react";

const highlights = [
  { title: "Lugares premium", subtitle: "Rutas, miradores y experiencias curadas" },
  { title: "Comunidad activa", subtitle: "Más de 1.200 opiniones en los últimos 30 días" },
  { title: "Visibilidad local", subtitle: "Recomendaciones segmentadas por intereses" },
];

export function PlatformExplore() {
  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#c7994f]">Explorar</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">Descubre experiencias y lugares relevantes</h2>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-black/10 bg-[#f8f3ea] px-4 py-2 text-sm text-slate-700">
            <Compass size={16} className="text-[#c7994f]" />
            Modo turismo inteligente
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 rounded-[1.5rem] border border-black/10 bg-[#f8f3ea] p-4 md:flex-row md:items-center">
          <div className="flex flex-1 items-center gap-3 rounded-full bg-white px-4 py-3">
            <Search size={16} className="text-[#c7994f]" />
            <input className="w-full border-none bg-transparent text-sm outline-none" placeholder="Buscar por lugar, tipo de viaje o temática" />
          </div>
          <button className="rounded-full bg-[#07131f] px-5 py-3 text-sm font-semibold text-white">Buscar</button>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border border-black/10 bg-[#07131f] p-8 text-white shadow-sm">
          <div className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-[#f2d7aa]">
            <Sparkles size={16} />
            Destino destacado
          </div>
          <h3 className="mt-4 text-2xl font-semibold">Ruta de miradores y cultura urbana</h3>
          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">
            Una propuesta pensada para viajeros que buscan contexto, historias locales y mejores decisiones de visita.
          </p>
          <div className="mt-6 flex items-center gap-3 text-sm text-slate-200">
            <MapPin size={16} className="text-[#c7994f]" />
            Valparaíso · 3 horas · Sugerido hoy
          </div>
        </div>

        <div className="space-y-4">
          {highlights.map((item) => (
            <div key={item.title} className="rounded-[1.5rem] border border-black/10 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#c7994f]">
                <TrendingUp size={16} />
                {item.title}
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-600">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
