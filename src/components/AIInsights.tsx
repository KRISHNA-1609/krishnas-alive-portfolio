import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Brain, ArrowRight, Loader2 } from "lucide-react";
import { supabase, supabaseConfigError } from "@/integrations/supabase/client";
import Spotlight from "@/components/Spotlight";

type Insights = {
  headline: string;
  focus: { area: string; reason: string }[];
  nextMove: string;
  vibe: string;
};

const AIInsights = () => {
  const [insights, setInsights] = useState<Insights | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true); setError(null);
    try {
      if (!supabase) {
        throw new Error(supabaseConfigError || "AI insights are not configured.");
      }
      const { data, error: err } = await supabase.functions.invoke("ai-insights", { body: {} });
      if (err) throw err;
      if (isInsights(data?.insights)) setInsights(data.insights);
      else setError(data?.error || "The insights service returned an invalid response.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to generate insights.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <section id="ai-insights" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
          <span className="text-primary font-mono text-sm mb-2 block">{'<ai-analysis>'}</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4 flex items-center gap-3">
            <Brain className="text-accent" size={36} />
            AI-Generated Insights
          </h2>
          <p className="text-muted-foreground max-w-lg">
            Generated from public GitHub repository data to summarize current technical themes.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="relative glass-card rounded-3xl p-8 md:p-10 gradient-border overflow-hidden"
        >
          <Spotlight color="280 80% 55%" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

          {loading ? (
            <div className="flex items-center gap-3 text-muted-foreground py-12 justify-center">
              <Loader2 className="animate-spin" size={20} />
              <span className="font-mono text-sm">AI is analyzing portfolio...</span>
            </div>
          ) : error ? (
            <div className="py-8 text-center">
              <p className="text-sm text-muted-foreground" role="alert">{error}</p>
              <button
                type="button"
                onClick={load}
                className="mt-4 rounded-lg bg-secondary px-4 py-2 text-sm font-medium transition-colors hover:bg-primary/10 hover:text-primary"
              >
                Try again
              </button>
            </div>
          ) : insights ? (
            <div className="relative space-y-8">
              <div className="flex items-start gap-3">
                <Sparkles className="text-accent shrink-0 mt-1" size={20} />
                <h3 className="text-xl md:text-2xl font-heading font-bold leading-snug">
                  "{insights.headline}"
                </h3>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                {insights.focus.map((f, i) => (
                  <motion.div
                    key={f.area}
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }} viewport={{ once: true }}
                    className="p-5 rounded-xl bg-secondary/30 border border-border/50 backdrop-blur-sm"
                  >
                    <p className="text-[10px] font-mono text-primary mb-2">FOCUS_{i + 1}</p>
                    <h4 className="font-semibold mb-2">{f.area}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{f.reason}</p>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border/50">
                <div className="flex items-center gap-3">
                  <ArrowRight className="text-primary" size={18} />
                  <p className="text-sm"><span className="text-muted-foreground">Next move: </span>{insights.nextMove}</p>
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-accent/10 text-accent border border-accent/20">
                  vibe: {insights.vibe}
                </span>
              </div>
            </div>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
};

function isInsights(value: unknown): value is Insights {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return typeof candidate.headline === "string" &&
    candidate.headline.length <= 240 &&
    Array.isArray(candidate.focus) &&
    candidate.focus.length > 0 &&
    candidate.focus.length <= 3 &&
    candidate.focus.every((focus) =>
      !!focus &&
      typeof focus === "object" &&
      typeof (focus as Record<string, unknown>).area === "string" &&
      ((focus as Record<string, unknown>).area as string).length <= 80 &&
      typeof (focus as Record<string, unknown>).reason === "string" &&
      ((focus as Record<string, unknown>).reason as string).length <= 280
    ) &&
    typeof candidate.nextMove === "string" &&
    candidate.nextMove.length <= 240 &&
    typeof candidate.vibe === "string" &&
    candidate.vibe.length <= 60;
}

export default AIInsights;
