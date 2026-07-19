"use client";

type Product = {
  title: string;
  price: number;
};

export default function BuyButton({ product }: { product: Product }) {
  const whatsappNumber = "01923184970";

  const message = encodeURIComponent(
    `Hi, I want to order: ${product.title}`
  );

  return (
    <div className="flex flex-col gap-2">

      {/* WhatsApp */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=${message}`}
        target="_blank"
        className="w-full text-center px-5 py-3 rounded-lg font-medium text-white 
        bg-gradient-to-r from-green-500 to-emerald-500 
        hover:opacity-90 transition shadow-md"
      >
        💬 Order via WhatsApp
      </a>

      {/* Coming Soon */}
      <div className="text-center text-xs px-3 py-2 rounded-full 
      bg-yellow-400/90 text-black font-medium shadow">
        🔔 Instant Checkout Coming Soon
      </div>
    </div>
  );
}