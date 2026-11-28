
function RiskGauge({ probability, isDefault }) {

  // ========================================================
  // PREPARE GAUGE VALUES
  // ========================================================

  // Backend returns probability between 0 and 1.
  // Example: 0.2026 becomes 20.26%.
  const percentage = Math.min(
    100,
    Math.max(0, Number(probability) * 100)
  )

  // Gauge color depends on the backend classification,
  // not a separately hardcoded frontend threshold.
  const gaugeColor = isDefault
    ? '#DC554B'
    : '#009B80'


  // ========================================================
  // RENDER SEMICIRCULAR SVG GAUGE
  // ========================================================

  return (
    <div className="w-full min-w-0
                    max-w-[340px] mx-auto">

      <svg
        viewBox="0 0 340 210"
        className="w-full h-auto"
        role="img"
        aria-label={
          `Estimated default probability: ${percentage.toFixed(2)}%`
        }
      >

        {/* Background semicircle */}
        <path
          d="M 30 165 A 140 140 0 0 1 310 165"
          fill="none"
          stroke="#E2DFE9"
          strokeWidth="25"
          strokeLinecap="round"
        />


        {/* Dynamic probability indicator */}
        {percentage > 0 && (

          <path
            d="M 30 165 A 140 140 0 0 1 310 165"
            fill="none"
            stroke={gaugeColor}
            strokeWidth="25"
            strokeLinecap="round"

            // Normalize the complete arc to 100 units.
            pathLength="100"

            // Display only the predicted percentage.
            strokeDasharray={`${percentage} 100`}

            className="transition-all duration-700
                       ease-out motion-reduce:transition-none"
          />

        )}


        {/* Probability percentage */}
        <text
          x="170"
          y="140"
          textAnchor="middle"
          fontSize="45"
          fontWeight="800"
          fill="#190F36"
        >
          {percentage.toFixed(2)}%
        </text>


        {/* Probability description */}
        <text
          x="170"
          y="162"
          textAnchor="middle"
          fontSize="13"
          fill="#625B75"
        >
          Estimated Default Probability
        </text>


        {/* Minimum gauge value */}
        <text
          x="30"
          y="195"
          textAnchor="middle"
          fontSize="12"
          fill="#625B75"
        >
          0%
        </text>


        {/* Maximum gauge value */}
        <text
          x="310"
          y="195"
          textAnchor="middle"
          fontSize="12"
          fill="#625B75"
        >
          100%
        </text>

      </svg>

    </div>
  )
}

export default RiskGauge
