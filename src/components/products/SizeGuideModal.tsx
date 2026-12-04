"use client";

import React, { useState } from "react";
import { CloseIcon, CheckIcon } from "../icons";
import { standardSizeGuide } from "../../lib/commerce/mock/products";

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SizeGuideModal({ isOpen, onClose }: SizeGuideModalProps) {
  const [unit, setUnit] = useState<"inches" | "cm">("inches");

  if (!isOpen) return null;

  const toCm = (val: string) => {
    const num = parseFloat(val);
    return isNaN(num) ? val : Math.round(num * 2.54).toString();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-zd-black/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="min-h-screen px-4 flex items-center justify-center py-12">
        <div className="relative bg-zd-white max-w-lg w-full p-6 md:p-8 rounded-sm shadow-2xl border border-zd-border z-10 space-y-6">
          <div className="flex items-center justify-between border-b border-zd-border pb-4">
            <div>
              <h3 className="font-serif text-2xl text-zd-black">Size & Fit Guide</h3>
              <p className="text-xs text-zd-muted mt-0.5">Standard US & International Body Measurements</p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-zd-charcoal hover:text-zd-gold transition-colors"
              aria-label="Close size guide"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Unit Toggle */}
          <div className="flex items-center justify-end">
            <div className="inline-flex rounded-xs border border-zd-border p-0.5 bg-zd-ivory text-xs font-medium">
              <button
                onClick={() => setUnit("inches")}
                className={`px-3 py-1 rounded-xs transition-colors ${
                  unit === "inches" ? "bg-zd-black text-zd-ivory" : "text-zd-charcoal hover:text-zd-gold"
                }`}
              >
                Inches
              </button>
              <button
                onClick={() => setUnit("cm")}
                className={`px-3 py-1 rounded-xs transition-colors ${
                  unit === "cm" ? "bg-zd-black text-zd-ivory" : "text-zd-charcoal hover:text-zd-gold"
                }`}
              >
                Centimeters
              </button>
            </div>
          </div>

          {/* Size Chart Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zd-border bg-zd-ivory text-zd-charcoal uppercase tracking-wider font-semibold">
                  <th className="py-2.5 px-3">Size</th>
                  <th className="py-2.5 px-3">Bust ({unit})</th>
                  <th className="py-2.5 px-3">Waist ({unit})</th>
                  <th className="py-2.5 px-3">Hips ({unit})</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zd-border/60">
                {standardSizeGuide.map((row) => (
                  <tr key={row.size} className="hover:bg-zd-ivory/50 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-zd-black">{row.size}</td>
                    <td className="py-2.5 px-3 text-zd-charcoal">
                      {unit === "inches" ? row.bust : toCm(row.bust)}
                    </td>
                    <td className="py-2.5 px-3 text-zd-charcoal">
                      {unit === "inches" ? row.waist : toCm(row.waist)}
                    </td>
                    <td className="py-2.5 px-3 text-zd-charcoal">
                      {unit === "inches" ? row.hips : toCm(row.hips)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Measuring Guidance */}
          <div className="bg-zd-cream/40 p-4 rounded-xs border border-zd-border/80 text-xs space-y-2 text-zd-charcoal">
            <p className="font-semibold text-zd-black uppercase tracking-wider text-[11px]">
              How to Measure Accurately
            </p>
            <ul className="space-y-1 text-zd-muted list-disc list-inside">
              <li><strong>Bust:</strong> Measure around the fullest part of your chest with tape parallel to floor.</li>
              <li><strong>Waist:</strong> Measure around your natural waistline, usually above your belly button.</li>
              <li><strong>Hips:</strong> Measure around the widest part of your hips and seat.</li>
            </ul>
          </div>

          <button
            onClick={onClose}
            className="w-full py-2.5 bg-zd-black text-zd-ivory text-xs uppercase tracking-widest font-semibold hover:bg-zd-gold hover:text-zd-black transition-colors"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}
