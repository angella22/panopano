import type { ChangeEventHandler, ReactNode } from "react";

interface AuthInputFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
  error?: string;
  icon: ReactNode;
  rightContent?: ReactNode;
  inputMode?: string;
}

export function AuthInputField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  autoComplete,
  error,
  icon,
  rightContent,
  inputMode,
}: AuthInputFieldProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">{label}</span>
      <div className={`flex items-center gap-3 rounded-2xl border px-4 py-3 transition ${error ? "border-red-300 bg-red-50" : "border-black/10 bg-[#f8f3ea]"}`}>
        <div className="shrink-0">{icon}</div>
        <input
          name={name}
          type={type}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          inputMode={inputMode as never}
          className="w-full border-none bg-transparent outline-none"
          placeholder={placeholder}
        />
        {rightContent ? <div className="shrink-0">{rightContent}</div> : null}
      </div>
      {error ? <p className="mt-2 text-sm text-red-600">{error}</p> : null}
    </label>
  );
}
