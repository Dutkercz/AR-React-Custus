import type { ChangeEvent } from "react";

type InputProps = {
  type: string;
  text: string;
  name: string;
  placeholder: string;
  handleOnChange: (e: ChangeEvent<HTMLInputElement>) => void;
  value: string;
};

const Input = ({
  type,
  text,
  name,
  placeholder,
  handleOnChange,
  value,
}: InputProps) => {
  return (
    <div className="flex flex-col gap-2 mb-4">
      <label className="font-medium text-slate-700" htmlFor={name}>
        {text}
      </label>
      <input
        type={type}
        name={name}
        id={name}
        placeholder={placeholder}
        onChange={handleOnChange}
        value={value}
        className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
      />
    </div>
  );
};

export default Input;
