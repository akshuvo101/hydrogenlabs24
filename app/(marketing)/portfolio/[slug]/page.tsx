import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = projects.find((p) => p.slug === slug);
  if (!project) return notFound();

  return (
    <section className="py-24 bg-background text-foreground">

      <div className="max-w-6xl mx-auto px-6">

        {/* HERO */}
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold">
            {project.title}
          </h1>
          <p className="text-muted-foreground mt-4">
            {project.subtitle}
          </p>
        </div>

        {/* IMAGE */}
        <div className="mt-12 rounded-2xl overflow-hidden border">
          <Image
            src={project.image}
            alt={project.title}
            width={1200}
            height={600}
          />
        </div>

        {/* 🔥 FAKE ANALYTICS (CLIENT MAGNET) */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold mb-6 text-center">
            Growth Analytics
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {project.result.map((item, i) => (
              <div
                key={i}
                className="rounded-xl p-6 text-center border bg-muted/30"
              >
                <p className="text-3xl font-bold text-primary">
                  {item.value}
                </p>
                <p className="text-sm text-muted-foreground">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* BEFORE / AFTER */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">

          <div className="p-6 border rounded-xl">
            <h3 className="text-red-400 mb-4">Before</h3>
            {project.before.map((b, i) => (
              <p key={i}>❌ {b}</p>
            ))}
          </div>

          <div className="p-6 border rounded-xl">
            <h3 className="text-green-400 mb-4">After</h3>
            {project.after.map((a, i) => (
              <p key={i} className="flex gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                {a}
              </p>
            ))}
          </div>

        </div>

        {/* 🔥 LEAD CAPTURE */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold">
            Want similar results?
          </h3>

          <p className="text-muted-foreground mt-3">
            Message me directly and let's build your project.
          </p>

          <a
            href="https://wa.me/8801923184970"
            target="_blank"
            className="inline-block mt-6 px-8 py-3 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 text-white font-medium"
          >
            Chat on WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
}