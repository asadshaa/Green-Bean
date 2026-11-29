import React from 'react'

export function BrandMark({ className = 'w-9 h-9', dark = true }: { className?: string; dark?: boolean }) {
  const leafColor = dark ? '#456B48' : '#A6B58B'
  const beanColor = dark ? '#754B35' : '#FAF8F1'
  const strokeColor = dark ? '#183C2E' : '#183C2E'

  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 35C14 20 24 10 39 10C39 25 29 35 14 35Z"
        fill={leafColor}
        fillOpacity="0.92"
      />
      <path
        d="M14 35C20 29 28 21 37 12"
        stroke={dark ? '#F2EBDD' : '#183C2E'}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <ellipse
        cx="19"
        cy="29"
        rx="6.5"
        ry="9.5"
        transform="rotate(-24 19 29)"
        fill={beanColor}
        stroke={dark ? '#FAF8F1' : strokeColor}
        strokeWidth="1.6"
      />
      <path
        d="M16.5 21.8C19.2 26.2 19.6 31.4 21.8 36"
        stroke={dark ? '#FAF8F1' : strokeColor}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function BotanicalSprig({
  className = '',
  color = '#456B48',
}: {
  className?: string
  color?: string
}) {
  return (
    <svg viewBox="0 0 220 320" fill="none" className={className} aria-hidden="true">
      <path
        d="M110 308C108 232 114 152 128 24"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
      <path
        d="M111 236C74 226 48 198 42 162C76 168 102 194 111 236Z"
        fill={color}
        fillOpacity="0.18"
        stroke={color}
        strokeWidth="1.4"
        strokeOpacity="0.5"
      />
      <path
        d="M113 188C152 178 182 148 188 110C152 118 124 148 113 188Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="1.4"
        strokeOpacity="0.5"
      />
      <path
        d="M118 134C82 122 60 94 56 60C88 68 110 96 118 134Z"
        fill={color}
        fillOpacity="0.16"
        stroke={color}
        strokeWidth="1.4"
        strokeOpacity="0.5"
      />
      <path
        d="M124 78C154 68 176 46 184 18C154 24 134 46 124 78Z"
        fill={color}
        fillOpacity="0.24"
        stroke={color}
        strokeWidth="1.4"
        strokeOpacity="0.5"
      />
    </svg>
  )
}

export function BotanicalSeal({ className = 'w-28 h-28' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
      <defs>
        <path
          id="gbSealPath"
          d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
        />
      </defs>
      <circle cx="70" cy="70" r="64" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
      <circle cx="70" cy="70" r="34" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
      <text
        fill="currentColor"
        fontSize="9.2"
        fontWeight="600"
        letterSpacing="3.4"
      >
        <textPath href="#gbSealPath" startOffset="0%">
          GREEN &amp; BEAN • BOTANICAL ROASTERY •
        </textPath>
      </text>
      <path
        d="M58 80C58 64 68 54 83 54C83 69 73 80 58 80Z"
        fill="currentColor"
        fillOpacity="0.85"
      />
      <path d="M58 80L79 58" stroke="#F2EBDD" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}
