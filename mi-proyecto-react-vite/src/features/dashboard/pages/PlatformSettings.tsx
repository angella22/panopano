import { Bell, Lock, ShieldCheck, SlidersHorizontal, UserCircle2 } from "lucide-react";

const settings = [
  { title: "Perfil visible", description: "Ajusta cómo se muestra tu negocio o lugar en la plataforma" },
  { title: "Notificaciones", description: "Controla alertas de operaciones, mensajes y novedades" },
  { title: "Seguridad", description: "Administra sesiones, credenciales y accesos" },
];

export function PlatformSettings() {
  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <SlidersHorizontal className="text-[#c7994f]" size={20} />
          <p className="text-sm uppercase tracking-[0.3em] text-[#c7994f]">Configuración</p>
        </div>
        <h2 className="mt-3 text-3xl font-semibold text-slate-900">Ajustes de cuenta y experiencia</h2>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          {settings.map((item) => (
            <div key={item.title} className="rounded-[1.5rem] border border-black/10 bg-[#f8f3ea] p-5 shadow-sm">
              <div className="flex items-center gap-3">
                {item.title.includes("Seguridad") ? <ShieldCheck className="text-[#c7994f]" size={18} /> : item.title.includes("Notificaciones") ? <Bell className="text-[#c7994f]" size={18} /> : <UserCircle2 className="text-[#c7994f]" size={18} />}
                <div>
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-slate-600">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-[2rem] border border-black/10 bg-[#07131f] p-6 text-white shadow-sm">
          <div className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-[#f2d7aa]">
            <Lock size={16} />
            Privacidad
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            Manten tus datos protegidos, revisa permisos y define qué información está disponible para la comunidad y para el equipo.
          </p>
          <button className="mt-6 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#07131f]">
            Revisar permisos
          </button>
        </div>
      </section>
    </div>
  );
}
