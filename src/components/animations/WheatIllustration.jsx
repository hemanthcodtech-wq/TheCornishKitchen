export function WheatIllustration({ className = 'w-10 h-16', animated = false }) {
  return (
    <svg
      viewBox="0 0 64 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 106C32 76 32 42 32 10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        className={animated ? 'wheat-stem' : ''}
      />
      <path
        d="M32 22C24 18 20 12 22 6C28 9 32 15 32 22Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 22C40 18 44 12 42 6C36 9 32 15 32 22Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 37C22 33 17 26 20 19C27 23 32 29 32 37Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 37C42 33 47 26 44 19C37 23 32 29 32 37Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 53C21 49 16 42 19 34C27 38 32 45 32 53Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 53C43 49 48 42 45 34C37 38 32 45 32 53Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 69C22 65 17 58 20 50C27 54 32 61 32 69Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 69C42 65 47 58 44 50C37 54 32 61 32 69Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 82C25 76 19 72 13 73"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M32 82C39 76 45 72 51 73"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function OrganicWaveDivider({
  fill = '#FFF8EE',
  flip = false,
  className = '',
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-10 sm:h-14 md:h-16 block"
        preserveAspectRatio="none"
      >
        <path
          d="M0 34C180 68 360 72 540 46C720 20 900 -4 1080 18C1240 38 1350 54 1440 42V72H0V34Z"
          fill={fill}
        />
      </svg>
    </div>
  )
}

export function CoffeeSteam({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M28 76C22 60 36 46 28 30C22 18 28 8 34 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="animate-steam-1"
      />
      <path
        d="M60 80C52 60 70 46 60 28C54 16 60 8 66 2"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        className="animate-steam-2"
      />
      <path
        d="M92 76C86 60 98 46 90 30C84 18 90 10 96 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="animate-steam-3"
      />
    </svg>
  )
}
