"use client";

import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { SectionHeading } from "./SectionHeading";
import { GlassCard } from "./GlassCard";
import { Rocket, Layers, Brain, Globe } from "lucide-react";

const highlights = [
  { key: "projects", icon: Rocket, color: "text-purple-400" },
  { key: "stack", icon: Layers, color: "text-blue-400" },
  { key: "ai", icon: Brain, color: "text-cyan-400" },
  { key: "global", icon: Globe, color: "text-emerald-400" },
];

export function About() {
  const t = useTranslations("about");

  return (
    <section id="about" className="relative py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card p-8">
              <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                {t("description")}
              </p>
            </div>
          </motion.div>

          {/* Highlights */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  <GlassCard glow hover>
                    <div className="flex flex-col items-center text-center gap-3">
                      <div
                        className={`p-3 rounded-xl bg-white/5 dark:bg-white/5 ${item.color}`}
                      >
                        <Icon size={28} />
                      </div>
                      <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                        {t(`highlights.${item.key}`)}
                      </span>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

