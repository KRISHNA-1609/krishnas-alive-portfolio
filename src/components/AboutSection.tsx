import { motion } from "framer-motion";
import krishnaImg from "@/assets/krishna.jpeg";
import { MapPin, GraduationCap, School } from "lucide-react";
import ExternalLink from "@/components/ExternalLink";

const education = [
  {
    icon: GraduationCap,
    title: "Ramdeobaba University, Nagpur",
    subtitle: "B.Tech, Computer Science Engineering (Cyber Security) · Aug 2024 – May 2028",
    description: "Third-year student · CGPA: 8.7/10",
    current: true,
  },
  {
    icon: School,
    title: "MHAC School, Jammu",
    subtitle: "Class XII · Apr 2022 – Mar 2024",
    description: "Class XII: 75.4% · Class X: 73.4%",
    current: false,
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-primary font-mono text-sm mb-2 block">{'<about>'}</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">About Me</h2>
        </motion.div>

        <div className="grid min-w-0 grid-cols-1 items-start gap-16 lg:grid-cols-2">
          {/* 3D-style image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex min-w-0 justify-center lg:sticky lg:top-24"
          >
            <motion.div
              whileHover={{ rotateY: 15, rotateX: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 150, damping: 20 }}
              style={{ perspective: 1200, transformStyle: "preserve-3d" }}
              className="relative"
            >
              <div className="w-72 h-80 md:w-80 md:h-[420px] rounded-2xl overflow-hidden pulse-glow">
                <img
                  src={krishnaImg}
                  alt="Krishna Shonka"
                  className="w-full h-full object-cover object-top"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-lg font-heading font-bold">Krishna Shonka</p>
                  <p className="text-xs text-primary font-mono">@KRISHNA-1609</p>
                </div>
              </div>
              {/* 3D shadow layers */}
              <div className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl border border-primary/15 -z-10" />
              <div className="absolute -bottom-6 -right-6 w-full h-full rounded-2xl border border-primary/8 -z-20" />
            </motion.div>
          </motion.div>

          {/* About content */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="min-w-0"
          >
            <div className="flex items-center gap-3 mb-6 text-sm text-muted-foreground">
              <MapPin size={14} className="text-primary" />
              <span>Jammu, J&K, India</span>
            </div>

            <div className="space-y-4 text-muted-foreground text-sm leading-relaxed mb-8">
              <p>
                I’m <span className="text-foreground font-semibold">Krishna Shonka</span>, a third-year Computer Science Engineering
                (Cyber Security) student at Ramdeobaba University, Nagpur. I’m interested in the intersection of cybersecurity
                and artificial intelligence.
              </p>
              <p>
                My current learning spans <span className="text-primary">machine learning, deep learning, RAG, and large language models</span>,
                alongside ethical hacking, penetration testing, and threat detection. I strengthen those foundations through CTF
                challenges and TryHackMe labs, then apply them in practical projects.
              </p>
              <p>
                I’m looking to apply AI and machine learning to real security challenges while continuing to build secure,
                useful software through hands-on problem solving.
              </p>
            </div>

            <div className="space-y-6 mb-8">
              <h3 className="text-sm font-mono text-primary">// Education</h3>
              {education.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.15 }}
                  className="flex gap-4"
                >
                  <div className={`mt-1 p-2 rounded-lg shrink-0 ${item.current ? "bg-primary/20 text-primary" : "bg-secondary text-muted-foreground"}`}>
                    <item.icon size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground">{item.title}</p>
                    <p className="text-xs text-primary">{item.subtitle}</p>
                    <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-3">
              {[
                { label: "GitHub", href: "https://github.com/KRISHNA-1609" },
                { label: "LinkedIn", href: "https://www.linkedin.com/in/krishna-shonka-903a67358/" },
              ].map((link) => (
                <ExternalLink
                  key={link.label}
                  href={link.href}
                  className="px-5 py-2.5 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:-translate-y-0.5"
                >
                  {link.label} ↗
                </ExternalLink>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
