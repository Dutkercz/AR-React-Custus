import { Link } from "react-router-dom";

const LinkButton = ({ to, text }: { to: string; text: string }) => {
  return (
    <Link
      className="inline-flex items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-500 hover:text-slate-950"
      to={to}
    >
      {text}
    </Link>
  );
};

export default LinkButton;
