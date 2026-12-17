import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageLayout } from "../../components/layout/InfoPageLayout";

export const metadata: Metadata = {
  title: "Jewelry Care",
  description:
    "How to wear, clean, and store imitation, fashion, and anti-tarnish jewelry from Zamaria Dzyns.",
};

export default function JewelryCarePage() {
  return (
    <InfoPageLayout
      eyebrow="Customer Care"
      title="Jewelry Care"
      subtitle="Put jewelry on after your lotion and perfume have dried. Take it off before showering, swimming, exercising or sleeping."
    >
      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-zd-black">After wearing</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          Gently wipe each piece with a soft, dry cloth. Avoid abrasive cleaners, polishing compounds and soaking unless the product instructions specifically permit them. Let each piece dry before storing it separately in a pouch or lined box.
        </p>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          Anti-tarnish finishes help resist discoloration. Moisture, friction and chemicals can still affect the finish. Follow the care instructions supplied with your piece.
        </p>
      </section>

      <section className="pt-4 border-t border-zd-border flex flex-wrap gap-4 text-xs">
        <Link href="/garment-care" className="text-zd-gold underline hover:text-zd-black">
          Fabric &amp; Garment Care →
        </Link>
        <Link href="/collections/jewellery" className="text-zd-gold underline hover:text-zd-black">
          Explore Jewellery →
        </Link>
      </section>
    </InfoPageLayout>
  );
}
