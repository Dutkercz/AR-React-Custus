import { useState, type ChangeEvent, type FormEvent } from "react";
import Input from "../components/input";
import SubmitButton from "../components/submit-button";
import { type ProjectData } from "../pages/project";

type Service = {
  id?: string;
  name: string;
  cost: number;
  description: string;
};

type ProjectFormProps = {
  handleSubmit: (project: ProjectData) => void;
  btnText: string;
  projectData: ProjectData;
};

const ServiceForm = ({ handleSubmit, btnText, projectData }: ProjectFormProps) => {
  const [service, setService] = useState<Service>({
    name: "",
    cost: 0,
    description: "",
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();

    const updatedProject = { ...projectData };
    if (!updatedProject.services) {
      updatedProject.services = [];
    }

    updatedProject.services.push(service as never);
    handleSubmit(updatedProject);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setService({
      ...service,
      [e.target.name]:
        e.target.name === "cost"
          ? parseFloat(e.target.value) || 0
          : e.target.value,
    });
  }

  return (
    <form
      className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm shadow-slate-200/40"
      onSubmit={submit}
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <Input
          type="text"
          text="Nome do serviço"
          name="name"
          placeholder="Insira o nome do serviço"
          handleOnChange={handleChange}
          value={service.name}
        />
        <Input
          type="number"
          text="Custo do serviço"
          name="cost"
          placeholder="Insira o valor total"
          handleOnChange={handleChange}
          value={service.cost.toString()}
        />
      </div>
      <Input
        type="text"
        text="Descrição do serviço"
        name="description"
        placeholder="Descreva o serviço"
        handleOnChange={handleChange}
        value={service.description}
      />
      <div className="mt-4 flex justify-end">
        <SubmitButton text={btnText} />
      </div>
    </form>
  );
}

export default ServiceForm;
