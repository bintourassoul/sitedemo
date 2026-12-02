import React from 'react';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showFlourish?: boolean;
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  size = 'md',
  showFlourish = false,
  className = '',
}) => {
  const sizeClasses = {
    sm: 'text-3xl sm:text-[2.1rem]',
    md: 'text-5xl sm:text-6xl',
    lg: 'text-6xl sm:text-7xl md:text-8xl',
    xl: 'text-6xl sm:text-8xl md:text-[7.25rem]',
  }[size];

  return (
    <span className={`inline-flex flex-col items-center select-none ${className}`}>
      <span
        className={`font-script leading-[1.05] tracking-normal text-brass-shimmer drop-shadow-[0_4px_24px_rgba(201,168,76,0.22)] ${sizeClasses}`}
      >
        Site de Démo
      </span>
      {showFlourish && (
        <svg
          aria-hidden="true"
          viewBox="0 0 240 18"
          className="mt-1 h-3.5 w-36 sm:w-48 text-[#c9a84c]/75"
          fill="none"
        >
          <path
            d="M8 9C52 2 92 15 120 9C148 3 188 16 232 9"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <circle cx="120" cy="9" r="2.2" fill="#f2dc9c" />
        </svg>
      )}
    </span>
  );
};

interface RotatingSealCtaProps {
  href: string;
}

export const RotatingSealCta: React.FC<RotatingSealCtaProps> = ({ href }) => {
  return (
    <a
      href={href}
      data-cursor="Réserver"
      aria-label="Réserver une table chez Site de Démo à Dakar"
      className="group relative inline-flex h-32 w-32 sm:h-36 sm:w-36 items-center justify-center rounded-full border border-[#c9a84c]/35 bg-[#0a0906]/70 backdrop-blur-md transition-all duration-500 hover:border-[#f2dc9c]/80 hover:bg-[#c9a84c]/10 hover:scale-105"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="h-full w-full p-2 animate-seal-spin text-[#c4b9a2] group-hover:text-[#f2dc9c] transition-colors"
      >
        <defs>
          <path
            id="demo-seal-path"
            d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0"
          />
        </defs>
        <text className="text-[11.5px] uppercase tracking-[0.23em] fill-current font-sans-ui">
          <textPath href="#demo-seal-path" startOffset="0" textLength="472">
            Réserver une table · Site de Démo · Dakar ·
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="font-display italic text-lg sm:text-xl text-[#efe6d0] group-hover:text-[#f2dc9c] transition-colors">
          Réserver
        </span>
      </span>
    </a>
  );
};
