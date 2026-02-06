import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";

const techStack = [
  { name: "Ubuntu Server LTS", category: "Sistema Operativo" },
  { name: "Proxmox VE", category: "Virtualización" },
  { name: "Kubernetes", category: "Orquestación" },
  { name: "PostgreSQL", category: "Base de Datos" },
  { name: "Active Directory", category: "Identidad" },
  { name: "Prometheus + Grafana", category: "Monitorización" },
  { name: "TLS / OpenSSL", category: "Cifrado" },
  { name: "Fail2ban", category: "Seguridad" },
];

const features = [
  "Autenticación multifactor (MFA) para todos los usuarios",
  "Cifrado TLS extremo a extremo en todas las comunicaciones",
  "Copias de seguridad automáticas con RPO ≤ 15 min",
  "Tiempo de recuperación (RTO) inferior a 60 minutos",
  "Escalado automático ante picos de demanda",
  "Detección de incidencias en menos de 30 minutos",
  "Segmentación de red con VLANs y DMZ",
  "Auditoría completa de accesos y operaciones",
];

const TechSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="tech" className="py-32 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-primary text-sm font-medium uppercase tracking-widest mb-4 block">
            Tecnología
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Stack <span className="text-gradient">tecnológico</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Tech stack pills */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-xl font-display font-semibold text-foreground mb-8">
              Herramientas Open Source
            </h3>
            <div className="flex flex-wrap gap-3">
              {techStack.map((tech) => (
                <div
                  key={tech.name}
                  className="glass rounded-lg px-5 py-3 hover:glow-border transition-all duration-300 group"
                >
                  <span className="font-medium text-foreground text-sm group-hover:text-primary transition-colors">
                    {tech.name}
                  </span>
                  <span className="block text-xs text-muted-foreground mt-0.5">
                    {tech.category}
                  </span>
                </div>
              ))}
            </div>

            {/* Cost comparison mini card */}
            <div className="mt-10 glass rounded-xl p-6 glow-border">
              <h4 className="font-display font-semibold text-foreground mb-4">
                Coste optimizado
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-2xl font-display font-bold text-primary">~605€</span>
                  <span className="block text-xs text-muted-foreground mt-1">OPEX mensual (autogestionado)</span>
                </div>
                <div>
                  <span className="text-2xl font-display font-bold text-foreground">~4.700€</span>
                  <span className="block text-xs text-muted-foreground mt-1">CAPEX inicial</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Features checklist */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-xl font-display font-semibold text-foreground mb-8">
              Características de seguridad
            </h3>
            <div className="space-y-4">
              {features.map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.05 }}
                  className="flex items-start gap-3 group"
                >
                  <div className="mt-1 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TechSection;
