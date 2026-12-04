import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { DiamondIcon, MannequinIcon, LotusIcon } from "../../components/icons";
import { ZamariaPattern } from "../../components/icons/ZamariaPattern";

export const metadata: Metadata = {
  title: "A Story Woven in Elegance — About Us",
  description:
    "Discover the philosophy, journey, and artisanal heritage of Zamaria Dzyns — where elegance meets modern wearable luxury.",
};

export default function AboutPage() {
  return (
    <div className="bg-zd-ivory">
      {/* 1. Hero Banner matching PDF page 5 & 6 */}
      <section className="bg-zd-cream/40 border-b border-zd-border py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-widest text-zd-gold font-semibold">
                About Zamaria Dzyns
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-zd-black leading-tight">
                A Story Woven <br />
                <span className="italic font-serif text-zd-gold">in Elegance</span>
              </h1>
              <p className="text-sm sm:text-base text-zd-charcoal leading-relaxed font-sans max-w-lg">
                Zamaria Dzyns is a celebration of timeless women&apos;s fashion — thoughtfully chosen dresses, regal occasionwear, and fine jewellery crafted to make you feel confident, graceful, and truly yourself.
              </p>
              <div className="pt-2">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-zd-black text-zd-ivory text-xs uppercase tracking-widest font-semibold hover:bg-zd-gold hover:text-zd-black transition-colors rounded-xs shadow-md"
                >
                  <span>Discover Our Collection</span>
                  <span className="text-zd-gold">→</span>
                </Link>
              </div>
            </div>

            {/* Campaign Portrait */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-xs overflow-hidden shadow-2xl border border-zd-border bg-zd-cream">
                <Image
                  src="/images/placeholder.png"
                  alt="A Story Woven in Elegance"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Philosophy (3 Pillars from PDF page 6) */}
      <section className="py-16 md:py-24 border-b border-zd-border bg-zd-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
            <span className="text-xs uppercase tracking-widest text-zd-gold font-semibold">
              Guiding Principles
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-zd-black">
              Our Philosophy
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Pillar 1: Timeless by Design */}
            <div className="text-center space-y-4 p-6 bg-zd-ivory/50 rounded-xs border border-zd-border/60 hover:border-zd-gold transition-colors">
              <div className="w-12 h-12 mx-auto rounded-full bg-zd-white border border-zd-border flex items-center justify-center text-zd-gold">
                <DiamondIcon className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl text-zd-black">Timeless by Design</h3>
              <p className="text-xs text-zd-muted leading-relaxed">
                Classic silhouettes and enduring style, made for every generation to cherish and re-wear across celebrations.
              </p>
            </div>

            {/* Pillar 2: Made to Be Cherished */}
            <div className="text-center space-y-4 p-6 bg-zd-ivory/50 rounded-xs border border-zd-border/60 hover:border-zd-gold transition-colors">
              <div className="w-12 h-12 mx-auto rounded-full bg-zd-white border border-zd-border flex items-center justify-center text-zd-gold">
                <MannequinIcon className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl text-zd-black">Made to Be Cherished</h3>
              <p className="text-xs text-zd-muted leading-relaxed">
                Thoughtfully crafted pieces that become a lasting part of your personal story, anniversaries, and family milestones.
              </p>
            </div>

            {/* Pillar 3: Elegance in Every Detail */}
            <div className="text-center space-y-4 p-6 bg-zd-ivory/50 rounded-xs border border-zd-border/60 hover:border-zd-gold transition-colors">
              <div className="w-12 h-12 mx-auto rounded-full bg-zd-white border border-zd-border flex items-center justify-center text-zd-gold">
                <LotusIcon className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl text-zd-black">Elegance in Every Detail</h3>
              <p className="text-xs text-zd-muted leading-relaxed">
                From intricate zardozi needlework to fine uncut polki jewellery, every single contour is a testament to our craft.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Journey (Split image & story from PDF page 6) */}
      <section className="py-16 md:py-24 border-b border-zd-border bg-zd-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Clothing rack image */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-xs overflow-hidden shadow-xl border border-zd-border bg-zd-cream">
                <Image
                  src="/images/placeholder.png"
                  alt="Garments on gold clothing rack"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Narrative text */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-widest text-zd-gold font-semibold">
                The Heritage
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-zd-black">
                Our Journey
              </h2>
              <p className="text-xs sm:text-sm text-zd-charcoal leading-relaxed font-sans">
                What began as a passion for graceful fashion and exquisite craftsmanship has grown into Zamaria Dzyns — a boutique where elegance meets modernity. We believe in creating pieces that not only look breathtaking, but also make you feel extraordinary.
              </p>
              <p className="text-xs sm:text-sm text-zd-muted leading-relaxed font-sans">
                Working with seasoned master artisans across traditional embroidery looms and fine jewellery ateliers, our collections are produced in small, limited batches to ensure impeccable quality and ethical responsibility.
              </p>

              <div className="pt-2">
                <Link
                  href="/collections/dresses"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-zd-black hover:text-zd-gold transition-colors"
                >
                  <span>Explore Occasionwear</span>
                  <span className="text-zd-gold">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Quote Banner from PDF page 6 */}
      <section className="bg-zd-black text-zd-ivory py-16 md:py-20 relative overflow-hidden text-center border-t border-zd-gold/40">
        <div className="max-w-3xl mx-auto px-4 space-y-4">
          <p className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-zd-gold tracking-wide">
            &ldquo;For the moments that become memories.&rdquo;
          </p>
        </div>
      </section>
    </div>
  );
}
