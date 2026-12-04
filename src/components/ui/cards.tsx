import React from "react";
import Link from "next/link";

export interface CardItem {
  id: string | number;
  title: string;
  subtitle: string;
  imageUrl: string;
  href?: string;
}

export interface HoverRevealCardsProps {
  items: CardItem[];
  className?: string;
  cardClassName?: string;
}

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(" ");
}

const HoverRevealCards: React.FC<HoverRevealCardsProps> = ({
  items,
  className,
  cardClassName,
}) => {
  return (
    <div
      role="list"
      className={cn(
        "group grid w-full max-w-7xl mx-auto grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4",
        className
      )}
    >
      {items.map((item) => {
        const cardClasses = cn(
          "relative h-64 sm:h-80 md:h-96 cursor-pointer overflow-hidden rounded-xl bg-cover bg-center shadow-lg transition-all duration-500 ease-in-out block",
          "md:group-hover:scale-[0.97] md:group-hover:opacity-60 md:group-hover:blur-[2px]",
          "hover:!scale-105 hover:!opacity-100 hover:!blur-none focus-visible:!scale-105 focus-visible:!opacity-100 focus-visible:!blur-none",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zd-gold focus-visible:ring-offset-2",
          cardClassName
        );

        const content = (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <p className="text-xs font-light uppercase tracking-widest opacity-80 text-zd-goldLight">
                {item.subtitle}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold tracking-wide">
                {item.title}
              </h3>
            </div>
          </>
        );

        if (item.href) {
          return (
            <Link
              key={item.id}
              href={item.href}
              role="listitem"
              aria-label={`${item.title}, ${item.subtitle}`}
              className={cardClasses}
              style={{ backgroundImage: `url(${item.imageUrl})` }}
            >
              {content}
            </Link>
          );
        }

        return (
          <div
            key={item.id}
            role="listitem"
            aria-label={`${item.title}, ${item.subtitle}`}
            tabIndex={0}
            className={cardClasses}
            style={{ backgroundImage: `url(${item.imageUrl})` }}
          >
            {content}
          </div>
        );
      })}
    </div>
  );
};

export default HoverRevealCards;
