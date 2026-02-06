import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left - heading */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary text-sm font-medium uppercase tracking-widest mb-4 block">
              Quiénes Somos
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground leading-tight mb-6">
              La plataforma que tu empresa{" "}
              <span className="text-gradient">necesita</span>
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full" />
          </motion.div>

          {/* Right - description */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-muted-foreground leading-relaxed">
              NeoLink es un proyecto de infraestructura digital diseñado para modernizar
              y centralizar los servicios corporativos. Ofrecemos una plataforma segura,
              escalable y eficiente tanto para empleados como para clientes y partners.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Integramos herramientas de gestión interna, comunicación corporativa y
              acceso seguro a información crítica mediante una intranet, extranet,
              Active Directory centralizado y bases de datos robustas en PostgreSQL.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              La plataforma se despliega en la nube usando Kubernetes, garantizando
              alta disponibilidad y facilidad de mantenimiento, con medidas de seguridad
              avanzadas como TLS, MFA, backups automáticos y monitorización continua.
            </p>
          </motion.div>
        </div>

        {/* Targets */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid md:grid-cols-3 gap-6 mt-20"
        >
          {[
            {
              title: "Empleados",
              desc: "Acceso seguro a la intranet corporativa, gestión centralizada de identidades y herramientas de colaboración interna.",
            },
            {
              title: "Clientes y Partners",
              desc: "Portal extranet dedicado con acceso controlado a recursos, documentos y servicios de la empresa.",
            },
            {
              title: "Administradores TI",
              desc: "Gestión completa de la infraestructura, monitorización en tiempo real y control de seguridad avanzado.",
            },
          ].map((item, i) => (
            <div
              key={item.title}
              className="glass rounded-xl p-8 hover:glow-border transition-all duration-500 group"
            >
              <div className="text-primary font-display font-bold text-5xl opacity-20 mb-4 group-hover:opacity-40 transition-opacity">
                0{i + 1}
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
