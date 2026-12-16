import React from 'react';

export function BrandLogo({
  className = '',
  textClassName = 'text-white',
  variant,
  onClick,
}) {
  // Automatically infer variant from textClassName if not explicitly passed
  const isLightSurface =
    variant === 'color' ||
    variant === 'light' ||
    (!variant && !textClassName.includes('text-white'));

  const gFill = isLightSurface ? '#1E0B6B' : '#FFFFFF';
  const oneFill = isLightSurface ? '#005A2B' : '#FFFFFF';
  const wordmarkClass = isLightSurface ? 'text-[#0E0049]' : 'text-white';

  return (
    <a
      href="#home"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className={`inline-flex items-center gap-2 group transition-all duration-300 ${className}`}
    >
      <svg
        width="28"
        height="38"
        viewBox="0 0 120 185"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_8px_rgba(255,165,0,0.35)]"
        aria-hidden="true"
      >
        {/* Outer 'G' flame curve */}
        <path
          d="M107 6C101 24 85 41 64 59C34 84 12 108 14 134C15.5 153 31 162 50 160C67 158 83 145 94 124C96.5 119 92 114 86.5 116.5C82 118.5 79.5 123 76 128C67.5 141 56 149 44 149C31.5 149 24.5 140.5 24 127.5C23 105 43 84 70 61C93 41.5 110 25 112 8C112.5 3.5 108.5 2 107 6Z"
          fill={gFill}
          className="transition-colors duration-300"
        />
        {/* Bottom-left tail of 'G' */}
        <path
          d="M84 129C71 149 51 165 26 172C18 174 10 173 6 168C3.5 164.5 6 159.5 11 160C25 161.5 42 157 57 147C66 141 74 133 80 125C82.5 122 86.5 125 84 129Z"
          fill={gFill}
          className="transition-colors duration-300"
        />
        {/* Inner '1' leaf stroke */}
        <path
          d="M111 32C104 47 93 60 79 72C75.5 75 74 79 74.5 83.5C75 88 79.5 90.5 83.5 87.5C88.5 83.5 93 79 97 74.5C95 89 92 103 87 115C85.5 118.5 89 122 93 121C97.5 120 100.5 116 102.5 110C108 93 113 65 115 36C115.3 31 112.8 28.5 111 32Z"
          fill={oneFill}
          className="transition-colors duration-300"
        />
      </svg>
      <span
        className={`font-display text-xl font-extrabold tracking-tight transition-colors duration-300 ${wordmarkClass}`}
      >
        Growth91
      </span>
    </a>
  );
}
