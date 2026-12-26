import React from "react";

interface MonogramLogoProps {
  className?: string;
  size?: number;
}

export function MonogramLogo({ className = "", size = 40 }: MonogramLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Dr. Rajeshwar Deshmukh monogram"
      role="img"
    >
      <circle cx="22" cy="22" r="20.5" stroke="currentColor" strokeWidth="1.2" />
      <circle
        cx="22"
        cy="22"
        r="16.5"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeOpacity="0.4"
      />
      <text
        x="22"
        y="26.5"
        textAnchor="middle"
        fill="currentColor"
        fontSize="13.5"
        fontWeight="400"
        letterSpacing="0.06em"
        style={{
          fontFamily:
            'var(--font-plus-jakarta), "Plus Jakarta Sans", system-ui, sans-serif',
        }}
      >
        RD
      </text>
    </svg>
  );
}
