import { NavLink, Outlet } from "react-router-dom";
import { Compass, LayoutDashboard, LifeBuoy, LogOut, Settings, UserCircle2 } from "lucide-react";

const links = [
  { to: "/app", label: "Panel", icon: LayoutDashboard },
  { to: "/app/perfil", label: "Perfil", icon: UserCircle2 },
  { to: "/app/administracion", label: "Administración", icon: Settings },
  { to: "/app/soporte", label: "Soporte", icon: LifeBuoy },
];

export function PlatformShell() {
  return (
    <div className="min-h-screen bg-[#f7f2ea] text-slate-900">
      <aside className="fixed left-0 top-0 hidden h-screen w-72 border-r border-black/10 bg-[#07131f] p-6 text-white lg:block">
        <div className="flex items-center gap-3">
          <img
            src="https://www.panorama-chile.cl/_next/image?url=%2Fimages%2Flogo-panorama.png&w=96&q=75"
            alt="PANORAMA"
            className="h-10 w-10 rounded-full object-cover"
          />
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#f7d9a7]">PANORAMA</p>
            <p className="text-lg font-semibold">Plataforma</p>
          </div>
        </div>

        <nav className="mt-10 space-y-2">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/app"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 transition ${
                  isActive ? "bg-[#c7994f] text-[#07131f]" : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mt-10 rounded-[1.5rem] border border-white/10 bg-white/10 p-4">
          <div className="flex items-center gap-3">
            <Compass size={18} className="text-[#c7994f]" />
            <p className="text-sm font-semibold">Explora lugares</p>
          </div>
          <p className="mt-3 text-sm text-slate-300">Conecta usuarios y negocios turísticos con referencias reales.</p>
        </div>

        <button className="mt-10 flex items-center gap-3 rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white">
          <LogOut size={18} />
          Cerrar sesión
        </button>
      </aside>

      <main className="ml-0 lg:ml-72">
        <div className="border-b border-black/10 bg-[#f7f2ea] px-6 py-4 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#c7994f]">PANORAMA</p>
              <h1 className="text-2xl font-semibold text-slate-900">Panel de gestión</h1>
            </div>
            <div className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm">
              Bienvenido, viajero / operador
            </div>
          </div>
        </div>
        <div className="px-6 py-8 lg:px-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
