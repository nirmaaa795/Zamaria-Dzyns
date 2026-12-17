import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageLayout } from "../../components/layout/InfoPageLayout";

export const metadata: Metadata = {
  title: "Fabric & Garment Care",
  description:
    "Care guidance for silk sarees, delicate fabrics, embroidery, sequins, beadwork, and washable garments.",
};

export default function GarmentCarePage() {
  return (
    <InfoPageLayout
      eyebrow="Customer Care"
      title="Fabric & Garment Care"
      subtitle="Most of our garments are dry clean only. Always follow the care label on your garment. If the label is missing or unclear, contact us with the item name or order number before cleaning."
    >
      <section className="space-y-4">
        <div className="p-4 bg-zd-ivory/60 border border-zd-border rounded-xs space-y-1.5">
          <h2 className="font-serif text-xl text-zd-black">Sarees and delicate fabrics</h2>
          <p className="text-xs sm:text-sm text-zd-charcoal">
            Point out delicate borders, embroidery and other details to your dry cleaner. Follow the care label when pressing your saree.
          </p>
        </div>

        <div className="p-4 bg-zd-ivory/60 border border-zd-border rounded-xs space-y-1.5">
          <h2 className="font-serif text-xl text-zd-black">Embroidery, sequins and beadwork</h2>
          <p className="text-xs sm:text-sm text-zd-charcoal">
            Keep embellishments away from hooks and rough surfaces. Avoid pressing directly on decorative work. Store heavy garments folded and supported to reduce strain.
          </p>
        </div>

        <div className="p-4 bg-zd-ivory/60 border border-zd-border rounded-xs space-y-1.5">
          <h2 className="font-serif text-xl text-zd-black">Washable garments</h2>
          <p className="text-xs sm:text-sm text-zd-charcoal">
            Wash at home only if the care label allows it. Follow the recommended method and temperature, separate colors and let the garment dry completely before storing it.
          </p>
        </div>
      </section>

      <section className="pt-4 border-t border-zd-border flex flex-wrap gap-4 text-xs">
        <Link href="/contact" className="text-zd-gold underline hover:text-zd-black">
          Contact Us →
        </Link>
        <Link href="/jewelry-care" className="text-zd-gold underline hover:text-zd-black">
          Jewelry Care →
        </Link>
      </section>
    </InfoPageLayout>
  );
}
