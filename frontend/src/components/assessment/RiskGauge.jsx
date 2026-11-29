function RiskGauge({ probability, isDefault }) {

  const percentage = Math.min(
    100,
    Math.max(0, Number(probability) * 100)
  )

  const gaugeColor = isDefault
    ? '#DC554B'
    : '#009B80'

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

        <path
          d="M 30 165 A 140 140 0 0 1 310 165"
          fill="none"
          stroke="#E2DFE9"
          strokeWidth="25"
          strokeLinecap="round"
        />

        {percentage > 0 && (

          <path
            d="M 30 165 A 140 140 0 0 1 310 165"
            fill="none"
            stroke={gaugeColor}
            strokeWidth="25"
            strokeLinecap="round"

            pathLength="100"

            strokeDasharray={`${percentage} 100`}

            className="transition-all duration-700
                       ease-out motion-reduce:transition-none"
          />

        )}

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

        <text
          x="170"
          y="162"
          textAnchor="middle"
          fontSize="13"
          fill="#625B75"
        >
          Estimated Default Probability
        </text>

        <text
          x="30"
          y="195"
          textAnchor="middle"
          fontSize="12"
          fill="#625B75"
        >
          0%
        </text>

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
