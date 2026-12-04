"use client";

import React, { useState } from "react";
import { CheckIcon } from "../icons";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setIsSubmitted(true);
    }
  };

  return (
    <section className="bg-zd-ivory py-16 md:py-24 border-b border-zd-border/70">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-zd-white p-8 sm:p-12 md:p-14 rounded-xs border border-zd-border shadow-md space-y-8">
          <div className="text-center space-y-3 max-w-xl mx-auto">

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-zd-black tracking-tight leading-tight">
              Let&apos;s Stay Connected
            </h2>

            <p className="text-xs sm:text-sm text-zd-muted font-sans">
              Have a question or looking for something special? We&apos;d love to hear from you.
            </p>
          </div>

          {isSubmitted ? (
            <div className="p-8 text-center space-y-3 bg-zd-ivory border border-zd-gold/60 rounded-xs">
              <div className="w-12 h-12 mx-auto rounded-full bg-zd-gold/20 flex items-center justify-center text-zd-gold">
                <CheckIcon className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl text-zd-black">Message Received</h3>
              <p className="text-xs text-zd-charcoal leading-relaxed max-w-sm mx-auto">
                Thank you for reaching out, {formData.name}. Our atelier team will get back to you at {formData.email} promptly.
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ name: "", email: "", subject: "General Inquiry", message: "" });
                }}
                className="mt-3 px-6 py-2 bg-zd-black text-zd-ivory text-xs uppercase tracking-[0.2em] font-semibold hover:bg-zd-gold hover:text-zd-black transition-colors rounded-xs"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="font-semibold uppercase tracking-wider text-zd-charcoal block text-[10px]">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="E.g. Ananya Rao"
                    className="w-full p-3.5 bg-zd-ivory border border-zd-border rounded-xs focus:outline-none focus:border-zd-gold text-zd-black text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold uppercase tracking-wider text-zd-charcoal block text-[10px]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="E.g. ananya@example.com"
                    className="w-full p-3.5 bg-zd-ivory border border-zd-border rounded-xs focus:outline-none focus:border-zd-gold text-zd-black text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold uppercase tracking-wider text-zd-charcoal block text-[10px]">
                  Your Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us what you're looking for or how we can assist..."
                  className="w-full p-3.5 bg-zd-ivory border border-zd-border rounded-xs focus:outline-none focus:border-zd-gold text-zd-black text-xs resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-zd-black text-zd-ivory text-xs uppercase tracking-[0.2em] font-semibold hover:bg-zd-gold hover:text-zd-black transition-all duration-300 rounded-xs shadow-md"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
