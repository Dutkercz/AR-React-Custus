import { useNavigate } from "react-router-dom";
import ProjectForm from "../components/project-form";

interface Project {
  id?: number;
  name?: string;
  budget?: string;
  cost?: number;
  services?: unknown[];
  category?: {
    id: number;
    name: string;
  };
}

const NewProject = () => {
  const navigate = useNavigate();

  const createPost = (project: Project) => {
    project.cost = 0;
    project.services = [];

    fetch("http://localhost:5000/projects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(project),
    })
      .then((resp) => resp.json())
      .then(() => {
        navigate("/projects", {
          state: { message: "Projeto criado com sucesso!" },
        });
      })
      .catch((err) => console.log(err));
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-xl shadow-slate-200/40">
        <h1 className="text-3xl font-bold text-slate-950">Criar Projeto</h1>
        <p className="mt-3 text-slate-600">
          Crie seu projeto para depois adicionar os serviços.
        </p>

        <div className="mt-8">
          <ProjectForm handleSubmit={createPost} btnText="Criar Projeto" />
        </div>
      </div>
    </section>
  );
}

export default NewProject;
