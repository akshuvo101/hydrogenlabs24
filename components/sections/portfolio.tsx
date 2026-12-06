"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code2, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { featuredProjects, projects } from "@/lib/projects";
import type { Project } from "@/types/project";

type PortfolioProps = {
  preview?: boolean;
};

function ProjectCover({ project }: { project: Project }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-muted">
      {project.image ? (
        <Image
          src={project.image}
          alt={project.imageAlt ?? `${project.title} project screenshot`}
          fill
          sizes="(min-width: 1280px) 290px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="relative flex h-full flex-col justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-violet-950 p-5 text-white sm:p-6">
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-12 h-48 w-48 rounded-full bg-gradient-to-br from-blue-500/30 to-fuchsia-500/20 blur-3xl"
          />
          <p className="relative text-xs font-medium uppercase tracking-[0.2em] text-blue-200">
            {project.category}
          </p>
          <div className="relative mt-3 max-w-md border-l-2 border-blue-400 pl-4">
            <p className="text-xl font-semibold tracking-tight sm:text-2xl">
              {project.title}
            </p>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
              {project.subtitle}
            </p>
          </div>
        </div>
      )}

      {project.status && (
        <span
          className={`absolute right-3 top-3 rounded-full border px-2.5 py-1 text-xs font-medium backdrop-blur-md ${
            project.status === "In Progress"
              ? "border-amber-300/50 bg-amber-950/75 text-amber-100"
              : "border-emerald-300/40 bg-slate-950/75 text-emerald-100"
          }`}
        >
          {project.status}
        </span>
      )}
    </div>
  );
}

export default function Portfolio({ preview = false }: PortfolioProps) {
  const displayedProjects = preview
    ? featuredProjects.slice(0, 4)
    : projects;

  return (
    <section className="relative overflow-hidden bg-background py-16 text-foreground sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-blue-500/[0.04] via-violet-500/[0.03] to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.16em] text-primary">
            Selected Work
          </p>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Projects, thoughtfully{" "}
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              built.
            </span>
          </h2>
          <p className="mt-5 leading-7 text-muted-foreground">
            Explore project work across commerce, student wellbeing, and travel.
            Each case study shares verified scope and implementation details
            where available.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-6">
          {displayedProjects.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              viewport={{ once: true, amount: 0.15 }}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-shadow duration-300 hover:shadow-xl"
            >
              <Link
                href={`/portfolio/${project.slug}`}
                aria-label={`Read the ${project.title} case study`}
                className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
              >
                <ProjectCover project={project} />
              </Link>

              <div className="flex flex-1 flex-col gap-3 p-4">
                <div className="flex-1">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary">
                    {project.category}
                  </p>
                  <h3 className="mt-1.5 text-xl font-semibold tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-sm leading-5 text-muted-foreground">
                    {project.description}
                  </p>
                </div>

                {project.tech && project.tech.length > 0 && (
                  <ul className="flex flex-wrap gap-1.5" aria-label="Technology stack">
                    {project.tech.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-full border border-border bg-muted/50 px-2.5 py-1 text-xs text-muted-foreground"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border/70 pt-3 text-xs">
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-1.5 font-medium text-primary transition hover:gap-2"
                  >
                    Read case study
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} live demo in a new tab`}
                      className="inline-flex items-center gap-1.5 text-muted-foreground transition hover:text-foreground"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Live demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} source repository in a new tab`}
                      className="inline-flex items-center gap-1.5 text-muted-foreground transition hover:text-foreground"
                    >
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {preview && (
          <div className="mt-10 text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-muted/40 px-6 py-3 font-semibold transition-colors hover:bg-muted"
            >
              Explore all portfolio projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}

        <div className="mt-14 rounded-3xl border border-border bg-gradient-to-r from-blue-500/[0.06] via-violet-500/[0.04] to-pink-500/[0.06] px-6 py-8 text-center sm:px-10">
          <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Have a project in mind?
          </h3>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-muted-foreground">
            Tell us what you are planning, and we can discuss a suitable digital
            solution together.
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 px-6 py-3 font-medium text-white transition hover:opacity-90"
          >
            Discuss your project
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
