import LinkButton from "../components/link-button";
import confrin from "../assets/cofrinho.png";

const Home = () => {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-12rem)] max-w-6xl flex-col items-center justify-center gap-10 px-4 pb-16 pt-10 text-center sm:px-6">
      <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-10 shadow-xl shadow-slate-200/40 backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.35em] text-amber-500">
          Controle financeiro
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          Gerencie seus projetos com{" "}
          <span className="text-amber-500">Custus</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
          Organize orçamentos, serviços e custos em um só lugar. Fácil de usar,
          elegante e preparado para fazer seu controle fluir.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <LinkButton to="/new-project" text="Criar projeto" />
          <LinkButton to="/projects" text="Ver projetos" />
        </div>
      </div>

      <img
        className="mx-auto h-80 w-auto rounded-[2rem] object-cover shadow-2xl shadow-slate-300/30"
        src={confrin}
        alt="Cofrinho"
      />
    </section>
  );
};

export default Home;
