import React from "react";
import { SparkleIcon, DiamondIcon, BagIcon, HeartIcon } from "../icons";

const benefits = [
  {
    icon: DiamondIcon,
    title: "Thoughtfully Curated",
    description: "Styles chosen with care.",
  },
  {
    icon: SparkleIcon,
    title: "Made for Every Moment",
    description: "Fashion for everyday and special occasions.",
  },
  {
    icon: BagIcon,
    title: "Effortless Shopping",
    description: "Discover your favourites with ease.",
  },
  {
    icon: HeartIcon,
    title: "Personal Style",
    description: "Find pieces that feel like you.",
  },
];

export function BrandBenefitsSection() {
  return (
    <section className="bg-zd-cream/50 py-16 md:py-20 border-b border-zd-border/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="bg-zd-white p-6 sm:p-7 rounded-xs border border-zd-border/80 hover:border-zd-gold transition-all duration-300 shadow-xs hover:shadow-md flex flex-col justify-between space-y-4 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-full bg-zd-ivory border border-zd-gold/40 flex items-center justify-center text-zd-gold group-hover:bg-zd-gold group-hover:text-zd-black transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-zd-gold/60 font-semibold">0{idx + 1}</span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif text-lg sm:text-xl text-zd-black font-medium">
                    {benefit.title}
                  </h3>
                  <p className="text-xs text-zd-muted font-sans leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
