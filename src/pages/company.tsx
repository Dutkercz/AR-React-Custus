const Company = () => {
  return (
    <section className="mx-auto max-w-6xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-xl shadow-slate-200/40">
        <h1 className="text-4xl font-bold text-slate-950">Nossa empresa</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
          Somos apaixonados por ajudar equipes e empreendedores a gerenciar
          projetos com clareza e agilidade. O Custus foi pensado para
          simplificar o fluxo de orçamento, serviços e controle de custos.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/30">
          <h2 className="text-2xl font-semibold text-slate-950">Missão</h2>
          <p className="mt-3 text-slate-600">
            Facilitar a gestão de projetos através de uma interface intuitiva e
            um fluxo de trabalho claro para todas as etapas.
          </p>
        </div>
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/30">
          <h2 className="text-2xl font-semibold text-slate-950">Visão</h2>
          <p className="mt-3 text-slate-600">
            Ser a ferramenta escolhida por quem quer controlar orçamento e
            serviços de forma simples e transparente.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Company;
