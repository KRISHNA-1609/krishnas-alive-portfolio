import { motion } from "framer-motion";
import { Brain, Github, ShieldCheck } from "lucide-react";
import ExternalLink from "@/components/ExternalLink";

const projects = [
  {
    title: "NeuroX",
    subtitle: "AI-Based Brain Tumor Detection",
    description:
      "Analyzes brain MRI scans for tumor classification, segmentation, and severity analysis. Grad-CAM visualizations explain classification predictions.",
    tags: ["PyTorch", "FastAPI", "Next.js", "Grad-CAM"],
    github: "https://github.com/KRISHNA-1609/NeuroX-Brain-tumor-detection",
    demo: "https://neuro-x-brain-tumor-detection.vercel.app/",
    icon: Brain,
    category: "AI / ML · Medical Imaging",
    metrics: [
      { label: "Classification accuracy", value: "95.68%" },
      { label: "Segmentation Dice score", value: "0.956" },
    ],
    features: [],
  },
  {
    title: "FraudGuard",
    subtitle: "Real-Time Transaction Fraud Detection",
    description:
      "Full-stack fraud detection and bot prevention platform with a real-time dashboard for transaction and risk monitoring. Its REST API uses MongoDB to store transactions, bot logs, and alerts.",
    tags: ["JavaScript", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/KRISHNA-1609/FraudGuard-Detection-Ai",
    demo: null,
    icon: ShieldCheck,
    category: "Cybersecurity · Fraud & Bot Detection",
    metrics: [],
    features: ["Fraud-risk analysis and risk levels", "Automated bot detection", "Instant security alerts", "Admin-controlled thresholds"],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-primary font-mono text-sm mb-2 block">{'<projects>'}</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Featured Projects</h2>
          <p className="text-muted-foreground max-w-lg">
            Two applied projects combining AI, medical imaging, transaction monitoring, and security.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <article
                aria-labelledby={`project-${project.title.toLowerCase()}`}
                className="group glass-card rounded-2xl p-7 md:p-8 gradient-border relative h-full overflow-hidden"
              >
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/5 blur-3xl transition-opacity group-hover:bg-primary/10" />
                <div className="relative z-10 flex h-full flex-col">
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="rounded-xl border border-primary/20 bg-primary/10 p-3 text-primary">
                        <project.icon size={22} aria-hidden="true" />
                      </div>
                      <div>
                        <p className="mb-1 text-xs font-mono text-primary">{project.category}</p>
                        <h3 id={`project-${project.title.toLowerCase()}`} className="font-heading text-2xl font-bold">{project.title}</h3>
                        <p className="text-sm text-muted-foreground">{project.subtitle}</p>
                      </div>
                    </div>
                    <ExternalLink
                      href={project.github}
                      aria-label={`View ${project.title} source on GitHub`}
                      className="shrink-0 rounded-lg bg-secondary/70 p-2.5 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                    >
                      <Github size={18} aria-hidden="true" />
                    </ExternalLink>
                  </div>

                  {project.demo && (
                    <ExternalLink
                      href={project.demo}
                      className="mb-5 inline-flex w-fit items-center gap-2 rounded-lg border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
                    >
                      Open live project
                      <span aria-hidden="true">↗</span>
                    </ExternalLink>
                  )}

                  <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  {project.metrics.length > 0 && (
                    <dl className="mb-6 grid grid-cols-2 gap-3">
                      {project.metrics.map((metric) => (
                        <div key={metric.label} className="rounded-xl border border-border/70 bg-background/40 p-4">
                          <dt className="text-xs text-muted-foreground">{metric.label}</dt>
                          <dd className="mt-1 font-heading text-xl font-bold text-primary">{metric.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  {project.features.length > 0 && (
                    <ul className="mb-6 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-auto flex flex-wrap gap-2 border-t border-border/60 pt-5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-mono text-primary">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
