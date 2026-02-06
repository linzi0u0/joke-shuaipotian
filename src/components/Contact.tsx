"use client";

import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { SectionHeading } from "./SectionHeading";
import { GlowOrb } from "./GlowOrb";
import { Mail, Github, ExternalLink } from "lucide-react";

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    url: "https://github.com/shuaipotian-joke",
    color: "from-gray-600 to-gray-800 dark:from-gray-400 dark:to-gray-200",
    hoverGlow: "group-hover:shadow-gray-500/25",
  },
  {
    name: "Email",
    icon: Mail,
    url: "mailto:1045501964@qq.com",
    color: "from-purple-500 to-blue-500",
    hoverGlow: "group-hover:shadow-purple-500/25",
  },
];

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="relative py-32 px-4 overflow-hidden">
      {/* Background glow */}
      <GlowOrb
        color="bg-purple-600"
        size="w-96 h-96"
        className="top-0 left-1/2 -translate-x-1/2"
        delay={0}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <motion.div
          className="glass-card p-8 md:p-12 text-center border-gradient"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-10 max-w-xl mx-auto">
            {t("description")}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target={link.url.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className={`group flex items-center gap-3 px-6 py-3 rounded-xl glass-card hover:shadow-xl ${link.hoverGlow} transition-all duration-300`}
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={20} className="text-slate-600 dark:text-slate-300" />
                  <span className="font-medium text-slate-700 dark:text-white">
                    {link.name}
                  </span>
                  <ExternalLink
                    size={14}
                    className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

