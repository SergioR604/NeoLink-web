import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Server, Shield } from "lucide-react";

const team = [
  {
    name: "Oscar Muñoz Herrera",
    role: "Desarrollo & Sistemas",
    icon: Code,
  },
  {
    name: "Unai Rosa Pedro",
    role: "Infraestructura & Redes",
    icon: Server,
  },
  {
    name: "Sergio Robles Marti",
    role: "Seguridad & DevOps",
    icon: Shield,
  },
];

const TeamSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="team" className="py-32 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-primary text-sm font-medium uppercase tracking-widest mb-4 block">
            Equipo
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Nuestro <span className="text-gradient">equipo</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            Un equipo multidisciplinar de 2º ASIX comprometido con la innovación
            y la excelencia técnica.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass rounded-xl p-8 text-center group hover:glow-border transition-all duration-500"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-glow-secondary/20 flex items-center justify-center mx-auto mb-6 group-hover:from-primary/30 group-hover:to-glow-secondary/30 transition-all">
                <member.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-display font-semibold text-foreground mb-1">
                {member.name}
              </h3>
              <p className="text-sm text-primary font-medium">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
