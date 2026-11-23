"use client";

import React from "react";
import Image from "next/image";
import { FaGlobeEurope, FaWhatsapp } from "react-icons/fa";
import {
  FiCheckCircle,
  FiLayout,
  FiShield,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ContactForm from "@/components/ContactForm";
import FaqSection from "@/components/FaqSection";
import FadeIn from "@/components/fade-in";
import { freelanceProject } from "@/app/projects/mockProjects";
import { useTranslations } from "@/lib/i18n";
import { trackWhatsAppClick } from "@/lib/analytics";

export default function OrcamentoPage() {
  const t = useTranslations("quote");
  const th = useTranslations("home");
  const tc = useTranslations("common");
  const tp = useTranslations("projectItems");

  const whatsappUrl = `https://wa.me/5511975310001?text=${encodeURIComponent(
    "Olá Pierre! Acessei sua página de orçamento e gostaria de uma proposta para o meu site.",
  )}`;

  const guarantees = [
    {
      icon: FiZap,
      title: t("g1Title"),
      desc: t("g1Desc"),
      color: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
    },
    {
      icon: FiLayout,
      title: t("g2Title"),
      desc: t("g2Desc"),
      color: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
    },
    {
      icon: FiTrendingUp,
      title: t("g3Title"),
      desc: t("g3Desc"),
      color: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    },
    {
      icon: FiShield,
      title: t("g4Title"),
      desc: t("g4Desc"),
      color: "bg-violet-500/10 text-violet-700 dark:text-violet-400",
    },
  ];

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Focused Commercial Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/5 via-card to-emerald-500/5 px-6 py-12 text-center shadow-sm sm:px-10 sm:py-16">
        <FadeIn className="mx-auto flex max-w-3xl flex-col items-center gap-5" direction="down">
          <Badge variant="primary" className="gap-1.5 py-1">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600"></span>
            </span>
            {t("badge")}
          </Badge>

          <h1 className="text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
            {t("title")}
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg">
            {t("subtitle")}
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <Button
              size="md"
              asChild
              className="min-h-[48px] gap-2 bg-emerald-600 px-6 font-bold text-white shadow-lg shadow-emerald-600/25 hover:bg-emerald-500"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("orcamento_hero")}
              >
                <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                {t("primaryCta")}
              </a>
            </Button>

            <Button size="md" variant="outline" asChild className="min-h-[48px] px-6 font-semibold">
              <a href="#formulario-orcamento">{t("secondaryCta")}</a>
            </Button>
          </div>

          <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground sm:text-sm">
            <li className="flex items-center gap-1.5">
              <FiCheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>{t("trustStrip1")}</span>
            </li>
            <li className="flex items-center gap-1.5">
              <FiCheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>{t("trustStrip2")}</span>
            </li>
            <li className="flex items-center gap-1.5">
              <FiCheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>{t("trustStrip3")}</span>
            </li>
          </ul>
        </FadeIn>
      </section>

      {/* Guarantees & Differentials */}
      <section className="mt-20">
        <FadeIn className="text-center" delay={0.15}>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl">
            {t("guaranteesTitle")}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground md:text-base">
            {t("guaranteesSubtitle")}
          </p>
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {guarantees.map((item, idx) => {
            const Icon = item.icon;
            return (
              <FadeIn
                key={item.title}
                delay={0.2 + idx * 0.05}
                className="flex flex-col rounded-2xl border border-border/70 bg-card/70 p-6 shadow-sm"
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}>
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-bold">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {item.desc}
                </p>
              </FadeIn>
            );
          })}
        </div>
      </section>

      {/* Real Client Projects */}
      <section className="mt-20">
        <FadeIn className="text-center" delay={0.15}>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl">
            {t("projectsTitle")}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground md:text-base">
            {t("projectsSubtitle")}
          </p>
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {freelanceProject.slice(0, 3).map((project, index) => (
            <FadeIn
              key={project.name}
              delay={0.2 + index * 0.08}
              className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:shadow-lg"
            >
              <article className="flex h-full flex-col">
                <div className="relative aspect-video overflow-hidden border-b bg-muted/40">
                  <Image
                    src={project.image}
                    alt={`Captura de tela do site ${tp(`${project.translationKey}.name`)}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3">
                    <Badge variant="primary" className="text-xs font-semibold shadow-sm">
                      {th("clientBadge")}
                    </Badge>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <h3 className="text-base font-bold md:text-lg">
                    {tp(`${project.translationKey}.name`)}
                  </h3>
                  <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {tp(`${project.translationKey}.description`)}
                  </p>
                  {project.deployURL && (
                    <div className="mt-auto border-t pt-3">
                      <a
                        href={project.deployURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-border px-3.5 py-1.5 text-xs font-semibold transition-colors hover:bg-muted"
                      >
                        <FaGlobeEurope aria-hidden="true" />
                        <span>{tc("visitSite")}</span>
                      </a>
                    </div>
                  )}
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <FaqSection />

      {/* Direct Quote Form & WhatsApp Box */}
      <section
        id="formulario-orcamento"
        className="mt-20 scroll-mt-24 grid grid-cols-1 gap-8 lg:grid-cols-12"
      >
        <FadeIn direction="right" className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {t("formSectionTitle")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {t("formSectionSubtitle")}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/5 p-6">
            <h3 className="text-base font-bold text-foreground">
              {t("whatsappBoxTitle")}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {t("whatsappBoxDesc")}
            </p>
            <Button
              size="md"
              asChild
              className="mt-5 min-h-[46px] w-full gap-2 bg-emerald-600 font-bold text-white hover:bg-emerald-500"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("orcamento_bottom")}
              >
                <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                {t("whatsappBoxButton")}
              </a>
            </Button>
          </div>
        </FadeIn>

        <FadeIn direction="left" className="lg:col-span-7">
          <div className="rounded-3xl border border-border/70 bg-card p-6 shadow-md sm:p-8">
            <ContactForm source="Landing Page /orcamento" />
          </div>
        </FadeIn>
      </section>
    </main>
  );
}
