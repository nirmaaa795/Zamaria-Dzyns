"use client";

import React, { useState } from "react";
import { CheckIcon, WhatsAppIcon } from "../../components/icons";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiryType: "Order & Delivery",
    orderNumber: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
    }
  };

  return (
    <div className="bg-zd-ivory min-h-screen py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs uppercase tracking-widest text-zd-gold font-semibold">
            Concierge & Inquiries
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-zd-black">
            We&apos;re Here to Assist
          </h1>
          <p className="text-xs sm:text-sm text-zd-muted">
            Whether you have questions regarding sizing, custom bridal ensembles, or shipping timelines, our concierge team is at your service.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Contact Form */}
          <div className="lg:col-span-7 bg-zd-white p-6 md:p-10 rounded-xs border border-zd-border shadow-xs">
            <h2 className="font-serif text-2xl text-zd-black mb-6">Send an Inquiry</h2>

            {submitted ? (
              <div className="p-8 text-center space-y-3 bg-zd-ivory border border-zd-gold/60 rounded-xs">
                <div className="w-12 h-12 mx-auto rounded-full bg-zd-gold/20 flex items-center justify-center text-zd-gold">
                  <CheckIcon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl text-zd-black">Inquiry Received</h3>
                <p className="text-xs text-zd-charcoal leading-relaxed max-w-sm mx-auto">
                  Thank you, {formData.name}. A concierge specialist will review your request and get back to you at {formData.email} within 24 business hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      inquiryType: "Order & Delivery",
                      orderNumber: "",
                      message: "",
                    });
                  }}
                  className="mt-4 px-6 py-2 bg-zd-black text-zd-ivory text-xs uppercase tracking-widest font-semibold hover:bg-zd-gold hover:text-zd-black transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-semibold uppercase tracking-wider text-zd-charcoal block text-[11px]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full p-3 bg-zd-ivory border border-zd-border rounded-xs focus:outline-none focus:border-zd-gold"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-semibold uppercase tracking-wider text-zd-charcoal block text-[11px]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@example.com"
                      className="w-full p-3 bg-zd-ivory border border-zd-border rounded-xs focus:outline-none focus:border-zd-gold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-semibold uppercase tracking-wider text-zd-charcoal block text-[11px]">
                      Inquiry Subject
                    </label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full p-3 bg-zd-ivory border border-zd-border rounded-xs focus:outline-none focus:border-zd-gold cursor-pointer"
                    >
                      <option value="Order & Delivery">Order & Delivery Inquiries</option>
                      <option value="Bespoke Bridal Consultation">Bespoke Bridal Consultation</option>
                      <option value="Size & Fit Assistance">Size & Fit Assistance</option>
                      <option value="Returns & Exchanges">Returns & Exchanges</option>
                      <option value="Wholesale & Press">Wholesale & Press</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-semibold uppercase tracking-wider text-zd-charcoal block text-[11px]">
                      Order # (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.orderNumber}
                      onChange={(e) => setFormData({ ...formData, orderNumber: e.target.value })}
                      placeholder="ZD-10492"
                      className="w-full p-3 bg-zd-ivory border border-zd-border rounded-xs focus:outline-none focus:border-zd-gold"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold uppercase tracking-wider text-zd-charcoal block text-[11px]">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Please describe how we can assist you..."
                    className="w-full p-3 bg-zd-ivory border border-zd-border rounded-xs focus:outline-none focus:border-zd-gold resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-zd-black text-zd-ivory text-xs uppercase tracking-widest font-semibold hover:bg-zd-gold hover:text-zd-black transition-all duration-300 shadow-md rounded-xs"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>

          {/* Right: Boutique Information & Concierge Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-zd-white p-6 md:p-8 rounded-xs border border-zd-border shadow-xs space-y-4">
              <h3 className="font-serif text-xl text-zd-black border-b border-zd-border pb-2">
                Atelier Concierge
              </h3>

              <div className="space-y-3 text-xs text-zd-charcoal">
                <div>
                  <p className="font-semibold uppercase tracking-wider text-zd-black">Client Care Email</p>
                  <p className="text-zd-gold">concierge@zamariadzyns.com</p>
                </div>

                <div>
                  <p className="font-semibold uppercase tracking-wider text-zd-black">Operating Hours</p>
                  <p className="text-zd-muted">Monday — Friday: 9:00 AM – 6:00 PM EST</p>
                  <p className="text-zd-muted">Saturday: 10:00 AM – 4:00 PM EST (By Appointment)</p>
                </div>

                <div>
                  <p className="font-semibold uppercase tracking-wider text-zd-black">US Flagship Atelier</p>
                  <p className="text-zd-muted italic">[Official US Flagship Boutique Address Placeholder]</p>
                  <p className="text-zd-muted">New York, NY / Dallas, TX</p>
                </div>

                <div>
                  <p className="font-semibold uppercase tracking-wider text-zd-black">VIP WhatsApp Concierge</p>
                  <a
                    href="https://whatsapp.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-emerald-800 hover:text-emerald-900 font-medium pt-1"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-emerald-700" />
                    <span>Chat with a Stylist on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Quick FAQ card */}
            <div className="bg-zd-cream/50 p-6 rounded-xs border border-zd-border text-xs space-y-3">
              <h4 className="font-semibold uppercase tracking-wider text-zd-black">Frequently Asked</h4>
              <ul className="space-y-2 text-zd-muted">
                <li>
                  <strong className="text-zd-charcoal">How long does shipping take?</strong> Standard US orders arrive within 3–5 business days.
                </li>
                <li>
                  <strong className="text-zd-charcoal">Are bridal outfits customizable?</strong> Yes, our heirloom lehengas support custom bespoke tailoring.
                </li>
                <li>
                  <strong className="text-zd-charcoal">What is the return window?</strong> We offer a 30-day return policy for unworn items with tags.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
