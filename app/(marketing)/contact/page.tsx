
import type { Metadata } from "next";
import Contact from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch for your next project. Hire a professional Next.js developer for websites, apps and e-commerce solutions.",
};

type ContactPageProps = {
  searchParams: Promise<{ service?: string | string[] }>;
};

export default async function ContactPage({
  searchParams,
}: ContactPageProps) {
  const params = await searchParams;

  const service =
    typeof params.service === "string"
      ? params.service
      : undefined;

  return (
    <div className="pt-20">
      <Contact
        key={service ?? "contact"}
        selectedService={service}
        headingLevel="h1"
      />
    </div>
  );
}