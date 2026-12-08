
import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "h-10" }) => {
  return (
    <img
      src="/logo.webp"
      alt="CozinhaPet"
      width={600}
      height={100}
      className={`w-auto object-contain ${className}`}
    />
  );
};
