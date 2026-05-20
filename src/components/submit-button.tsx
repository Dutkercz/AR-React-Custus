const SubmitButton = ({ text }: { text: string }) => {
  return (
    <button className="inline-flex items-center justify-center rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500">
      {text}
    </button>
  );
};

export default SubmitButton;
