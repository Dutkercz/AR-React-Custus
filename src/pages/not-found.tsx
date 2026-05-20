import React from "react";
import LinkButton from "../components/link-button";

const PageNotFound = () => {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-12rem)] items-center justify-center px-4 py-20 text-center sm:px-6">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-12 shadow-xl shadow-slate-200/40">
        <h1 className="text-5xl font-bold text-slate-950">404</h1>
        <p className="mt-4 text-lg text-slate-600">Bah, se Perdemo</p>
        <p className="mt-2 text-slate-500">
          Parece que você se perdeu. Volte para a página inicial e continue.
        </p>
        <div className="mt-6" >
          <LinkButton to="/" text="Começar de novo" />
        </div>
      </div>
    </section>
  );
};

export default PageNotFound;
