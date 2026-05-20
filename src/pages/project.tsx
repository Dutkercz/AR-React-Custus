import { v4 as uuidv4 } from "uuid";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

import Message from "../layouts/message";
import ProjectForm from "../components/project-form";
import ServiceForm from "../services/service-form";
import ServiceCard from "../services/service-card";
import Loading from "../layouts/loading";
import axios from "axios";

export type Service = {
  id: string;
  name: string;
  cost: number;
  description: string;
};

export type ProjectData = {
  id: number;
  name: string;
  budget: number;
  cost: number;
  category: {
    id: number;
    name: string;
  };
  services: Service[];
};

const Project = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<ProjectData | null>(null);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [services, setServices] = useState<Service[]>([]);
  const [message, setMessage] = useState("");
  const [type, setType] = useState("success");

  useEffect(() => {
    axios.get(`http://localhost:5000/projects/${id}`, {
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response : { data: ProjectData }) => {
        const data: ProjectData = response.data;
        setProject(data);
        setServices(data.services || []);
      })
      .catch((err) => console.log(err));
  }, [id]);

  const editPost = (updatedProject: ProjectData) => {
    if (updatedProject.budget < updatedProject.cost) {
      setMessage("O Orçamento não pode ser menor que o custo do projeto!");
      setType("error");
      return;
    }

    axios.put(`http://localhost:5000/projects/${updatedProject.id}`, updatedProject, {
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response : { data: ProjectData }) => {
        const data: ProjectData = response.data;
        setProject(data);
        setShowProjectForm(false);
        setMessage("Projeto atualizado!");
        setType("success");
      })
      .catch((err) => console.log(err));
  };

  const createService = (currentProject: ProjectData) => {
    if (!currentProject.services || currentProject.services.length === 0)
      return;

    const lastService =
      currentProject.services[currentProject.services.length - 1];
    lastService.id = uuidv4();

    const lastServiceCost = lastService.cost;
    const newCost =
      parseFloat(String(currentProject.cost)) +
      parseFloat(String(lastServiceCost));

    if (newCost > parseFloat(String(currentProject.budget))) {
      setMessage("Orçamento ultrapassado, verifique o valor do serviço!");
      setType("error");
      currentProject.services.pop();
      return false;
    }

    currentProject.cost = newCost;

    axios.put(`http://localhost:5000/projects/${currentProject.id}`, currentProject, {
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response : { data: ProjectData }) => {
        const data: ProjectData = response.data;
        setServices(data.services);
        setShowServiceForm(false);
        setMessage("Serviço adicionado!");
        setType("success");
      })
      .catch((err) => console.log(err));
  };

  const removeService = (serviceId: string, cost: number) => {
    if (!project) return;

    const servicesUpdated = project.services.filter(
      (service) => service.id !== serviceId,
    );

    const projectUpdated = { ...project };
    projectUpdated.services = servicesUpdated;
    projectUpdated.cost =
      parseFloat(String(projectUpdated.cost)) - parseFloat(String(cost));

    axios.put(`http://localhost:5000/projects/${projectUpdated.id}`, projectUpdated, {
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response : { data: ProjectData }) => {
        const data: ProjectData = response.data;
        setProject(data);
        setServices(servicesUpdated);
        setMessage("Serviço removido com sucesso!");
        setType("success");
      })
      .catch((err) => console.log(err));
  };

  const toggleProjectForm = () => {
    setShowProjectForm(!showProjectForm);
  };

  const toggleServiceForm = () => {
    setShowServiceForm(!showServiceForm);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {project ? (
        <div className="space-y-10">
          {message && <Message type={type} msg={message} />}

          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/40">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-slate-950">
                  Projeto: {project.name}
                </h1>
                <p className="mt-2 text-sm text-slate-600">
                  Categoria: {project.category?.name}
                </p>
              </div>
              <button
                onClick={toggleProjectForm}
                className="inline-flex items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-500 hover:text-slate-950"
              >
                {!showProjectForm ? "Editar projeto" : "Fechar"}
              </button>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm shadow-slate-200/20">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
                  Orçamento
                </p>
                <p className="mt-3 text-3xl font-semibold text-slate-950">
                  R${project.budget}
                </p>
              </div>
              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm shadow-slate-200/20">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
                  Total utilizado
                </p>
                <p className="mt-3 text-3xl font-semibold text-slate-950">
                  R${project.cost}
                </p>
              </div>
              <div className="lg:col-span-1 rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm shadow-slate-200/20">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
                  Status
                </p>
                <p className="mt-3 text-2xl font-semibold text-slate-950">
                  {project.cost <= project.budget ? "Com limite de R$ " + (project.budget - project.cost) : "Estourado"}
                </p>
              </div>
            </div>

            {showProjectForm && (
              <div className="mt-10 rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-sm shadow-slate-200/20">
                <ProjectForm
                  handleSubmit={editPost}
                  btnText="Concluir Edição"
                  projectData={project}
                />
              </div>
            )}
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/40">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-950">
                  Adicione um serviço
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Adicione um serviço novo ao projeto atual.
                </p>
              </div>
              <button
                onClick={toggleServiceForm}
                className="inline-flex items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-500 hover:text-slate-950"
              >
                {!showServiceForm ? "Adicionar Serviço" : "Fechar"}
              </button>
            </div>

            {showServiceForm && (
              <div className="mt-8">
                <ServiceForm
                  handleSubmit={createService}
                  btnText="Adicionar Serviço"
                  projectData={project}
                />
              </div>
            )}
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-950">Serviços</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {services.length > 0 ? (
                services.map((service) => (
                  <ServiceCard
                    id={service.id}
                    name={service.name}
                    cost={service.cost}
                    description={service.description}
                    key={service.id}
                    handleRemove={removeService}
                  />
                ))
              ) : (
                <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 text-slate-600 shadow-sm shadow-slate-200/20">
                  Não há serviços cadastrados.
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <Loading />
      )}
    </section>
  );
};

export default Project;
