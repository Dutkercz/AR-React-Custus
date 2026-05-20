/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, type FormEvent, type ChangeEvent } from "react";
import Input from "./input";
import SubmitButton from "./submit-button";
import Select from "./select";

type Category = {
  id: number;
  name: string;
};

type Project = {
  id?: number | string;
  name?: string;
  budget?: number | string;
  cost?: number;
  services?: any[];
  category?: {
    id: number;
    name: string;
  };
};

type ProjectFormProps = {
  handleSubmit: (project: any) => void;
  btnText: string;
  projectData?: Project;
};

const ProjectForm = ({
  handleSubmit,
  btnText,
  projectData,
}: ProjectFormProps) => {
  const [project, setProject] = useState<Project>(projectData || {});
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/categories", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((resp) => resp.json())
      .then((data) => setCategories(data))
      .catch((err) => console.log(err));
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();

    const prepared = {
      ...project,
      budget:
        project.budget !== undefined && project.budget !== ""
          ? Number(project.budget)
          : 0,
      id: project.id !== undefined ? Number(project.id as any) : undefined,
    } as Project;

    const finalProject = projectData ? { ...(projectData as any), ...prepared } : prepared;

    handleSubmit(finalProject);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setProject({ ...project, [e.target.name]: e.target.value });
  };

  const handleCategory = (e: ChangeEvent<HTMLSelectElement>) => {
    const selectedIndex = e.target.selectedIndex;
    const selectedOption = e.target.options[selectedIndex];

    setProject({
      ...project,
      category: {
        id: Number(e.target.value),
        name: selectedOption.text,
      },
    });
  }

  return (
    <form className="w-full my-[2em] mx-0" onSubmit={submit}>
      <Input
        type="text"
        text="Nome do projeto"
        name="name"
        placeholder="Insira o nome do projeto"
        handleOnChange={handleChange}
        value={project.name ? String(project.name) : ""}
      />
      <Input
        type="number"
        text="Orçamento do projeto"
        name="budget"
        placeholder="Insira o orçamento total"
        handleOnChange={handleChange}
        value={project.budget !== undefined ? String(project.budget) : ""}
      />
      <Select
        name="category_id"
        text="Selecione a categoria"
        options={categories}
        handleOnChange={handleCategory}
        value={project.category ? String(project.category.id) : ""}
      />
      <SubmitButton text={btnText} />
    </form>
  );
};

export default ProjectForm;
