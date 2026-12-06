"use client";

import Image from "next/image";
import { useState } from "react";
import type { Service } from "@/types/service";

type ServiceImageProps = {
  service: Pick<Service, "title" | "image">;
  className: string;
  sizes: string;
};

export default function ServiceImage({
  service,
  className,
  sizes,
}: ServiceImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative ${className}`}>
      {hasError ? (
        <div
          role="img"
          aria-label={`Illustration unavailable for ${service.title}`}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-muted text-muted-foreground"
        >
          <Image
            src="/hydrogen-labs-mark.svg"
            alt=""
            width={64}
            height={64}
            className="rounded-xl"
          />
          <span className="text-sm font-medium">{service.title}</span>
        </div>
      ) : (
        <Image
          src={service.image}
          alt={`Illustration representing ${service.title}; not a live website`}
          fill
          sizes={sizes}
          loading="lazy"
          onError={() => setHasError(true)}
          className="object-cover"
        />
      )}
    </div>
  );
}
