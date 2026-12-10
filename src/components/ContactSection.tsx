import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle, LoaderCircle } from "lucide-react";
import ExternalLink from "@/components/ExternalLink";
import { supabase, supabaseConfigError } from "@/integrations/supabase/client";

const ContactSection = () => {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", reason: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      if (!supabase) {
        throw new Error(supabaseConfigError || "The contact service is not configured. Please email me directly.");
      }

      const { error } = await supabase.functions.invoke("contact", {
        body: {
          name: `${form.firstName} ${form.lastName}`.trim(),
          email: form.email,
          subject: form.reason,
          message: form.message,
        },
      });
      if (error) throw error;

      setStatus("sent");
      setForm({ firstName: "", lastName: "", email: "", reason: "", message: "" });
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Message could not be sent. Please email me directly.");
    }
  };

  const inputClasses = "w-full px-4 py-3.5 rounded-xl bg-card border border-border text-foreground text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all duration-300 placeholder:text-muted-foreground/50";
  const updateForm = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setStatus("idle");
    setErrorMessage("");
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm mb-2 block">{'<contact>'}</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Let's Build Something Amazing</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Interested in collaborating, have a project idea, or just want to connect?
            I'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          {/* Contact info side */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <a href="mailto:krishnashonka@gmail.com" className="glass-card block rounded-2xl p-6 gradient-border transition-colors hover:border-primary/40">
              <Mail size={20} className="text-primary mb-3" />
              <p className="text-sm font-semibold mb-1">Email</p>
              <p className="text-xs text-muted-foreground">krishnashonka@gmail.com</p>
            </a>
            <div className="glass-card rounded-2xl p-6 gradient-border">
              <MapPin size={20} className="text-primary mb-3" />
              <p className="text-sm font-semibold mb-1">Location</p>
              <p className="text-xs text-muted-foreground">Jammu, J&K, India</p>
            </div>
            <a href="tel:+918899990354" className="glass-card block rounded-2xl p-6 gradient-border transition-colors hover:border-primary/40">
              <Phone size={20} className="text-primary mb-3" />
              <p className="text-sm font-semibold mb-1">Phone</p>
              <p className="text-xs text-muted-foreground">+91 88999 90354</p>
            </a>
            <div className="glass-card rounded-2xl p-6 gradient-border">
              <p className="text-xs text-muted-foreground mb-3">Connect with me</p>
              <div className="flex flex-col gap-2">
                {[
                  { label: "GitHub", href: "https://github.com/KRISHNA-1609" },
                  { label: "LinkedIn", href: "https://www.linkedin.com/in/krishna-shonka-903a67358/" },
                ].map((link) => (
                  <ExternalLink
                    key={link.label}
                    href={link.href}
                    className="text-sm font-medium text-foreground hover:text-primary transition-colors flex items-center justify-between group"
                  >
                    {link.label}
                    <span className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all">→</span>
                  </ExternalLink>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  aria-label="First name"
                  autoComplete="given-name"
                  placeholder="First name"
                  value={form.firstName}
                  onChange={(e) => updateForm("firstName", e.target.value)}
                  className={inputClasses}
                  required
                />
                <input
                  type="text"
                  aria-label="Last name"
                  autoComplete="family-name"
                  placeholder="Last name"
                  value={form.lastName}
                  onChange={(e) => updateForm("lastName", e.target.value)}
                  className={inputClasses}
                />
              </div>
              <input
                type="email"
                aria-label="Your email"
                autoComplete="email"
                placeholder="Email address"
                value={form.email}
                onChange={(e) => updateForm("email", e.target.value)}
                className={inputClasses}
                required
              />
              <select
                aria-label="Reason for contacting"
                value={form.reason}
                onChange={(e) => updateForm("reason", e.target.value)}
                className={inputClasses}
                required
              >
                <option value="">Select a topic...</option>
                <option value="Internship Opportunity">Internship Opportunity</option>
                <option value="Project Collaboration">Project Collaboration</option>
                <option value="Freelance Work">Freelance / Contract Work</option>
                <option value="General Inquiry">General Inquiry</option>
                <option value="Other">Other</option>
              </select>
              <div className="relative">
                <textarea
                  aria-label="Message"
                  placeholder="Write your message..."
                  value={form.message}
                  onChange={(e) => updateForm("message", e.target.value)}
                  rows={5}
                  maxLength={500}
                  className={`${inputClasses} resize-none`}
                  required
                />
                <span className="absolute bottom-3 right-3 text-[10px] text-muted-foreground/50">
                  {form.message.length}/500
                </span>
              </div>

              {status === "sent" && (
                <p className="text-sm text-emerald-400" role="status">
                  <CheckCircle size={16} className="mr-2 inline" aria-hidden="true" />
                  Thanks for reaching out. Your message has been sent.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-destructive" role="alert">
                  {errorMessage}{" "}
                  <a className="underline underline-offset-2" href="mailto:krishnashonka@gmail.com">Email me directly</a>.
                </p>
              )}

              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "sending" ? (
                  <>
                    <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : status === "sent" ? (
                  <>
                    <CheckCircle size={16} />
                    Send another message
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
