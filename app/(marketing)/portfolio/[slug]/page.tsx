import type { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Activity,
  Brain,
  CheckCircle2,
  ChartColumn,
  ClipboardCheck,
  Compass,
  CreditCard,
  ExternalLink,
  Code2,
  LayoutDashboard,
  Map,
  Monitor,
  Orbit,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  User,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import ProjectReveal from "@/components/portfolio/project-reveal";
import {
  featuredProjects,
  getProjectBySlug,
  projects,
} from "@/lib/projects";
import type { ProjectFeatureIcon } from "@/types/project";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

const featureIcons: Record<ProjectFeatureIcon, LucideIcon> = {
  "shopping-bag": ShoppingCart,
  responsive: Monitor,
  checkout: CreditCard,
  dashboard: LayoutDashboard,
  navigation: Compass,
  handcrafted: Sparkles,
  orbit: Orbit,
  controls: SlidersHorizontal,
  activity: Activity,
  brain: Brain,
  chart: ChartColumn,
  map: Map,
  user: User,
  "clipboard-check": ClipboardCheck,
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(
  { params }: CaseStudyPageProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Case Study Not Found" };
  }

  const title = `${project.title} Case Study`;
  const parentMetadata = await parent;
  const openGraphImages = project.image
    ? [project.image, ...(parentMetadata.openGraph?.images ?? [])]
    : parentMetadata.openGraph?.images;
  const twitterImages = project.image
    ? [project.image, ...(parentMetadata.twitter?.images ?? [])]
    : parentMetadata.twitter?.images;

  return {
    title,
    description: project.description,
    alternates: {
      canonical: `/portfolio/${project.slug}`,
    },
    openGraph: {
      ...parentMetadata.openGraph,
      title,
      description: project.description,
      type: "article",
      images: openGraphImages,
    },
    twitter: {
      ...parentMetadata.twitter,
      title,
      description: project.description,
      card: project.image ? "summary_large_image" : "summary",
      images: twitterImages,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const projectIndex = projects.findIndex(
    (listedProject) => listedProject.slug === project.slug,
  );
  const previousProject =
    projectIndex > 0 ? projects[projectIndex - 1] : undefined;
  const nextProject =
    projectIndex >= 0 && projectIndex < projects.length - 1
      ? projects[projectIndex + 1]
      : undefined;
  const relatedProjects = featuredProjects
    .filter(
      (featuredProject) =>
        featuredProject.slug !== project.slug &&
        featuredProject.slug !== previousProject?.slug &&
        featuredProject.slug !== nextProject?.slug,
    )
    .slice(0, 2);
  const quoteHref = project.quoteServiceSlug
    ? `/contact?service=${project.quoteServiceSlug}#contact-form`
    : "/contact#contact-form";

  return (
    <div className="bg-background text-foreground">
      <section className="relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-500/[0.05] via-transparent to-fuchsia-500/[0.04]"
        />
        <div className="relative mx-auto max-w-7xl px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <Link href="/portfolio" className="transition hover:text-foreground">
              Selected work
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span aria-current="page" className="text-foreground">
              {project.title}
            </span>
          </nav>

          <div
            className={`mt-10 grid items-center gap-10 lg:gap-14 ${
              project.image
                ? "lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]"
                : "max-w-3xl"
            }`}
          >
            <ProjectReveal>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  {project.category}
                </span>
                {project.status && (
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${
                      project.status === "In Progress"
                        ? "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                        : "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    }`}
                  >
                    {project.status}
                  </span>
                )}
              </div>

              <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>
              <p className="mt-4 text-xl font-medium text-primary">
                {project.subtitle}
              </p>
              <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">
                {project.description}
              </p>

              {project.tech && project.tech.length > 0 && (
                <ul
                  aria-label="Technology stack"
                  className="mt-6 flex flex-wrap gap-2"
                >
                  {project.tech.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-full border border-border bg-muted/40 px-3 py-1 text-xs text-muted-foreground"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-7 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
                  >
                    Live demo
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/70 px-5 py-3 text-sm font-medium transition hover:bg-muted"
                  >
                    GitHub
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </ProjectReveal>

            {project.image && (
              <ProjectReveal delay={0.1} className="w-full">
                <figure className="overflow-hidden rounded-2xl border border-border bg-muted/40 shadow-xl shadow-blue-950/10">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={project.image}
                      alt={project.imageAlt ?? `${project.title} project screenshot`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="border-t border-border/70 px-4 py-3 text-xs text-muted-foreground">
                    Project screenshot
                  </figcaption>
                </figure>
              </ProjectReveal>
            )}
          </div>
        </div>
      </section>

      {project.overview && (
        <ProjectReveal className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
          <section aria-labelledby="project-overview">
            <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  Project overview
                </p>
                <h2
                  id="project-overview"
                  className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
                >
                  Context &amp; purpose
                </h2>
              </div>
              <div>
                <p className="text-lg leading-8 text-muted-foreground">
                  {project.overview}
                </p>
                {(project.purpose || project.audience) && (
                  <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    {project.purpose && (
                      <div className="rounded-2xl border border-border bg-muted/30 p-5">
                        <h3 className="text-sm font-semibold">Purpose</h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {project.purpose}
                        </p>
                      </div>
                    )}
                    {project.audience && (
                      <div className="rounded-2xl border border-border bg-muted/30 p-5">
                        <h3 className="text-sm font-semibold">
                          Intended users
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {project.audience}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>
        </ProjectReveal>
      )}

      {(project.challenge || project.solution) && (
        <ProjectReveal className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
          <section aria-labelledby="project-challenge-solution">
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Project approach
              </p>
              <h2
                id="project-challenge-solution"
                className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
              >
                The challenge &amp; our solution
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {project.challenge && (
                <article className="rounded-2xl border border-border bg-muted/25 p-6 sm:p-8">
                  <h3 className="text-lg font-semibold">The Challenge</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">
                    {project.challenge}
                  </p>
                </article>
              )}
              {project.solution && (
                <article className="rounded-2xl border border-primary/20 bg-gradient-to-br from-blue-500/[0.06] via-violet-500/[0.04] to-pink-500/[0.06] p-6 sm:p-8">
                  <h3 className="text-lg font-semibold">Our Solution</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">
                    {project.solution}
                  </p>
                </article>
              )}
            </div>
          </section>
        </ProjectReveal>
      )}

      {project.features && project.features.length > 0 && (
        <ProjectReveal className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
          <section aria-labelledby="project-features">
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                What it includes
              </p>
              <h2
                id="project-features"
                className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
              >
                Key features
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {project.features.map((feature) => {
                const Icon = featureIcons[feature.icon];

                return (
                  <article
                    key={feature.title}
                    className="rounded-2xl border border-border bg-background p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/10 via-violet-500/10 to-pink-500/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-semibold">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>
        </ProjectReveal>
      )}

      {project.screenshots && project.screenshots.length > 0 && (
        <ProjectReveal className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
          <section aria-labelledby="project-showcase">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Screenshots
              </p>
              <h2
                id="project-showcase"
                className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
              >
                Visual showcase
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {project.screenshots.map((screenshot) => (
                <figure
                  key={screenshot.src}
                  className="overflow-hidden rounded-2xl border border-border bg-muted/30"
                >
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </figure>
              ))}
            </div>
          </section>
        </ProjectReveal>
      )}

      {project.tech && project.tech.length > 0 && (
        <ProjectReveal className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
          <section
            aria-labelledby="project-technology"
            className="rounded-3xl border border-border bg-muted/25 p-6 sm:p-9"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Built with
            </p>
            <h2
              id="project-technology"
              className="mt-3 text-3xl font-semibold tracking-tight"
            >
              Technology stack
            </h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {project.tech.map((technology) => (
                <li
                  key={technology}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium"
                >
                  <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
                  {technology}
                </li>
              ))}
            </ul>
          </section>
        </ProjectReveal>
      )}

      {project.process && project.process.length > 0 && (
        <ProjectReveal className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
          <section aria-labelledby="project-process">
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                How the work moved forward
              </p>
              <h2
                id="project-process"
                className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
              >
                Development process
              </h2>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {project.process.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-border bg-muted/25 p-5"
                >
                  <p className="text-xs font-semibold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </ProjectReveal>
      )}

      {project.outcome && (
        <ProjectReveal className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
          <section
            aria-labelledby="project-outcome"
            className="rounded-3xl border border-primary/20 bg-gradient-to-r from-blue-500/[0.06] via-violet-500/[0.05] to-pink-500/[0.06] p-6 sm:p-9"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Delivered capabilities
            </p>
            <h2
              id="project-outcome"
              className="mt-3 text-3xl font-semibold tracking-tight"
            >
              Project outcome
            </h2>
            <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
              {project.outcome}
            </p>
          </section>
        </ProjectReveal>
      )}

      <section className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        {previousProject || nextProject ? (
          <nav
            aria-label="Project navigation"
            className="grid gap-4 border-y border-border py-6 sm:grid-cols-2"
          >
            {previousProject ? (
              <Link
                href={`/portfolio/${previousProject.slug}`}
                className="group rounded-xl p-4 transition hover:bg-muted/50"
              >
                <span className="flex items-center gap-2 text-xs text-muted-foreground">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Previous project
                </span>
                <span className="mt-2 block font-semibold group-hover:text-primary">
                  {previousProject.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {nextProject ? (
              <Link
                href={`/portfolio/${nextProject.slug}`}
                className="group rounded-xl p-4 text-left transition hover:bg-muted/50 sm:text-right"
              >
                <span className="flex items-center justify-start gap-2 text-xs text-muted-foreground sm:justify-end">
                  Next project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="mt-2 block font-semibold group-hover:text-primary">
                  {nextProject.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
          </nav>
        ) : null}

        {relatedProjects.length > 0 && (
          <div className="mt-14">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  Explore more
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                  Related projects
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="hidden items-center gap-2 text-sm font-medium text-primary sm:inline-flex"
              >
                All projects
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {relatedProjects.map((relatedProject) => (
                <Link
                  key={relatedProject.slug}
                  href={`/portfolio/${relatedProject.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-background p-5 transition hover:border-primary/30 hover:bg-muted/30"
                >
                  <span>
                    <span className="block text-xs text-muted-foreground">
                      {relatedProject.category}
                    </span>
                    <span className="mt-1 block font-semibold group-hover:text-primary">
                      {relatedProject.title}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-muted-foreground transition group-hover:text-primary"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-14 rounded-3xl border border-border bg-muted/25 px-6 py-10 text-center sm:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Let&apos;s talk
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Planning something similar?
          </h2>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-muted-foreground">
            Share your goals and we can discuss the right scope for your
            project.
          </p>
          <Link
            href={quoteHref}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 px-6 py-3 font-medium text-white transition hover:opacity-90"
          >
            Discuss a similar project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
