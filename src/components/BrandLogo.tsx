import React from 'react'

interface BrandLogoProps {
  variant?: 'horizontal' | 'emblem'
  light?: boolean
  className?: string
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'horizontal',
  light = false,
  className = '',
}) => {
  const uid = React.useId().replace(/:/g, '')
  const gradId = `bn-gold-${uid}`

  if (variant === 'emblem') {
    return (
      <div className={`inline-flex flex-col items-center select-none ${className}`}>
        <svg
          viewBox="0 0 240 240"
          className="h-40 w-40 drop-shadow-sm"
          role="img"
          aria-label="Brazilian Nail — Nail Studio Denver, Colorado"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E4CB9E" />
              <stop offset="45%" stopColor="#C5A572" />
              <stop offset="100%" stopColor="#9A723D" />
            </linearGradient>
          </defs>

          {/* Outer ivory circular badge */}
          <circle
            cx="120"
            cy="120"
            r="116"
            fill={light ? '#241811' : '#FCFBF8'}
            stroke={`url(#${gradId})`}
            strokeWidth="2.4"
          />
          <circle
            cx="120"
            cy="120"
            r="109"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="0.7"
            strokeOpacity="0.55"
          />

          {/* Delicate fine-line graceful manicured hand accent on left */}
          <g
            stroke={`url(#${gradId})`}
            strokeWidth="1.15"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.82"
          >
            <path d="M54 104 C48 92, 46 84, 51 77 C54 84, 57 93, 62 102" />
            <path d="M62 96 C59 83, 60 72, 66 67 C68 75, 69 86, 72 95" />
            <path d="M72 95 C72 82, 76 74, 82 72 C82 81, 80 90, 80 99" />
            <path d="M56 104 C62 117, 78 124, 96 126 C105 127, 112 132, 118 138" />
            <path d="M79 102 C87 100, 96 101, 102 104 C96 108, 86 110, 77 110" />
            {/* Flowing ribbon curve on right */}
            <path d="M132 121 C150 130, 168 119, 182 110 C191 104, 199 106, 203 111" strokeOpacity="0.65" />
          </g>

          {/* Overlapping high-contrast serif B N monogram */}
          <text
            x="80"
            y="108"
            fontFamily="'Cormorant Garamond', Georgia, serif"
            fontSize="82"
            fontWeight="500"
            fill={`url(#${gradId})`}
          >
            B
          </text>
          <text
            x="116"
            y="134"
            fontFamily="'Cormorant Garamond', Georgia, serif"
            fontSize="78"
            fontWeight="500"
            fill={`url(#${gradId})`}
          >
            N
          </text>

          {/* 4-point sparkle star */}
          <path
            d="M167 52 L169.3 60.2 L177.5 62.5 L169.3 64.8 L167 73 L164.7 64.8 L156.5 62.5 L164.7 60.2 Z"
            fill={`url(#${gradId})`}
          />

          {/* Wordmark BRAZILIAN NAIL */}
          <text
            x="120"
            y="163"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontSize="15"
            fontWeight="400"
            letterSpacing="3.4"
            fill={light ? '#F6F1E9' : '#2C221B'}
          >
            BRAZILIAN NAIL
          </text>

          {/* Flanking rules + NAIL STUDIO */}
          <line x1="42" y1="176" x2="76" y2="176" stroke={`url(#${gradId})`} strokeWidth="0.9" />
          <text
            x="120"
            y="179.5"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontSize="8.2"
            fontWeight="600"
            letterSpacing="2.4"
            fill={`url(#${gradId})`}
          >
            NAIL STUDIO
          </text>
          <line x1="164" y1="176" x2="198" y2="176" stroke={`url(#${gradId})`} strokeWidth="0.9" />

          {/* Micro-caps services */}
          <text
            x="120"
            y="194"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontSize="5.4"
            fontWeight="500"
            letterSpacing="1.05"
            fill={light ? '#DFC498' : '#6B5B4E'}
          >
            MANICURE • PEDICURE • GEL • NAIL CARE
          </text>

          {/* Tiny signature gold heart */}
          <path
            d="M120 214.5 C120 214.5 113.5 210 113.5 206.4 C113.5 204.3 115.2 202.8 117.1 202.8 C118.4 202.8 119.4 203.5 120 204.6 C120.6 203.5 121.6 202.8 122.9 202.8 C124.8 202.8 126.5 204.3 126.5 206.4 C126.5 210 120 214.5 120 214.5 Z"
            fill={`url(#${gradId})`}
          />
        </svg>
      </div>
    )
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 80 80"
        className="h-11 w-11 shrink-0"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E4CB9E" />
            <stop offset="50%" stopColor="#C5A572" />
            <stop offset="100%" stopColor="#9A723D" />
          </linearGradient>
        </defs>
        <circle
          cx="40"
          cy="40"
          r="37.5"
          fill={light ? '#241811' : '#FCFBF8'}
          stroke={`url(#${gradId})`}
          strokeWidth="2"
        />
        <circle
          cx="40"
          cy="40"
          r="33.5"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="0.6"
          strokeOpacity="0.6"
        />
        <text
          x="16"
          y="48"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="37"
          fontWeight="500"
          fill={`url(#${gradId})`}
        >
          B
        </text>
        <text
          x="34"
          y="58"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="35"
          fontWeight="500"
          fill={`url(#${gradId})`}
        >
          N
        </text>
        <path
          d="M59 17 L60.2 21.3 L64.5 22.5 L60.2 23.7 L59 28 L57.8 23.7 L53.5 22.5 L57.8 21.3 Z"
          fill={`url(#${gradId})`}
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif-editorial text-[1.18rem] sm:text-[1.32rem] font-semibold tracking-[0.14em] uppercase ${
            light ? 'text-[#FCFBF8]' : 'text-[#2C221B]'
          }`}
        >
          Brazilian Nail
        </span>
        <span className="mt-1 flex items-center gap-1.5 text-[9.5px] font-medium tracking-[0.26em] uppercase text-[#B8935E]">
          <span className="h-[1px] w-3 bg-[#C5A572]/70" />
          Nail Studio • CO
          <span className="h-[1px] w-3 bg-[#C5A572]/70" />
        </span>
      </div>
    </div>
  )
}
