"use client";

import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { SectionHeading } from "./SectionHeading";

const techCategories = [
  {
    key: "frontend",
    items: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 92 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Framer Motion", level: 88 },
      { name: "Radix UI", level: 85 },
    ],
    gradient: "from-purple-500 to-blue-500",
  },
  {
    key: "backend",
    items: [
      { name: "Node.js", level: 90 },
      { name: "Drizzle ORM", level: 88 },
      { name: "PostgreSQL", level: 85 },
      { name: "REST / API", level: 90 },
      { name: "Server Actions", level: 92 },
    ],
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    key: "ai",
    items: [
      { name: "Vercel AI SDK", level: 90 },
      { name: "OpenAI / GPT", level: 88 },
      { name: "Google AI", level: 85 },
      { name: "Image Gen AI", level: 82 },
      { name: "DeepSeek", level: 80 },
    ],
    gradient: "from-cyan-500 to-emerald-500",
  },
  {
    key: "tools",
    items: [
      { name: "Git / GitHub", level: 92 },
      { name: "Vercel", level: 95 },
      { name: "Stripe", level: 85 },
      { name: "Docker", level: 78 },
      { name: "Biome / ESLint", level: 88 },
    ],
    gradient: "from-emerald-500 to-amber-500",
  },
];

export function TechStack() {
  const t = useTranslations("techStack");

  return (
    <section id="tech-stack" className="relative py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <div className="grid md:grid-cols-2 gap-8">
          {techCategories.map((category, catIdx) => (
            <motion.div
              key={category.key}
              className="glass-card p-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.15, duration: 0.5 }}
            >
              <h3
                className={`text-xl font-bold mb-6 bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent`}
              >
                {t(category.key)}
              </h3>

              <div className="space-y-4">
                {category.items.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: catIdx * 0.15 + i * 0.05 }}
                  >
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium text-slate-700 dark:text-slate-300">
                        {item.name}
                      </span>
                      <span className="text-slate-500 dark:text-slate-500">
                        {item.level}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200 dark:bg-white/5 overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full bg-gradient-to-r ${category.gradient}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          delay: catIdx * 0.15 + i * 0.05 + 0.3,
                          duration: 0.8,
                          ease: "easeOut",
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

