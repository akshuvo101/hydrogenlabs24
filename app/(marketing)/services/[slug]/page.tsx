import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { notFound } from "next/navigation";
import ServiceImage from "@/components/services/service-image";
import { developmentProcess, getServiceBySlug, services } from "@/lib/services";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {};
  }

  return {
    title: service.title,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} | Hydrogen Labs`,
      description: service.shortDescription,
      siteName: "Hydrogen Labs",
      type: "website",
      images: ["/og-image.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | Hydrogen Labs`,
      description: service.shortDescription,
      images: ["/og-image.jpg"],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const quoteHref = `/contact?service=${service.slug}#contact-form`;

  return (
    <div className="bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-32">
        <nav aria-label="Breadcrumb" className="mb-10">
          <ol className="flex items-center gap-2 text-sm text-muted-foreground">
            <li>
              <Link
                href="/services"
                className="rounded-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Services
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-4 w-4" />
            </li>
            <li aria-current="page" className="font-medium text-foreground">
              {service.title}
            </li>
          </ol>
        </nav>

        <section className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              What We Build
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              {service.description}
            </p>
            <Link
              href={quoteHref}
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 px-6 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ServiceImage
            service={service}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="aspect-[16/10] w-full overflow-hidden rounded-3xl border border-border bg-muted shadow-2xl"
          />
        </section>

        <section className="mt-24 grid gap-12 rounded-3xl border border-border bg-muted/20 p-8 md:grid-cols-2 md:p-12">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">What&apos;s Included</h2>
            <ul className="mt-8 space-y-4">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="leading-6 text-muted-foreground">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Ideal For</h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              This service may be a good fit for:
            </p>
            <ul className="mt-5 space-y-3">
              {service.idealCustomers.map((customerType) => (
                <li
                  key={customerType}
                  className="flex items-start gap-3 text-muted-foreground"
                >
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  {customerType}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-24" aria-labelledby="process-heading">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              From Idea to Launch
            </p>
            <h2
              id="process-heading"
              className="mt-3 text-3xl font-bold sm:text-4xl"
            >
              A clear development process
            </h2>
          </div>

          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {developmentProcess.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-border bg-background p-6 shadow-sm"
              >
                <span className="text-sm font-semibold text-primary">
                  STEP {index + 1}
                </span>
                <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 leading-6 text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-24 rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 px-8 py-12 text-center text-white md:px-12">
          <Image
            src="/hydrogen-labs-mark.svg"
            alt=""
            width={48}
            height={48}
            className="mx-auto mb-5 rounded-xl"
          />
          <h2 className="text-3xl font-bold sm:text-4xl">
            Ready to discuss your project?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/85">
            Tell us what you have in mind. We&apos;ll follow up to learn more
            about your goals and requirements.
          </p>
          <Link
            href={quoteHref}
            className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-slate-950 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-purple-700"
          >
            Get a Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
