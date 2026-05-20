import type { ChangeEvent } from "react";

type Category = {
  id: number;
  name: string;
};

type SelectProps = {
  text: string;
  name: string;
  options: Category[];
  handleOnChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  value: string | number;
};

const Select = ({
  text,
  name,
  options,
  handleOnChange,
  value,
}: SelectProps) => {
  return (
    <div className="flex flex-col gap-2 mb-4">
      <label className="font-medium text-slate-700" htmlFor={name}>
        {text}
      </label>
      <select
        id={name}
        name={name}
        value={value || ""}
        onChange={handleOnChange}
        className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
      >
        <option value="">Selecione uma opção</option>
        {options.map((option) => (
          <option value={option.id} key={option.id}>
            {option.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Select;
