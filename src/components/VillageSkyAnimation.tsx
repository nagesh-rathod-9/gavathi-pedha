export function VillageSkyAnimation() {
  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle 2D Morning Sun */}
      <div className="absolute top-3 right-5 sm:top-5 sm:right-14 w-14 h-14 sm:w-20 sm:h-20 animate-sun-pulse opacity-70">
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <circle cx="50" cy="50" r="38" fill="#E8A317" fillOpacity="0.10" />
          <circle cx="50" cy="50" r="22" fill="#E8A317" fillOpacity="0.16" />
        </svg>
      </div>

      {/* Soft Drifting 2D Cloud 1 */}
      <div className="absolute top-4 left-[8%] w-24 sm:w-36 opacity-35 animate-cloud-slow">
        <svg viewBox="0 0 160 56" fill="none" className="w-full h-auto">
          <path
            d="M24 46H134C144 46 150 39 150 31C150 24 144 18 136 17C133 8 124 2 113 2C102 2 93 8 89 17C85 14 80 12 74 12C61 12 51 22 50 34C48 33 45 32 41 32C31 32 24 38 24 46Z"
            fill="#FFFDF9"
            stroke="#E5D4B3"
            strokeWidth="1.25"
          />
        </svg>
      </div>

      {/* Soft Drifting 2D Cloud 2 */}
      <div className="hidden sm:block absolute top-8 right-[24%] w-28 opacity-30 animate-cloud-fast">
        <svg viewBox="0 0 160 56" fill="none" className="w-full h-auto">
          <path
            d="M20 46H130C140 46 146 39 146 31C146 24 140 18 132 17C129 9 120 4 110 4C100 4 91 9 87 18C83 15 78 13 72 13C60 13 50 22 49 34C46 33 43 32 39 32C29 32 20 38 20 46Z"
            fill="#FFFDF9"
            stroke="#E5D4B3"
            strokeWidth="1.25"
          />
        </svg>
      </div>

      {/* Subtle Gliding Village Birds */}
      <div className="absolute top-3.5 right-[22%] sm:top-6 sm:right-[32%] w-12 sm:w-14 opacity-40 animate-bird-glide">
        <svg viewBox="0 0 80 32" fill="none" className="w-full h-auto">
          <path
            d="M6 18C10 12 16 12 20 18C24 12 30 12 34 18"
            stroke="#8B5A2B"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M44 12C47 8 52 8 55 12C58 8 63 8 66 12"
            stroke="#8B5A2B"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
