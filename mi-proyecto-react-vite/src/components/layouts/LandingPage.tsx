import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Compass,
  Handshake,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const stats = [
  { value: "+1.000", label: "lugares por descubrir" },
  { value: "100%", label: "experiencias locales" },
  { value: "24/7", label: "conexión de usuarios y negocios" },
];

const benefits = [
  {
    title: "Descubrimiento turístico",
    text: "Ayudamos a que viajeros encuentren panoramas, experiencias y servicios locales con información clara, útil y confiable.",
    icon: Compass,
  },
  {
    title: "Visibilidad para pymes",
    text: "Damos espacio a negocios turísticos para mostrar su oferta de forma ordenada, conectada y más cercana al usuario.",
    icon: Sparkles,
  },
  {
    title: "Opiniones y referencias",
    text: "Creamos un entorno donde las personas pueden compartir experiencias reales y fortalecer la confianza en cada destino.",
    icon: BarChart3,
  },
];

const steps = [
  {
    title: "1. Explora",
    text: "Los viajeros encuentran lugares, panoramas y servicios turísticos desde una sola experiencia digital.",
  },
  {
    title: "2. Comparte",
    text: "Las personas pueden aportar opiniones, referencias y contextos que ayudan a decidir mejor.",
  },
  {
    title: "3. Conecta",
    text: "Empresas, usuarios y comunidades se vinculan para construir un turismo más visible y auténtico.",
  },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f7f2ea] text-slate-900">
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f7f2ea]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#inicio" className="flex items-center gap-3 text-lg font-semibold tracking-[0.25em] text-[#0f172a]">
            <img
              src="https://www.panorama-chile.cl/_next/image?url=%2Fimages%2Flogo-panorama.png&w=96&q=75"
              alt="Logo PANORAMA"
              className="h-9 w-9 rounded-full object-cover"
            />
            <span className="uppercase">PANORAMA</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-700 md:flex">
            <a href="#soluciones" className="transition hover:text-[#c7994f]">
              Soluciones
            </a>
            <a href="#proceso" className="transition hover:text-[#c7994f]">
              Proceso
            </a>
            <a href="#contacto" className="transition hover:text-[#c7994f]">
              Contacto
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section id="inicio" className="relative overflow-hidden border-b border-black/10 bg-[#07131f] text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(199,153,79,0.28),_transparent_45%)]" />
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=80')",
            }}
          />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-32">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="mb-4 inline-flex rounded-full border border-[#c7994f]/30 bg-[#c7994f]/10 px-4 py-1 text-sm uppercase tracking-[0.25em] text-[#f7d9a7]">
                Comunidad digital turística · Chile
              </p>
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                La nueva forma de descubrir, vivir y compartir Chile.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                PANORAMA conecta viajeros, panoramas y servicios turísticos locales en una misma experiencia para encontrar lugares auténticos, confiables y aún no visibles en los mapas tradicionales.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#contacto"
                  className="inline-flex items-center gap-2 rounded-full bg-[#c7994f] px-6 py-3 text-sm font-semibold text-[#07131f] transition hover:translate-y-[-1px] hover:bg-[#e2b36d]"
                >
                  Quiero formar parte <ArrowRight size={18} />
                </a>
                <a
                  href="#soluciones"
                  className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  Conoce la propuesta
                </a>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {stats.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                    <p className="text-2xl font-semibold text-white">{item.value}</p>
                    <p className="mt-1 text-sm text-slate-300">{item.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur"
            >
              <div className="rounded-[1.5rem] bg-white p-6 text-slate-900">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#c7994f]">
                  Propuesta
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-slate-900">
                  Una plataforma pensada para viajeros, negocios turísticos y comunidades locales.
                </h2>
                <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-700">
                  <li className="flex items-start gap-3">
                    <ShieldCheck className="mt-1 text-[#c7994f]" size={18} />
                    <span>Usuarios que exploran lugares, servicios y experiencias auténticas desde un mismo espacio.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ShieldCheck className="mt-1 text-[#c7994f]" size={18} />
                    <span>Pymes del turismo que pueden fortalecer su presencia y conectar con personas interesadas.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ShieldCheck className="mt-1 text-[#c7994f]" size={18} />
                    <span>Perfiles de administrador, usuario y soporte técnico para un ecosistema más ordenado y escalable.</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="soluciones" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#c7994f]">
              ¿Qué hacemos?
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
              Un ecosistema que conecta turismo local, comunidad y descubrimiento.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {benefits.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.12 }}
                  className="rounded-[1.75rem] border border-black/10 bg-white p-8 shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f4ebdf] text-[#c7994f]">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section id="proceso" className="border-y border-black/10 bg-[#efe6da]">
          <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#c7994f]">
                Cómo funciona
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
                Un proceso sencillo para descubrir, compartir y conectar.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {steps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.12 }}
                  className="rounded-[1.75rem] border border-black/10 bg-[#f8f3ea] p-8"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0f172a] text-sm font-semibold text-white">
                    {index + 1}
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{step.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="valor" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[2rem] border border-black/10 bg-white p-8 shadow-sm sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#c7994f]">
                Diferenciación
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-900">
                Más que una vitrina turística: una comunidad digital con valor real para el territorio.
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                PANORAMA no busca ser solo un catálogo. Queremos construir un espacio donde el turismo local se vea, se comprenda y se comparta con mayor confianza, desde la autenticidad de quienes lo viven y lo ofrecen.
              </p>
            </div>

            <div className="rounded-[2rem] bg-[#07131f] p-8 text-white shadow-xl sm:p-10">
              <div className="flex items-center gap-3">
                <Handshake className="text-[#c7994f]" size={20} />
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#f7d9a7]">
                  Lo que aporta
                </p>
              </div>
              <ul className="mt-8 space-y-4 text-sm leading-7 text-slate-300">
                <li className="flex gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#c7994f]" />
                  <span>Mayor visibilidad para lugares y servicios que no siempre aparecen en los mapas convencionales.</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#c7994f]" />
                  <span>Una comunidad donde los usuarios pueden descubrir, evaluar y recomendar experiencias locales.</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#c7994f]" />
                  <span>Un modelo escalable con módulos para usuarios, administradores y soporte técnico.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="contacto" className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
          <div className="rounded-[2rem] border border-black/10 bg-white p-8 shadow-lg sm:p-12">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#c7994f]">
                  Hablemos
                </p>
                <h2 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
                  Quiero ser parte de PANORAMA y ayudar a que el turismo local se conecte mejor.
                </h2>
                <p className="mt-5 text-base leading-8 text-slate-600">
                  Si quieres participar como viajero, negocio turístico, aliado institucional o usuario de la plataforma, podemos empezar a construir esta comunidad juntos.
                </p>
                <div className="mt-6 rounded-[1.5rem] border border-[#c7994f]/20 bg-[#f8f3ea] p-5 text-sm leading-7 text-slate-700">
                  <p className="font-semibold text-slate-900">Próximo paso</p>
                  <p className="mt-2">Podrás explorar la propuesta, registrarte y entrar al panel de gestión desde una sola experiencia.</p>
                </div>
              </div>
              <form className="grid gap-4">
                <input className="rounded-2xl border border-black/10 bg-[#f8f4ee] px-4 py-3 outline-none ring-0" placeholder="Nombre" />
                <input className="rounded-2xl border border-black/10 bg-[#f8f4ee] px-4 py-3 outline-none ring-0" placeholder="Correo electrónico o WhatsApp" />
                <input className="rounded-2xl border border-black/10 bg-[#f8f4ee] px-4 py-3 outline-none ring-0" placeholder="Tipo de perfil" />
                <textarea className="min-h-[120px] rounded-2xl border border-black/10 bg-[#f8f4ee] px-4 py-3 outline-none ring-0" placeholder="Cuéntanos cómo te gustaría participar" />
                <button className="inline-flex items-center justify-center gap-2 rounded-full bg-[#07131f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#12253f]">
                  Unirme a PANORAMA <ArrowRight size={18} />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/10 bg-[#07131f] px-6 py-10 text-white/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 PANORAMA SPA. Todos los derechos reservados.</p>
          <div className="flex gap-5 text-sm">
            <a href="#inicio" className="transition hover:text-white">Inicio</a>
            <a href="#soluciones" className="transition hover:text-white">Soluciones</a>
            <a href="#contacto" className="transition hover:text-white">Contacto</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
