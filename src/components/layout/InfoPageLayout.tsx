import React from "react";

interface InfoPageLayoutProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function InfoPageLayout({
  eyebrow,
  title,
  subtitle,
  children,
}: InfoPageLayoutProps) {
  return (
    <div className="bg-zd-ivory min-h-screen py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <article className="bg-zd-white p-6 sm:p-10 md:p-12 rounded-xs border border-zd-border shadow-xs space-y-6 text-sm text-zd-charcoal leading-relaxed">
          <header className="space-y-2 pb-6 border-b border-zd-border">
            <span className="text-xs uppercase tracking-[0.25em] text-zd-gold font-semibold block">
              {eyebrow}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-zd-black tracking-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-sm text-zd-muted pt-1 leading-relaxed">
                {subtitle}
              </p>
            )}
          </header>

          <div className="space-y-6">{children}</div>
        </article>
      </div>
    </div>
  );
}
