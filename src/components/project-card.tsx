import { Link } from "react-router-dom";

import { BsPencil, BsFillTrashFill } from "react-icons/bs";
import type { SyntheticEvent } from "react";

type ProjectCardProps = {
  id: number;
  name: string;
  budget: number;
  category: string;
  handleRemove: (id: number) => void;
};

const  ProjectCard = ({
  id,
  name,
  budget,
  category,
  handleRemove,
}: ProjectCardProps) => {
  const remove = (e: SyntheticEvent) => {
    e.preventDefault();
    handleRemove(id);
  };

  return (
    <div className="w-full p-4 border border-gray-300 rounded-md">
      <h4>{name}</h4>
      <p>
        <span>Orçamento:</span> R${budget}
      </p>
      <p className="text-sm text-gray-600">
        <span className="font-medium">Categoria:</span> {category}
      </p>
      <div className="flex space-x-2">
        <Link to={`/projects/${id}`}>
          <BsPencil /> Editar
        </Link>
        <button onClick={remove}>
          <BsFillTrashFill />
          Excluir
        </button>
      </div>
    </div>
  );
}

export default ProjectCard;
