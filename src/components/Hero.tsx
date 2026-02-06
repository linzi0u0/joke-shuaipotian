"use client";

import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { GlowOrb } from "./GlowOrb";
import { AnimatedText } from "./AnimatedText";
import { ArrowDown, Github } from "lucide-react";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Glow orbs */}
      <GlowOrb
        color="bg-purple-500"
        size="w-96 h-96"
        className="-top-20 -left-20"
        delay={0}
      />
      <GlowOrb
        color="bg-blue-500"
        size="w-80 h-80"
        className="top-1/3 -right-20"
        delay={3}
      />
      <GlowOrb
        color="bg-cyan-500"
        size="w-64 h-64"
        className="bottom-20 left-1/4"
        delay={6}
      />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Greeting */}
        <motion.p
          className="text-lg md:text-xl text-slate-500 dark:text-slate-400 mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {t("greeting")}
        </motion.p>

        {/* Name */}
        <motion.h1
          className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
        >
          <span className="shimmer-text">{t("name")}</span>
        </motion.h1>

        {/* Title */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-slate-700 dark:text-slate-200">
            <AnimatedText text={t("title")} delay={0.9} />
          </h2>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        >
          {t("subtitle")}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
        >
          <motion.a
            href="#projects"
            className="group relative px-8 py-4 rounded-xl font-semibold text-white overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 transition-all duration-300" />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 flex items-center gap-2">
              {t("cta")}
              <ArrowDown size={18} className="group-hover:translate-y-1 transition-transform" />
            </span>
          </motion.a>

          <motion.a
            href="https://github.com/shuaipotian-joke"
            target="_blank"
            rel="noopener noreferrer"
            className="group px-8 py-4 rounded-xl font-semibold border border-slate-300 dark:border-white/20 text-slate-700 dark:text-white hover:border-purple-500 dark:hover:border-purple-400 hover:text-purple-500 dark:hover:text-purple-400 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="flex items-center gap-2">
              <Github size={18} />
              {t("github")}
            </span>
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="text-slate-400 dark:text-slate-500" size={24} />
      </motion.div>
    </section>
  );
}

