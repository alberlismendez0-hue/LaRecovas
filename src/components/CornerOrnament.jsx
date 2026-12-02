import React from 'react';

/**
 * Ornamento botánico minimalista de líneas finas (ramas de olivo y filigrana clásica)
 * para las esquinas superiores del área de menú. Discreto y sin obstruir contenido.
 */
export default function CornerOrnament({
  position = 'top-left', // 'top-left' | 'top-right'
  className = '',
}) {
  const isRight = position === 'top-right';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none text-cedar opacity-[0.17] ${
        isRight ? '-scale-x-100' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-24 w-24 md:h-40 md:w-40"
      >
        {/* Fine architectural corner frame lines */}
        <path
          d="M10 148V24C10 16.268 16.268 10 24 10H148"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M20 116V28C20 23.5817 23.5817 20 28 20H116"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeLinecap="round"
          strokeDasharray="2 4"
        />

        {/* Delicate olive branch arching softly from the corner */}
        <path
          d="M22 22C52 24 78 36 102 60"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M22 22C24 52 36 78 60 102"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
        />

        {/* Upper branch leaves */}
        <path
          d="M44 26C52 16 64 14 70 18C64 26 53 29 44 26Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M66 34C76 26 88 26 93 31C86 38 75 39 66 34Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M84 46C95 40 106 42 110 48C101 53 91 53 84 46Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M54 31C56 42 63 50 71 52C70 43 63 34 54 31Z"
          stroke="currentColor"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />
        <path
          d="M76 42C77 53 84 61 92 64C92 54 85 46 76 42Z"
          stroke="currentColor"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />

        {/* Lower branch leaves */}
        <path
          d="M26 44C16 52 14 64 18 70C26 64 29 53 26 44Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M34 66C26 76 26 88 31 93C38 86 39 75 34 66Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M46 84C40 95 42 106 48 110C53 101 53 91 46 84Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M31 54C42 56 50 63 52 71C43 70 34 63 31 54Z"
          stroke="currentColor"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />

        {/* Minimal corner rosette accent */}
        <circle cx="22" cy="22" r="2.2" fill="currentColor" />
        <circle cx="105" cy="63" r="1.4" fill="currentColor" />
        <circle cx="63" cy="105" r="1.4" fill="currentColor" />
      </svg>
    </div>
  );
}

