"use client";

import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { SectionHeading } from "./SectionHeading";
import {
  ExternalLink,
  Github,
  Zap,
  Image,
  FileSpreadsheet,
  Video,
  Mic,
  FileText,
} from "lucide-react";

const projects = [
  {
    key: "fastsaas",
    icon: Zap,
    gradient: "from-purple-500 to-blue-500",
    glowColor: "from-purple-500/30 via-blue-500/30 to-purple-500/30",
    github: "https://github.com/shuaipotian-joke/fastsaas",
    url: "#",
    tags: ["Next.js", "TypeScript", "Tailwind", "Stripe", "AI SDK"],
  },
  {
    key: "picmagic",
    icon: Image,
    gradient: "from-pink-500 to-rose-500",
    glowColor: "from-pink-500/30 via-rose-500/30 to-pink-500/30",
    github: "https://github.com/shuaipotian-joke/picmagic",
    url: "#",
    tags: ["Next.js", "AI", "Image Generation", "Replicate"],
  },
  {
    key: "smartexcel",
    icon: FileSpreadsheet,
    gradient: "from-emerald-500 to-teal-500",
    glowColor: "from-emerald-500/30 via-teal-500/30 to-emerald-500/30",
    github: "https://github.com/shuaipotian-joke/smartexcel",
    url: "#",
    tags: ["Next.js", "AI", "Excel", "OpenAI"],
  },
  {
    key: "veomagic",
    icon: Video,
    gradient: "from-blue-500 to-indigo-500",
    glowColor: "from-blue-500/30 via-indigo-500/30 to-blue-500/30",
    github: "https://github.com/shuaipotian-joke/veomagic",
    url: "#",
    tags: ["Next.js", "AI", "Video Generation", "Google Veo"],
  },
  {
    key: "voicemake",
    icon: Mic,
    gradient: "from-amber-500 to-orange-500",
    glowColor: "from-amber-500/30 via-orange-500/30 to-amber-500/30",
    github: "https://github.com/shuaipotian-joke/voicemake",
    url: "#",
    tags: ["Next.js", "AI", "TTS", "Voice Synthesis"],
  },
  {
    key: "contentflow",
    icon: FileText,
    gradient: "from-cyan-500 to-blue-500",
    glowColor: "from-cyan-500/30 via-blue-500/30 to-cyan-500/30",
    github: "https://github.com/shuaipotian-joke/contentflow",
    url: "#",
    tags: ["Next.js", "CMS", "MDX", "Automation"],
  },
];

export function Projects() {
  const t = useTranslations("projects");

  return (
    <section id="projects" className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.key}
                className="group relative"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                {/* Glow on hover */}
                <div
                  className={`absolute -inset-1 rounded-2xl bg-gradient-to-r ${project.glowColor} opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500`}
                />

                <div className="relative glass-card border-gradient overflow-hidden h-full">
                  <div className="p-6 flex flex-col h-full">
                    {/* Icon & Title */}
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className={`p-2.5 rounded-xl bg-gradient-to-br ${project.gradient} text-white`}
                      >
                        <Icon size={22} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                        {t(`${project.key}.name`)}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4 flex-grow">
                      {t(`${project.key}.description`)}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-xs rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-300 border border-purple-500/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-3 pt-4 border-t border-slate-200/50 dark:border-white/10">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-purple-500 dark:hover:text-purple-400 transition-colors"
                        whileHover={{ x: 3 }}
                      >
                        <Github size={16} />
                        {t("viewSource")}
                      </motion.a>
                      {project.url !== "#" && (
                        <motion.a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-purple-500 dark:hover:text-purple-400 transition-colors"
                          whileHover={{ x: 3 }}
                        >
                          <ExternalLink size={16} />
                          {t("viewProject")}
                        </motion.a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

