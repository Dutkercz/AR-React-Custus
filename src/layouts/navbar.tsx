import { Link, NavLink } from "react-router-dom";
import Logo from "../assets/moeda.png";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-slate-950/95 text-white shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={Logo}
            alt="Logo"
            className="h-14 w-14 rounded-full border border-slate-700 bg-white p-2 object-contain"
          />
          <span className="text-lg font-semibold tracking-tight text-white">
            Custus
          </span>
        </Link>

        <div className="flex flex-wrap items-center justify-end gap-4 text-sm font-medium sm:gap-6">
          <NavLink
            className={({ isActive }) =>
              `transition-colors duration-200 ${
                isActive ? "text-amber-300" : "text-slate-200 hover:text-white"
              }`
            }
            to="/"
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `transition-colors duration-200 ${
                isActive ? "text-amber-300" : "text-slate-200 hover:text-white"
              }`
            }
            to="/company"
          >
            Nossa Empresa
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `transition-colors duration-200 ${
                isActive ? "text-amber-300" : "text-slate-200 hover:text-white"
              }`
            }
            to="/new-project"
          >
            Criar Projeto
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `transition-colors duration-200 ${
                isActive ? "text-amber-300" : "text-slate-200 hover:text-white"
              }`
            }
            to="/projects"
          >
            Projetos
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
