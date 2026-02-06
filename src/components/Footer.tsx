"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { Heart } from "lucide-react";

export function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="relative py-8 px-4 border-t border-slate-200 dark:border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-500">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {t("copyright")}
        </motion.p>

        <motion.p
          className="flex items-center gap-1.5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {t("builtWith")}
          <Heart size={14} className="text-red-400 fill-red-400" />
        </motion.p>
      </div>
    </footer>
  );
}

