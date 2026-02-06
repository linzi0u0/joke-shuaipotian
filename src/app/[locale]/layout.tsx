import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { ThemeProvider } from "next-themes";
import { routing } from "@/i18n/routing";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Shuaipotian | Full-Stack Developer & AI Builder",
  description:
    "Personal portfolio of Shuaipotian - Full-Stack Developer specializing in Next.js, React, and AI-powered SaaS products.",
  keywords: [
    "developer",
    "portfolio",
    "full-stack",
    "Next.js",
    "React",
    "AI",
    "SaaS",
  ],
  authors: [{ name: "Shuaipotian" }],
  openGraph: {
    title: "Shuaipotian | Full-Stack Developer & AI Builder",
    description:
      "Personal portfolio showcasing AI-powered SaaS products and development expertise.",
    type: "website",
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <NextIntlClientProvider messages={messages}>
            {children}
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

