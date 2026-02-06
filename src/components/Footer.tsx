const Footer = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
            <span className="font-display font-bold text-primary-foreground text-xs">N</span>
          </div>
          <span className="font-display font-semibold text-foreground text-sm">
            Neo<span className="text-primary">Link</span>
          </span>
        </div>

        <p className="text-xs text-muted-foreground">
          © 2025 NeoLink — Proyecto Intermodular 2ºASIX. Oscar Muñoz, Unai Rosa, Sergio Robles.
        </p>

        <div className="flex gap-6">
          {["Inicio", "Servicios", "Equipo", "Contacto"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
