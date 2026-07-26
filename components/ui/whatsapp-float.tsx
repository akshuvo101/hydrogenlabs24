"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  const number = "8801923184970";

  const openWhatsApp = () => {
    const message = "Hi, I want to start a project.";
    window.open(
      `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <button
      type="button"
      onClick={openWhatsApp}
      aria-label="Contact us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 bg-green-700 hover:bg-green-800 text-white p-4 rounded-full shadow-xl transition"
    >
      <MessageCircle className="w-6 h-6" aria-hidden="true" />
    </button>
  );
}