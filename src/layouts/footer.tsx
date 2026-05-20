import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

const items = [FaFacebook, FaInstagram, FaLinkedin];

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-sm">© 2026 Custus. Todos os direitos reservados.</p>
        <div className="flex items-center gap-4">
          {items.map((Item, index) => (
            <Item
              key={index}
              size={26}
              className="cursor-pointer transition hover:text-amber-400"
            />
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
