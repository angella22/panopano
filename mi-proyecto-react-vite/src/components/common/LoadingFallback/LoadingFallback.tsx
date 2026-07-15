export function LoadingFallback({ message = "Cargando..." }: { message?: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f2ea] px-6 py-10">
      <div className="w-full max-w-md rounded-[2rem] border border-black/10 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#c7994f]/20 bg-[#f8f3ea]">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#c7994f] border-t-transparent" />
        </div>
        <p className="mt-5 text-lg font-semibold text-slate-900">{message}</p>
        <p className="mt-2 text-sm leading-7 text-slate-600">Estamos preparando tu espacio para que la experiencia se sienta más natural.</p>
      </div>
    </div>
  );
}
