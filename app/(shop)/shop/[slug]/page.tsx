import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import BuyButton from "@/components/shop/buy-button";

type Product = {
  slug: string;
  title: string;
  price: number;
  image: string;
  preview: string;
  description: string;
};

// 🔥 Dummy data (replace with DB/API later)
const products: Product[] = [
  {
    slug: "restaurant-template",
    title: "Restaurant Website Template",
    price: 29,
    image: "/restaurant-site.png",
    preview: "https://restaurant-site-red.vercel.app",
    description: "A modern restaurant website template with online ordering and reservation features.",
  },
  {
    slug: "ecommerce-template",
    title: "E-commerce Template",
    price: 59,
    image: "/e-commerce.png",
    preview: "https://e-commerce-site-khaki-two.vercel.app",
    description: "Full-featured e-commerce UI with cart, checkout and responsive design.",
  },
  {
    slug: "smart-healthhub-template",
    title: "Smart HealthHub Template",
    price: 19,
    image: "/smart-health-hub.png",
    preview: "https://smart-health-hub-woad.vercel.app",
    description: "A responsive healthcare web application featuring appointment scheduling, doctor listings, and patient management tools.",
  },
];

// 🔥 SEO (dynamic metadata)
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) return {};

  return {
    title: `${product.title} | Buy Premium Template`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const product = products.find((p) => p.slug === slug);
  const relatedProducts = products.filter((item) => item.slug !== slug);

  if (!product) return notFound();

  return (
    <>
    <section className="max-w-7xl mx-auto mt-10 px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
      
      {/* 🔹 LEFT IMAGE */}
      <div className="relative">
        {/* Glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 blur-2xl opacity-20 rounded-2xl" />

        <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/40 backdrop-blur group">
          <Image
            src={product.image}
            alt={product.title}
            width={600}
            height={400}
            className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
            priority
          />

          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">
            <Link
              href={product.preview}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black shadow-lg shadow-black/10 hover:scale-105 transition"
            >
              <ExternalLink className="w-4 h-4" />
              Live Preview
            </Link>
          </div>
        </div>
      </div>

      {/* 🔹 RIGHT CONTENT */}
      <div>
        <h1 className="text-3xl md:text-5xl font-bold">
          {product.title}
        </h1>

        <p className="mt-4 text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
          {product.description}
        </p>

        {/* Price */}
        <div className="mt-6 text-2xl font-semibold text-blue-500">
          ${product.price}
        </div>

        {/* Features */}
        <ul className="mt-6 space-y-2 text-gray-600 dark:text-gray-400 text-sm">
          <li>✔ Fully responsive design</li>
          <li>✔ Built with Next.js 16</li>
          <li>✔ Clean and modern UI</li>
          <li>✔ Easy to customize</li>
        </ul>

        {/* 🔥 BUY BUTTON */}
        <div className="mt-8">
          <BuyButton product={product} />
        </div>
      </div>
    </section>

    <section className="max-w-7xl mx-auto px-6 pb-20">
      <div className="mb-10 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
          Related Products
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mt-3">
          More templates you may like
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {relatedProducts.map((item) => (
          <div
            key={item.slug}
            className="group overflow-hidden rounded-3xl border border-border bg-white/80 dark:bg-slate-950/70 shadow-lg transition hover:-translate-y-1"
          >
            <div className="relative h-72 overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="p-6">
              <p className="text-sm text-muted-foreground">Template</p>
              <h3 className="mt-3 text-2xl font-semibold">{item.title}</h3>
              <p className="mt-4 text-gray-700">{item.description}</p>

              <div className="mt-6 flex items-center justify-between gap-4">
                <span className="text-xl font-bold text-primary">
                  ${item.price}
                </span>
                <Link
                  href={`/shop/${item.slug}`}
                  className="inline-flex items-center rounded-full border border-blue-500 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-500 hover:text-white"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  </>
);
}