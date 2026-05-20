import { BsFillTrashFill } from "react-icons/bs";
import type { MouseEvent } from "react";

type ServiceCardProps = {
  id: string;
  name: string;
  cost: number;
  description: string;
  handleRemove: (id: string, cost: number) => void;
};

const ServiceCard = ({
  id,
  name,
  cost,
  description,
  handleRemove,
}: ServiceCardProps) => {
  const remove = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    handleRemove(id, cost);
  };

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="text-xl font-semibold text-slate-950">{name}</h4>
          <p className="mt-2 text-sm text-slate-600">
            <span className="font-semibold text-slate-800">Custo total:</span>{" "}
            R${cost}
          </p>
        </div>
        <button
          onClick={remove}
          className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-400"
        >
          <BsFillTrashFill />
          Excluir
        </button>
      </div>
      <p className="mt-4 text-slate-600">{description}</p>
    </div>
  );
}

export default ServiceCard;
