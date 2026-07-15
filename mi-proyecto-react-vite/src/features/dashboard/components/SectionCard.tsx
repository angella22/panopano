interface SectionCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  accent?: boolean;
  children?: React.ReactNode;
}

export function SectionCard({ title, description, icon, accent = false, children }: SectionCardProps) {
  return (
    <div className={`rounded-[1.75rem] border border-black/10 p-6 shadow-sm ${accent ? "bg-[#07131f] text-white" : "bg-white"}`}>
      <div className="flex items-start gap-3">
        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${accent ? "bg-white/10 text-[#c7994f]" : "bg-[#f8f3ea] text-[#c7994f]"}`}>
          {icon}
        </div>
        <div className="min-w-0">
          <h3 className={`text-xl font-semibold ${accent ? "text-white" : "text-slate-900"}`}>{title}</h3>
          <p className={`mt-2 text-sm leading-7 ${accent ? "text-slate-300" : "text-slate-600"}`}>{description}</p>
        </div>
      </div>
      {children ? <div className="mt-5">{children}</div> : null}
    </div>
  );
}
