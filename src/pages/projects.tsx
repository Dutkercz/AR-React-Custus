import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import LinkButton from "../components/link-button";
import Message from "../layouts/message";
import Loading from "../layouts/loading";
import ProjectCardComponent from "../components/project-card";

type Category = {
  id: number;
  name: string;
};

export type ProjectData = {
  id: number;
  name: string;
  budget: number;
  category: Category;
};

const Projects = () => {
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [removeLoading, setRemoveLoading] = useState(false);
  const [projectMessage, setProjectMessage] = useState("");

  const location = useLocation();
  let message = "";

  if (location.state && typeof location.state === "object") {
    message = (location.state as { message: string }).message;
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      fetch("http://localhost:5000/projects", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })
        .then((resp) => resp.json())
        .then((data) => {
          setProjects(data);
          setRemoveLoading(true);
        })
        .catch((err) => console.log(err));
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  const removeProject = (id: number) => {
    setProjectMessage("");

    fetch(`http://localhost:5000/projects/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((resp) => resp.json())
      .then(() => {
        setProjects(projects.filter((project) => project.id !== id));
        setProjectMessage("Projeto removido com sucesso!");
      })
      .catch((err) => console.log(err));
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/40 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-950">Meus Projetos</h1>
          <p className="mt-2 text-sm text-slate-600">
            Gerencie seus orçamentos e edite projetos.
          </p>
        </div>
        <LinkButton to="/new-project" text="Criar projeto" />
      </div>

      {message && <Message type="success" msg={message} />}
      {projectMessage && <Message type="success" msg={projectMessage} />}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.length > 0 &&
          projects.map((project) => (
            <ProjectCardComponent
              id={project.id}
              name={project.name}
              budget={project.budget}
              category={project.category.name}
              key={project.id}
              handleRemove={removeProject}
            />
          ))}
      </div>

      {!removeLoading && <Loading />}
      {removeLoading && projects.length === 0 && (
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 text-center text-slate-600 shadow-sm shadow-slate-200/40">
          Não há projetos cadastrados!
        </div>
      )}
    </section>
  );
}

export default Projects;
