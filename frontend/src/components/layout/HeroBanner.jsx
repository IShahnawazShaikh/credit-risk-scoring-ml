
import {
  ShieldCheck,
  CheckCircle2
} from 'lucide-react'


// ============================================================
// CREDIT CARD ILLUSTRATION
// ============================================================

// Lightweight SVG illustration.
// No external images or additional dependencies required.

function CreditCardIllustration() {

  return (
    <svg
      viewBox="0 0 300 160"
      className="w-full h-auto max-w-[250px]"
      aria-hidden="true"
    >

      <defs>

        {/* Main credit card gradient */}
        <linearGradient
          id="heroCardGradient"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >

          <stop
            offset="0%"
            stopColor="#342568"
          />

          <stop
            offset="100%"
            stopColor="#6553A4"
          />

        </linearGradient>


        {/* Background card gradient */}
        <linearGradient
          id="heroMintGradient"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >

          <stop
            offset="0%"
            stopColor="#BCE8D8"
          />

          <stop
            offset="100%"
            stopColor="#75C9B0"
          />

        </linearGradient>

      </defs>


      {/* Decorative background */}
      <circle
        cx="155"
        cy="80"
        r="75"
        fill="#E0F2EA"
        opacity="0.65"
      />


      {/* Secondary credit card */}
      <rect
        x="65"
        y="28"
        width="200"
        height="115"
        rx="15"
        fill="url(#heroMintGradient)"
        transform="rotate(9 165 85)"
      />


      {/* Main credit card */}
      <g transform="rotate(-7 140 75)">

        <rect
          x="25"
          y="16"
          width="220"
          height="125"
          rx="16"
          fill="url(#heroCardGradient)"
        />


        {/* Decorative card pattern */}
        <circle
          cx="200"
          cy="90"
          r="45"
          fill="#FFFFFF"
          opacity="0.04"
        />

        <circle
          cx="220"
          cy="100"
          r="35"
          fill="#FFFFFF"
          opacity="0.06"
        />


        {/* Credit card chip */}
        <rect
          x="44"
          y="40"
          width="32"
          height="24"
          rx="5"
          fill="#D9C39D"
        />

        <path
          d="M54 40 V64 M66 40 V64 M44 52 H76"
          stroke="#A28A5D"
          strokeWidth="1"
        />


        {/* Decorative payment circles */}
        <circle
          cx="215"
          cy="39"
          r="13"
          fill="#FF7464"
        />

        <circle
          cx="199"
          cy="39"
          r="13"
          fill="#E9B77A"
          opacity="0.9"
        />


        {/* Synthetic masked card number */}
        <text
          x="44"
          y="91"
          fontSize="15"
          letterSpacing="3"
          fill="#FFFFFF"
        >

          •••• •••• 2048

        </text>


        {/* Card branding */}
        <text
          x="44"
          y="117"
          fontSize="10"
          letterSpacing="1"
          fill="#DDD6F4"
        >

          CREDIT ANALYTICS

        </text>

      </g>


      {/* Decorative verification indicator */}
      <circle
        cx="246"
        cy="119"
        r="27"
        fill="#087F6D"
        stroke="#FFFFFF"
        strokeWidth="4"
      />

      <path
        d="M233 119 L242 128 L259 109"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

    </svg>
  )
}


// ============================================================
// HERO BANNER COMPONENT
// ============================================================

function HeroBanner() {

  return (
    <section className="w-full max-w-[1800px]
                        mx-auto px-3 sm:px-5 lg:px-6
                        pt-3 lg:pt-4">

      {/* Compact horizontal banner */}
      <div className="relative overflow-hidden
                      rounded-2xl
                      border border-white
                      bg-linear-to-r
                      from-[#F3EBE6]
                      via-[#F9F5F2]
                      to-[#E0F2EA]
                      px-4 sm:px-6 lg:px-8
                      py-3 lg:py-4">

        <div className="grid grid-cols-1
                        lg:grid-cols-[minmax(0,1fr)_250px]
                        items-center gap-3 lg:gap-6">


          {/* ============================================== */}
          {/* LEFT: HERO CONTENT                             */}
          {/* ============================================== */}

          <div className="min-w-0">

            {/* Product category */}
            <div className="flex items-center gap-1.5
                            text-brand-secondary">

              <ShieldCheck
                size={17}
                className="shrink-0"
              />

              <span className="text-[10px] sm:text-xs
                               font-semibold
                               tracking-wider uppercase">

                ML-Powered Credit Risk Analysis

              </span>

            </div>


            {/* Main heading */}
            <h1 className="mt-2
                           text-2xl sm:text-3xl
                           xl:text-4xl
                           font-display font-extrabold
                           text-brand-primary
                           leading-tight
                           tracking-tight">

              Make smarter credit decisions.

            </h1>


            {/* Compact description */}
            <p className="mt-1.5
                          text-xs sm:text-sm
                          lg:text-base
                          text-ink-secondary
                          leading-relaxed
                          max-w-3xl">

              Explore credit default risk using machine
              learning and historical financial behavior.

            </p>


            {/* Key product capabilities */}
            <div className="mt-3 flex flex-wrap
                            items-center
                            gap-x-5 gap-y-2">

              <div className="flex items-center gap-1.5">

                <CheckCircle2
                  size={15}
                  className="text-brand-secondary shrink-0"
                />

                <span className="text-xs font-medium
                                 text-ink-secondary">

                  23 Input Features

                </span>

              </div>


              <div className="flex items-center gap-1.5">

                <CheckCircle2
                  size={15}
                  className="text-brand-secondary shrink-0"
                />

                <span className="text-xs font-medium
                                 text-ink-secondary">

                  Real-time Prediction

                </span>

              </div>


              <div className="hidden sm:flex
                              items-center gap-1.5">

                <CheckCircle2
                  size={15}
                  className="text-brand-secondary shrink-0"
                />

                <span className="text-xs font-medium
                                 text-ink-secondary">

                  Six-Month Financial Analysis

                </span>

              </div>

            </div>

          </div>


          {/* ============================================== */}
          {/* RIGHT: CREDIT CARD ILLUSTRATION                */}
          {/* ============================================== */}

          {/* Hide illustration on smaller screens to
              maximize available dashboard space. */}

          <div className="hidden lg:flex
                          items-center justify-center
                          max-h-[135px]">

            <CreditCardIllustration />

          </div>

        </div>

      </div>

    </section>
  )
}

export default HeroBanner
