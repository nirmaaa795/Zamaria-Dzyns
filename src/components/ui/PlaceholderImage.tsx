import React from "react";
import Image from "next/image";

interface PlaceholderImageProps {
  aspectRatio?: "3/4" | "4/5" | "16/9" | "1/1" | "4/3" | "2/3" | "9/16";
  label?: string;
  category?: string;
  className?: string;
  sizeHint?: string;
  border?: boolean;
}

export function PlaceholderImage({
  aspectRatio = "3/4",
  label,
  className = "",
  border = true,
}: PlaceholderImageProps) {
  const aspectClassMap: Record<string, string> = {
    "3/4": "aspect-[3/4]",
    "4/5": "aspect-[4/5]",
    "16/9": "aspect-[16/9]",
    "1/1": "aspect-square",
    "4/3": "aspect-[4/3]",
    "2/3": "aspect-[2/3]",
    "9/16": "aspect-[9/16]",
  };

  const ratioClass = aspectClassMap[aspectRatio] || "aspect-[3/4]";

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#ECEFF3] select-none transition-all duration-500 ${ratioClass} ${
        border ? "border border-zd-border/80" : ""
      } ${className}`}
      aria-label={label ? `Placeholder for ${label}` : "Image placeholder"}
    >
      <Image
        src="/images/placeholder.png"
        alt={label ? `Placeholder for ${label}` : "Image placeholder"}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover"
      />
    </div>
  );
}
