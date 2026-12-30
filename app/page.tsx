"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Swal from "sweetalert2";
import { TfiLocationPin } from "react-icons/tfi";
import { FaGithub, FaGlobeEurope, FaLinkedin } from "react-icons/fa";
import {
  FiArrowRight,
  FiBriefcase,
  FiCheckCircle,
  FiCode,
  FiDatabase,
  FiDownload,
  FiGithub,
  FiLayers,
  FiMail,
  FiShield,
  FiUsers,
} from "react-icons/fi";
import { SiMicrosoftoutlook } from "react-icons/si";

import Profilephoto from "../public/profile_photo.jpeg";
import { Badge } from "../components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { freelanceProject } from "./projects/mockProjects";
import FadeIn from "@/components/fade-in";
import JsonLd from "@/components/JsonLd";
import { useTranslations } from "@/lib/i18n";
import { buildSchemaGraph, getWebPageSchema } from "@/lib/seo/json-ld";
import { siteConfig } from "@/lib/seo/site";

const homePageSchema = buildSchemaGraph([
  getWebPageSchema({
    path: "/",
    title: siteConfig.title,
    description: siteConfig.description,
  }),
]);

const COMPANIES = [
  "SMUL · Prefeitura de SP",
  "Billink AI",
  "Baloon",
  "Zanthus",
  "PicPay",
  "LionX",
];

const CORE_STACK = {
  frontend: [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Design Systems",
    "Storybook",
    "shadcn/ui",
  ],
  backend: [
    "Node.js",
    "PostgreSQL",
    "Prisma ORM",
    "Supabase",
    "REST APIs",
    "Payload CMS",
  ],
  quality: [
    "Cypress",
    "Core Web Vitals",
    "Git & GitHub",
    "CI/CD",
    "SEO Técnico",
    "Agile / Scrum",
  ],
};

export default function Home() {
  const featured = freelanceProject.slice(0, 3);
  const t = useTranslations("home");
  const tc = useTranslations("common");
  const th = useTranslations("header");
  const tp = useTranslations("projectItems");

  const handleDownloadCV = () => {
    Swal.fire({
      title: th("downloadTitle"),
      showCloseButton: true,
      customClass: {
        popup:
          "dark:bg-background dark:text-foreground border dark:border-border",
        title: "dark:text-foreground",
        closeButton: "dark:text-foreground hover:dark:text-primary",
      },
      html: `
        <div class="flex flex-col justify-center items-center space-y-4 p-4">
          <a
            href="/Pierresouza_PTBR.pdf"
            download="Pierresouza_PTBR.pdf"
            class="flex items-center justify-center w-[250px] h-[50px] bg-primary text-primary-foreground font-bold text-center rounded-md hover:bg-primary/90 transition-colors duration-300"
          >
            ${th("cvPortuguese")}
          </a>
          <a
            href="/Pierresouza_EN.pdf"
            download="Pierresouza_EN.pdf"
            class="flex items-center justify-center w-[250px] h-[50px] bg-secondary text-secondary-foreground font-bold text-center rounded-md hover:bg-secondary/80 transition-colors duration-300"
          >
            ${th("cvEnglish")}
          </a>
        </div>
      `,
      showConfirmButton: false,
      allowOutsideClick: true,
    });
  };

  const featuredExperiences = [
    {
      company: t("exp1Company"),
      role: t("exp1Role"),
      period: t("exp1Period"),
      summary: t("exp1Summary"),
      current: true,
    },
    {
      company: t("exp2Company"),
      role: t("exp2Role"),
      period: t("exp2Period"),
      summary: t("exp2Summary"),
      current: true,
    },
    {
      company: t("exp3Company"),
      role: t("exp3Role"),
      period: t("exp3Period"),
      summary: t("exp3Summary"),
      current: true,
    },
    {
      company: t("exp4Company"),
      role: t("exp4Role"),
      period: t("exp4Period"),
      summary: t("exp4Summary"),
      current: false,
    },
  ];

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={homePageSchema} />

      {/* Hero Section */}
      <section className="grid items-center gap-10 md:grid-cols-12">
        <FadeIn className="flex flex-col gap-5 md:col-span-7" direction="right">
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="primary" className="gap-1.5 py-1">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
                </span>
                {t("availableBadge")}
              </Badge>
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
                <TfiLocationPin className="text-primary" aria-hidden="true" />{" "}
                {tc("location")}
              </span>
            </div>

            <p className="mt-1 text-sm font-semibold text-primary sm:text-base">
              {t("greeting")} {t("name")}
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {t("role")}
            </h1>

            <p className="text-xs font-medium tracking-wide text-muted-foreground sm:text-sm">
              {t("stackSubtitle")}
            </p>
          </div>

          <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t("bio")}
          </p>

          {/* Recruiter Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              size="md"
              onClick={handleDownloadCV}
              className="min-h-[44px] gap-2 font-semibold shadow-md"
            >
              <FiDownload className="h-4 w-4" aria-hidden="true" />
              {t("downloadCvCta")}
            </Button>

            <Button variant="outline" size="md" asChild className="min-h-[44px]">
              <Link href="/projects" className="gap-2">
                {tc("viewProjects")}
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>

            <div className="ml-1 flex items-center gap-2">
              <a
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-border text-muted-foreground transition-all duration-300 hover:scale-105 hover:border-primary/50 hover:text-foreground"
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.linkedin.com/in/pierre-souza/"
                aria-label="Perfil do LinkedIn de Pierre Souza"
              >
                <FaLinkedin size={18} aria-hidden="true" />
              </a>
              <a
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-border text-muted-foreground transition-all duration-300 hover:scale-105 hover:border-primary/50 hover:text-foreground"
                target="_blank"
                rel="noopener noreferrer"
                href="https://github.com/pierresouza"
                aria-label="Perfil do GitHub de Pierre Souza"
              >
                <FiGithub size={18} aria-hidden="true" />
              </a>
              <a
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-border text-muted-foreground transition-all duration-300 hover:scale-105 hover:border-primary/50 hover:text-foreground"
                href="mailto:pierre.s3@hotmail.com"
                aria-label="Enviar e-mail para pierre.s3@hotmail.com"
              >
                <SiMicrosoftoutlook size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </FadeIn>

        {/* Profile Image */}
        <FadeIn
          className="flex items-center justify-center md:col-span-5"
          direction="left"
        >
          <div className="relative">
            <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-primary/30 via-transparent to-emerald-500/30 opacity-75 blur-xl"></div>
            <div className="relative h-56 w-56 overflow-hidden rounded-full border-4 border-background shadow-2xl sm:h-64 sm:w-64 md:h-72 md:w-72 lg:h-80 lg:w-80">
              <Image
                src={Profilephoto}
                alt="Foto de perfil de Pierre Souza, Desenvolvedor Full Stack e Front-end"
                fill
                priority
                sizes="(max-width: 640px) 224px, (max-width: 768px) 256px, (max-width: 1024px) 288px, 320px"
                className="object-cover"
              />
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Companies Trust Strip */}
      <FadeIn
        className="mt-12 rounded-2xl border border-border/60 bg-muted/20 px-6 py-5"
        delay={0.15}
      >
        <p className="text-center text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          {t("trustedByLabel")}
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {COMPANIES.map((company) => (
            <span
              key={company}
              className="text-sm font-bold tracking-tight text-foreground/80 sm:text-base"
            >
              {company}
            </span>
          ))}
        </div>
      </FadeIn>

      {/* Engineering Highlights */}
      <FadeIn
        className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3"
        delay={0.2}
      >
        <Card className="border-border/60 bg-card/60 backdrop-blur transition-all duration-300 hover:border-primary/50 hover:shadow-md">
          <CardContent className="p-6">
            <p className="text-2xl font-black text-primary md:text-3xl">
              {t("metricsYears")}
            </p>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              {t("metricsYearsLabel")}
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-card/60 backdrop-blur transition-all duration-300 hover:border-primary/50 hover:shadow-md">
          <CardContent className="p-6">
            <p className="text-2xl font-black text-emerald-700 dark:text-emerald-400 md:text-3xl">
              {t("metricsStack")}
            </p>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              {t("metricsStackLabel")}
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-card/60 backdrop-blur transition-all duration-300 hover:border-primary/50 hover:shadow-md">
          <CardContent className="p-6">
            <p className="text-2xl font-black text-foreground md:text-3xl">
              {t("metricsQuality")}
            </p>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              {t("metricsQualityLabel")}
            </p>
          </CardContent>
        </Card>
      </FadeIn>

      {/* Technical Pillars */}
      <section className="mt-20">
        <FadeIn className="text-center" delay={0.2}>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl">
            {t("pillarsTitle")}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground md:text-base">
            {t("pillarsDescription")}
          </p>
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <FadeIn
            delay={0.25}
            className="group flex flex-col justify-between rounded-2xl border border-border/70 bg-card/70 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-700 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:text-blue-400">
                <FiLayers className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-bold sm:text-lg">
                {t("pillar1Title")}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {t("pillar1Desc")}
              </p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-primary">
              <FiCheckCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t("pillar1Badge")}</span>
            </div>
          </FadeIn>

          <FadeIn
            delay={0.3}
            className="group flex flex-col justify-between rounded-2xl border border-border/70 bg-card/70 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-700 transition-colors group-hover:bg-emerald-600 group-hover:text-white dark:text-emerald-400">
                <FiDatabase className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-bold sm:text-lg">
                {t("pillar2Title")}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {t("pillar2Desc")}
              </p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-primary">
              <FiCheckCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t("pillar2Badge")}</span>
            </div>
          </FadeIn>

          <FadeIn
            delay={0.35}
            className="group flex flex-col justify-between rounded-2xl border border-border/70 bg-card/70 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-700 transition-colors group-hover:bg-amber-600 group-hover:text-white dark:text-amber-400">
                <FiShield className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-bold sm:text-lg">
                {t("pillar3Title")}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {t("pillar3Desc")}
              </p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-primary">
              <FiCheckCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t("pillar3Badge")}</span>
            </div>
          </FadeIn>

          <FadeIn
            delay={0.4}
            className="group flex flex-col justify-between rounded-2xl border border-border/70 bg-card/70 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-700 transition-colors group-hover:bg-violet-600 group-hover:text-white dark:text-violet-400">
                <FiUsers className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-bold sm:text-lg">
                {t("pillar4Title")}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {t("pillar4Desc")}
              </p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-primary">
              <FiCheckCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t("pillar4Badge")}</span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Featured Experience + Core Stack */}
      <section className="mt-20 rounded-3xl border border-border/60 bg-muted/20 p-6 sm:p-10">
        <FadeIn delay={0.2}>
          <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl">
                {t("experienceSectionTitle")}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground md:text-base">
                {t("experienceSectionDescription")}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              asChild
              className="min-h-[40px] self-start sm:self-auto"
            >
              <Link href="/experience" className="gap-1.5">
                {t("viewFullExperience")}
                <FiArrowRight size={14} aria-hidden="true" />
              </Link>
            </Button>
          </header>
        </FadeIn>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {featuredExperiences.map((exp) => (
            <article
              key={`${exp.company}-${exp.role}`}
              className="flex flex-col justify-between rounded-2xl border border-border/60 bg-background/90 p-5 shadow-sm transition-all duration-200 hover:border-primary/40"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <FiBriefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    {exp.company}
                  </span>
                  <Badge
                    variant={exp.current ? "primary" : "secondary"}
                    className="text-xs"
                  >
                    {exp.period}
                  </Badge>
                </div>
                <h3 className="mt-2 text-base font-bold sm:text-lg">
                  {exp.role}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {exp.summary}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Core Stack Grid */}
        <div className="mt-10 border-t border-border/60 pt-8">
          <div className="mb-5">
            <h3 className="flex items-center gap-2 text-lg font-bold sm:text-xl">
              <FiCode className="h-5 w-5 text-primary" aria-hidden="true" />
              {t("coreStackTitle")}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              {t("coreStackDescription")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-border/50 bg-background/80 p-4">
              <p className="text-xs font-bold tracking-wider text-primary uppercase">
                {t("stackFrontend")}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {CORE_STACK.frontend.map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border/50 bg-background/80 p-4">
              <p className="text-xs font-bold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
                {t("stackBackend")}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {CORE_STACK.backend.map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border/50 bg-background/80 p-4">
              <p className="text-xs font-bold tracking-wider text-foreground/80 uppercase">
                {t("stackQuality")}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {CORE_STACK.quality.map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mt-20">
        <FadeIn className="mb-8" delay={0.2}>
          <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl">
                {t("featuredProjectsTitle")}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground md:text-base">
                {t("featuredProjectsDescription")}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              asChild
              className="min-h-[40px] self-start sm:self-auto"
            >
              <Link href="/projects" className="gap-1.5">
                {tc("viewAllProjects")}
                <FiArrowRight size={14} aria-hidden="true" />
              </Link>
            </Button>
          </header>
        </FadeIn>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => (
            <FadeIn
              key={project.name}
              delay={0.25 + index * 0.1}
              className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:shadow-xl"
            >
              <article className="flex h-full flex-col">
                <div className="relative aspect-video overflow-hidden border-b bg-muted/40">
                  <Image
                    src={project.image}
                    alt={`Captura da tela do projeto ${tp(`${project.translationKey}.name`)}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge
                      variant="primary"
                      className="text-xs font-semibold shadow-sm"
                    >
                      {t("clientBadge")}
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-1 flex-col gap-3 p-5">
                  <h3 className="text-base font-bold md:text-lg">
                    {tp(`${project.translationKey}.name`)}
                  </h3>
                  {project.description && (
                    <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {tp(`${project.translationKey}.description`)}
                    </p>
                  )}

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                    {project.Techs.slice(0, 3).map((tech) => (
                      <Badge
                        key={`${project.name}-${tech}`}
                        variant="secondary"
                        className="text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-3 border-t pt-3">
                    {project.deployURL && (
                      <a
                        href={project.deployURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visitar site do projeto ${tp(`${project.translationKey}.name`)}`}
                        className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 hover:bg-muted"
                      >
                        <FaGlobeEurope aria-hidden="true" />
                        <span>{tc("visitSite")}</span>
                      </a>
                    )}
                    {project.repoURL && (
                      <a
                        href={project.repoURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Acessar código do repositório ${tp(`${project.translationKey}.name`)}`}
                        className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 hover:bg-muted"
                      >
                        <FaGithub aria-hidden="true" />
                        <span>{tc("repository")}</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Recruiter CTA Banner */}
      <section className="mt-20">
        <FadeIn
          delay={0.2}
          className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-emerald-500/10 p-8 text-center shadow-xl sm:p-12"
        >
          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl md:text-4xl">
              {t("ctaBannerTitle")}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {t("ctaBannerDescription")}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                size="md"
                asChild
                className="min-h-[46px] gap-2 px-6 font-bold shadow-lg"
              >
                <a
                  href="https://www.linkedin.com/in/pierre-souza/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaLinkedin className="h-4 w-4" aria-hidden="true" />
                  {t("ctaLinkedinButton")}
                </a>
              </Button>

              <Button
                size="md"
                variant="outline"
                asChild
                className="min-h-[46px] gap-2 px-6 font-semibold"
              >
                <a href="mailto:pierre.s3@hotmail.com">
                  <FiMail className="h-4 w-4" aria-hidden="true" />
                  {t("ctaEmailButton")}
                </a>
              </Button>

              <Button
                size="md"
                variant="outline"
                onClick={handleDownloadCV}
                className="min-h-[46px] gap-2 px-6 font-semibold"
              >
                <FiDownload className="h-4 w-4" aria-hidden="true" />
                {t("ctaCvButton")}
              </Button>
            </div>
          </div>
        </FadeIn>
      </section>
    </main>
  );
}
