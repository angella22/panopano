import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footerText: string;
  footerLink: string;
  footerLinkLabel: string;
}

export function AuthLayout({
  title,
  subtitle,
  children,
  footerText,
  footerLink,
  footerLinkLabel,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-[#f7f2ea]">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-10 lg:px-8">
        <div className="grid w-full overflow-hidden rounded-[2rem] border border-black/10 bg-white shadow-2xl lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative hidden bg-[#07131f] p-10 text-white lg:flex lg:flex-col lg:justify-between">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(199,153,79,0.24),_transparent_45%)]" />
            <div className="relative">
              <img
                src="https://www.panorama-chile.cl/_next/image?url=%2Fimages%2Flogo-panorama.png&w=96&q=75"
                alt="PANORAMA"
                className="h-12 w-12 rounded-full object-cover"
              />
              <p className="mt-6 text-sm uppercase tracking-[0.3em] text-[#f7d9a7]">PANORAMA</p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight">Conecta turismo, comunidad y experiencias reales.</h1>
              <p className="mt-5 max-w-md text-sm leading-8 text-slate-300">
                Una plataforma para que viajeros, negocios y comunidades descubran lugares con más confianza y contexto.
              </p>
            </div>
            <div className="relative flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-4 text-sm text-slate-300">
              <ShieldCheck className="text-[#c7994f]" size={18} />
              <span>Acceso seguro para usuarios, administradores y soporte técnico.</span>
            </div>
          </div>

          <div className="p-8 sm:p-10 lg:p-12">
            <div className="mb-8">
              <p className="text-sm uppercase tracking-[0.3em] text-[#c7994f]">Bienvenido</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-900">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{subtitle}</p>
            </div>

            {children}

            <div className="mt-8 text-sm text-slate-600">
              {footerText}{" "}
              <Link to={footerLink} className="font-semibold text-[#07131f] transition hover:text-[#c7994f]">
                {footerLinkLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
