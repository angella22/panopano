interface ButtonProps {
  children: React.ReactNode;
}

export function Button({ children }: ButtonProps) {
  return (
    <button className="rounded-full bg-[#07131f] px-8 py-3 text-sm font-semibold tracking-wide text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#12253f] active:scale-95">
      {children}
    </button>
  );
}
