import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageLayout } from "../../components/layout/InfoPageLayout";

export const metadata: Metadata = {
  title: "Size Guide",
  description:
    "How to measure for Indian ethnic wear, kurtis, lehengas, gowns, sarees, and dress materials at Zamaria Dzyns.",
};

const measurementPoints = [
  {
    label: "Bust or chest",
    detail: "Measure around the fullest part, keeping the tape level across your back.",
  },
  {
    label: "Waist",
    detail: "Measure around your natural waist. For a skirt or lehenga, also measure where you want its waistband to sit.",
  },
  {
    label: "Hips",
    detail: "Stand with your feet together and measure around the fullest part of your hips.",
  },
  {
    label: "Shoulder",
    detail: "Measure across your back from one shoulder point to the other.",
  },
  {
    label: "Sleeve",
    detail: "Measure from the shoulder point to where you want the sleeve to end, with your elbow slightly bent.",
  },
  {
    label: "Length",
    detail: "For a kurti or gown, measure from the top of the shoulder to the intended hem. For a skirt, start at the waistband. Consider the shoes you plan to wear.",
  },
];

export default function SizeGuidePage() {
  return (
    <InfoPageLayout
      eyebrow="Customer Care"
      title="Size Guide"
      subtitle="Each product listing shows the standard sizes available for that style. Compare your measurements with the size chart on the product page, as the fit can vary by style."
    >
      <section className="space-y-4">
        <h2 className="font-serif text-2xl text-zd-black">How to take your measurements</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          Use a soft measuring tape over light clothing. Stand naturally, keep the tape level and let it sit comfortably against your body. Use the unit shown on the product chart.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {measurementPoints.map((pt) => (
            <div key={pt.label} className="p-4 bg-zd-ivory/60 border border-zd-border rounded-xs space-y-1">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zd-black">
                {pt.label}
              </h3>
              <p className="text-xs text-zd-muted leading-relaxed">{pt.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3 pt-4 border-t border-zd-border">
        <h2 className="font-serif text-2xl text-zd-black">How to read the product chart</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          <strong className="text-zd-black">Body measurements:</strong> Compare the chart with your own measurements. Follow the fit notes for that style.
        </p>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          <strong className="text-zd-black">Garment measurements:</strong> Compare with a similar garment that fits you well. If the chart gives a flat width, measure your garment flat. Double a flat chest width only when comparing it with a full circumference.
        </p>
      </section>

      <section className="space-y-3 pt-4 border-t border-zd-border">
        <h2 className="font-serif text-2xl text-zd-black">Sarees, dress materials and sets</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          Check the saree&apos;s length and width. If it includes a blouse piece, the listing will say whether it is attached or packed separately. For sets, check the measurements for each piece. For dress materials, check the length of each cut.
        </p>
      </section>

      <section className="space-y-3 pt-4 border-t border-zd-border">
        <h2 className="font-serif text-2xl text-zd-black">Between sizes?</h2>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          If your measurements fall between two sizes on the product chart, we recommend choosing the larger size. For example, if you&apos;re between M and L, choose L.
        </p>
        <p className="text-xs sm:text-sm text-zd-charcoal">
          <strong className="text-zd-black">Tailoring services:</strong> Tailoring may be available at the store&apos;s discretion.{" "}
          <Link href="/contact" className="text-zd-gold underline hover:text-zd-black">
            Contact us
          </Link>{" "}
          with the product link and the adjustment you need to check availability before ordering.
        </p>
      </section>
    </InfoPageLayout>
  );
}
