import React from "react";

interface ZamariaPatternProps {
  className?: string;
  height?: number;
  opacity?: number;
  color?: string;
  variant?: "gold" | "subtle" | "bright";
}

/**
 * Official Zamaria Dzyns Brand Pattern
 * Derived directly from the brand guidelines (ZD interlocking monogram lattice)
 * Replaces legacy leaf/flourish borders across all sections.
 */
export function ZamariaPattern({
  className = "w-full",
  height = 36,
  opacity = 1,
  color,
  variant = "gold",
}: ZamariaPatternProps) {
  const getFilter = () => {
    switch (variant) {
      case "subtle":
        return "opacity-40";
      case "bright":
        return "opacity-90 contrast-125";
      default:
        return "opacity-75";
    }
  };

  return (
    <div
      className={`w-full overflow-hidden select-none pointer-events-none ${className}`}
      style={{ height: `${height}px`, opacity }}
      aria-hidden="true"
    >
      <div
        className={`w-full h-full bg-repeat-x bg-center ${getFilter()}`}
        style={{
          backgroundImage: "url('/images/patterns/zd-tile-gold.png')",
          backgroundSize: `auto ${height}px`,
        }}
      />
    </div>
  );
}

export default ZamariaPattern;
