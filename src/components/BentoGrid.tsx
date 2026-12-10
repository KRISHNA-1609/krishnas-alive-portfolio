import { motion } from "framer-motion";
import { Brain, Code2, GraduationCap, ShieldCheck } from "lucide-react";

const BentoGrid = () => {
  const cards = [
    {
      icon: GraduationCap,
      eyebrow: "EDUCATION",
      title: "Computer Science Engineering",
      detail: "Cyber Security · Ramdeobaba University, Nagpur",
      className: "md:col-span-2",
    },
    {
      icon: Brain,
      eyebrow: "AI / ML",
      title: "NeuroX",
      detail: "MRI-based tumor classification, segmentation, and severity analysis.",
      className: "",
    },
    {
      icon: ShieldCheck,
      eyebrow: "CYBERSECURITY",
      title: "FraudGuard",
      detail: "Real-time transaction risk monitoring and automated bot detection.",
      className: "",
    },
    {
      icon: Code2,
      eyebrow: "PRACTICE",
      title: "Learn by building",
      detail: "CTF challenges, TryHackMe labs, and hands-on projects.",
      className: "md:col-span-2",
    },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {cards.map((card, index) => (
            <motion.article
              key={card.eyebrow}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className={`glass-card rounded-2xl p-6 gradient-border ${card.className}`}
            >
              <card.icon className="mb-5 text-primary" size={24} aria-hidden="true" />
              <p className="mb-2 font-mono text-[10px] tracking-wider text-primary">{card.eyebrow}</p>
              <h3 className="mb-2 font-heading text-lg font-semibold">{card.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{card.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
