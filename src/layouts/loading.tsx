const Loading = () => {
  return (
    <div className="flex min-h-[240px] items-center justify-center p-8">
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-lg shadow-slate-200/40">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-amber-500 border-t-transparent"></div>
        <p className="text-sm font-medium text-slate-700">Carregando...</p>
      </div>
    </div>
  );
}

export default Loading;
