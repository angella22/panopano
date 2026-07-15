import { NavLink, Outlet, useLocation } from "react-router-dom";
import { BarChart3, BellRing, CalendarDays, Compass, LayoutDashboard, LifeBuoy, LogOut, MessageCircleMore, Settings, SlidersHorizontal, Sparkles, UserCircle2, FileBarChart2, ChevronRight } from "lucide-react";

const links = [
  { to: "/app", label: "Panel", icon: LayoutDashboard },
  { to: "/app/perfil", label: "Perfil", icon: UserCircle2 },
  { to: "/app/explorar", label: "Explorar", icon: Compass },
  { to: "/app/operaciones", label: "Operaciones", icon: Sparkles },
  { to: "/app/analiticas", label: "Analíticas", icon: BarChart3 },
  { to: "/app/notificaciones", label: "Notificaciones", icon: BellRing },
  { to: "/app/mensajes", label: "Mensajes", icon: MessageCircleMore },
  { to: "/app/calendario", label: "Calendario", icon: CalendarDays },
  { to: "/app/reportes", label: "Reportes", icon: FileBarChart2 },
  { to: "/app/configuracion", label: "Configuración", icon: SlidersHorizontal },
  { to: "/app/administracion", label: "Administración", icon: Settings },
  { to: "/app/soporte", label: "Soporte", icon: LifeBuoy },
];

export function PlatformShell() {
  const location = useLocation();
  const currentLabel = links.find((link) => link.to === "/app" && location.pathname === "/app")
    ? "Panel"
    : links.find((link) => location.pathname.startsWith(link.to) && link.to !== "/app")?.label || "Panel";

  const breadcrumbSegments = location.pathname
    .split("/")
    .filter(Boolean)
    .slice(1);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(199,153,79,0.16),_transparent_36%)] bg-[#f7f2ea] text-slate-900">
      <aside className="fixed left-0 top-0 hidden h-screen w-72 border-r border-white/10 bg-[#07131f] p-6 text-white shadow-[0_25px_70px_rgba(7,19,31,0.35)] lg:block">
        <div className="flex items-center gap-3 rounded-[1.25rem] border border-white/10 bg-white/10 p-3 backdrop-blur">
          <img
            src="https://www.panorama-chile.cl/_next/image?url=%2Fimages%2Flogo-panorama.png&w=96&q=75"
            alt="PANORAMA"
            className="h-10 w-10 rounded-full object-cover"
          />
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#f7d9a7]">PANORAMA</p>
            <p className="text-lg font-semibold text-white">Plataforma</p>
          </div>
        </div>

        <nav className="mt-8 space-y-2">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/app"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 transition ${
                  isActive ? "bg-[#c7994f] text-[#07131f] shadow-sm" : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mt-8 rounded-[1.5rem] border border-[#c7994f]/30 bg-[#0f2136] p-4 shadow-inner">
          <div className="flex items-center gap-3">
            <Compass size={18} className="text-[#c7994f]" />
            <p className="text-sm font-semibold text-white">Explora lugares</p>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-300">Conecta usuarios y negocios turísticos con referencias reales.</p>
        </div>

        <button className="mt-8 flex items-center gap-3 rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white">
          <LogOut size={18} />
          Cerrar sesión
        </button>
      </aside>

      <main className="ml-0 lg:ml-72">
        <div className="border-b border-white/10 bg-[#07131f] px-6 py-4 text-white lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#f7d9a7]">PANORAMA</p>
              <h1 className="text-2xl font-semibold text-white">Panel de gestión</h1>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-300">
                <span className="font-medium text-[#f7d9a7]">Inicio</span>
                {breadcrumbSegments.map((segment, index) => {
                  const label = segment.charAt(0).toUpperCase() + segment.slice(1);
                  const isLast = index === breadcrumbSegments.length - 1;
                  return (
                    <span key={segment} className="flex items-center gap-2">
                      <ChevronRight size={14} className="text-slate-400" />
                      <span className={isLast ? "font-semibold text-white" : "text-slate-400"}>{label}</span>
                    </span>
                  );
                })}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200 shadow-sm backdrop-blur">
                <span className="font-semibold text-[#f7d9a7]">Rol:</span> Viajero / Operador
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200 shadow-sm backdrop-blur">
                <BellRing size={16} className="text-[#c7994f]" />
                <span>3 alertas</span>
              </div>
            </div>
          </div>
        </div>
        <div className="px-6 py-8 lg:px-8">
          <div className="mb-6 rounded-[1.5rem] border border-[#c7994f]/20 bg-[#0f2136] p-4 text-white shadow-[0_16px_50px_rgba(7,19,31,0.16)]">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-[#f7d9a7]">Sección actual</p>
                <p className="mt-1 text-lg font-semibold text-white">{currentLabel}</p>
              </div>
              <div className="rounded-full border border-[#c7994f]/30 bg-[#c7994f]/10 px-4 py-2 text-sm font-medium text-[#f7d9a7]">
                Estado: activo
              </div>
            </div>
          </div>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
