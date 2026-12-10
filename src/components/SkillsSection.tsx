import { motion } from "framer-motion";
import { useState } from "react";

const skills = [
  {
    category: "Languages",
    items: ["Python", "Java", "C", "SQL", "JavaScript"],
  },
  {
    category: "AI, Machine Learning & Data",
    items: [
      "TensorFlow", "PyTorch", "scikit-learn", "NLP", "Computer Vision",
      "Pandas", "NumPy", "Deep Learning", "Image Segmentation", "RAG",
      "LLMs", "Generative AI", "Prompt Engineering", "Grad-CAM",
    ],
  },
  {
    category: "Cybersecurity",
    items: [
      "Penetration Testing", "Ethical Hacking", "Incident Handling & Response",
      "Threat Detection", "Computer & Network Security", "Firewalls",
    ],
  },
  {
    category: "Networking & Tools",
    items: ["TCP/IP", "Wireshark", "Scapy", "Nmap", "Git", "GitHub", "VS Code", "Jupyter", "Google Colab"],
  },
  {
    category: "Web & Backend",
    items: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "FastAPI", "Next.js", "MongoDB"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary font-mono text-sm mb-2 block">{'<skills>'}</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">My Tech Arsenal</h2>
          <p className="text-muted-foreground mb-10 max-w-lg">
            Skills and tools reflected in my coursework, hands-on security practice, and projects.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {skills.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className="glass-card rounded-2xl p-6 gradient-border"
            >
              <h3 className="mb-4 font-heading text-lg font-semibold">{group.category}</h3>
              <ul className="flex flex-wrap gap-2" aria-label={group.category}>
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-secondary/70 px-3 py-1.5 text-xs text-secondary-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
