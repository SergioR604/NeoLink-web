import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Globe,
  ShieldCheck,
  Database,
  Server,
  Lock,
  Activity,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Intranet Corporativa",
    desc: "Portal interno para empleados con acceso seguro a recursos, documentos y herramientas de gestión empresarial.",
  },
  {
    icon: ShieldCheck,
    title: "Extranet Segura",
    desc: "Acceso controlado para clientes y partners a servicios y documentación de la empresa mediante autenticación robusta.",
  },
  {
    icon: Lock,
    title: "Active Directory",
    desc: "Gestión centralizada de usuarios con políticas de acceso unificadas, MFA y control de permisos granular.",
  },
  {
    icon: Database,
    title: "Base de Datos PostgreSQL",
    desc: "Almacenamiento robusto de usuarios, documentos y registros de auditoría con backups automáticos diarios.",
  },
  {
    icon: Server,
    title: "Despliegue en Kubernetes",
    desc: "Infraestructura cloud con orquestación de contenedores para alta disponibilidad y escalado automático.",
  },
  {
    icon: Activity,
    title: "Monitorización Continua",
    desc: "Prometheus + Grafana para métricas en tiempo real, alertas automáticas y detección de incidencias en menos de 30 min.",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-32 relative" ref={ref}>
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-primary text-sm font-medium uppercase tracking-widest mb-4 block">
            Servicios
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Qué <span className="text-gradient">ofrecemos</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass rounded-xl p-8 group hover:glow-border transition-all duration-500 relative overflow-hidden"
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-display font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
