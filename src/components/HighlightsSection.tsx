import { motion } from "framer-motion";
import { Award, Users } from "lucide-react";

const certifications = [
  {
    name: "Palo Alto Networks Academy",
    detail: "Network Security, Cybersecurity, Cloud Security, Security Operations (4 modules)",
    date: "Nov – Dec 2025",
  },
  {
    name: "AWS Cloud Security",
    detail: "Amazon Web Services cloud security training programs",
    date: "Mar 2026",
  },
  {
    name: "Deloitte Cyber Job Simulation",
    detail: "Forage",
    date: "Oct 2025",
  },
  {
    name: "Goldman Sachs Operations Job Simulation",
    detail: "Forage",
    date: "Oct 2025",
  },
];

const activities = [
  {
    name: "REEF (Reef Forum), RBU",
    role: "Student Member & Event Volunteer",
    detail: "Helped plan and run student-led events and campus activities, including coordination, participant management, on-ground execution, and promotion.",
  },
  {
    name: "Smart India Hackathon 2025",
    role: "Team Apex · Member",
    detail: "Built a working prototype.",
  },
  {
    name: "National Level Hackathon, MIT India",
    role: "Team The Mavericks · Participant",
    detail: "20 – 22 Aug 2026",
  },
];

const HighlightsSection = () => (
  <section id="experience" className="py-24">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span className="mb-2 block font-mono text-sm text-primary">{'<experience>'}</span>
        <h2 className="mb-4 font-heading text-3xl font-bold md:text-5xl">Experience & Recognition</h2>
        <p className="max-w-xl text-muted-foreground">
          Certifications, simulations, and campus activities from my resume.
        </p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass-card rounded-2xl p-6 md:p-8 gradient-border">
          <h3 className="mb-6 flex items-center gap-3 font-heading text-xl font-semibold">
            <Award className="text-primary" size={20} aria-hidden="true" />
            Certifications & simulations
          </h3>
          <ul className="space-y-5">
            {certifications.map((item) => (
              <li key={item.name} className="border-l border-primary/30 pl-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.date}</p>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card rounded-2xl p-6 md:p-8 gradient-border">
          <h3 className="mb-6 flex items-center gap-3 font-heading text-xl font-semibold">
            <Users className="text-primary" size={20} aria-hidden="true" />
            Leadership & activities
          </h3>
          <ul className="space-y-5">
            {activities.map((item) => (
              <li key={item.name} className="border-l border-primary/30 pl-4">
                <p className="font-semibold">{item.name}</p>
                <p className="mt-1 text-xs font-medium text-primary">{item.role}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default HighlightsSection;
