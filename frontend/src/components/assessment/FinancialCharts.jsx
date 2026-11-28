
import { useId } from 'react'

import {
  ChartNoAxesColumnIncreasing,
  TrendingUp,
  Info
} from 'lucide-react'

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine
} from 'recharts'


// ============================================================
// FORMAT CURRENCY
// ============================================================

function formatCurrency(amount) {

  return new Intl.NumberFormat('en-TW', {
    style: 'currency',
    currency: 'TWD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount)

}


// ============================================================
// FORMAT CHART AXIS VALUES
// ============================================================

// Examples:
// 5000    -> 5k
// 19500   -> 19.5k
// 1000000 -> 1M
// -5000   -> -5k
//
// Compact values prevent unnecessary chart axis spacing.

function formatAxisValue(value) {

  const absoluteValue = Math.abs(value)

  if (absoluteValue >= 1000000) {

    return `${Number((value / 1000000).toFixed(1))}M`

  }

  if (absoluteValue >= 1000) {

    return `${Number((value / 1000).toFixed(1))}k`

  }

  return value.toString()

}


// ============================================================
// CUSTOM CHART TOOLTIP
// ============================================================

function FinancialTooltip({ active, payload, label }) {

  // Recharts provides these properties automatically.
  if (!active || !payload?.length) {
    return null
  }

  return (
    <div className="rounded-xl bg-white
                    border border-[#D8D3E3]
                    shadow-lg px-3 py-2">

      <p className="text-xs text-ink-secondary mb-1">

        {label === 'M1'
          ? 'M1 — Most Recent Month'
          : `Historical Month ${label.slice(1)}`
        }

      </p>

      {payload.map(item => (

        <div
          key={item.dataKey}
          className="flex items-center gap-2"
        >

          <span className="text-xs text-ink-secondary">

            {item.name}:

          </span>

          <span className="text-sm font-bold
                           text-ink-primary">

            {formatCurrency(item.value)}

          </span>

        </div>

      ))}

    </div>
  )
}


// ============================================================
// REUSABLE CHART CARD
// ============================================================

function ChartCard({
  title,
  icon: Icon,
  latestLabel,
  latestValue,
  children
}) {

  return (
    <div className="min-w-0 rounded-xl
                    border border-[#D8D3E3]
                    bg-linear-to-br
                    from-white to-[#F8FBFA]
                    p-3 sm:p-4">

      {/* Chart heading */}
      <div className="flex items-center gap-2 mb-3">

        <Icon
          size={22}
          className="text-brand-secondary shrink-0"
        />

        <h3 className="text-sm sm:text-base
                       font-bold text-ink-primary">

          {title}

        </h3>

      </div>


      {/* Responsive chart container */}
      <div className="w-full min-w-0
                      h-[190px] sm:h-[200px]
                      xl:h-[180px] 2xl:h-[200px]">

        {children}

      </div>


      {/* Latest financial value */}
      <div className="mt-3 pt-3
                      border-t border-[#E8E4ED]">

        <p className="text-xs
                      text-ink-secondary">

          {latestLabel}

        </p>

        <p className="mt-1 text-lg
                      font-bold text-ink-primary
                      tabular-nums break-words">

          {formatCurrency(latestValue)}

        </p>

      </div>

    </div>
  )
}


// ============================================================
// FINANCIAL CHARTS COMPONENT
// ============================================================

function FinancialCharts({ assessmentData }) {

  // Generate unique SVG gradient IDs to avoid conflicts
  // if multiple chart components are rendered.
  const chartId = useId()

  const billGradientId = `${chartId}-bill`
  const paymentGradientId = `${chartId}-payment`


  // Display charts only after successful prediction.
  if (!assessmentData) {
    return null
  }


  // ========================================================
  // PREPARE CHRONOLOGICAL CHART DATA
  // ========================================================

  // Dataset convention:
  // M1 = Most recent month
  // M6 = Oldest month
  //
  // Charts display oldest to newest:
  // M6 -> M5 -> M4 -> M3 -> M2 -> M1
  //
  // This makes financial trends easier to understand.

  const chartData = Array.from(
    { length: 6 },
    (_, index) => {

      const month = 6 - index

      return {
        month: `M${month}`,

        billAmount: Number(
          assessmentData[`bill_amt${month}`]
        ),

        paymentAmount: Number(
          assessmentData[`pay_amt${month}`]
        )
      }

    }
  )


  // Extract the latest financial values.
  const latestBillAmount = Number(
    assessmentData.bill_amt1
  )

  const latestPaymentAmount = Number(
    assessmentData.pay_amt1
  )


  // ========================================================
  // RENDER FINANCIAL CHARTS
  // ========================================================

  return (
    <section className="min-w-0">

      {/*
        Mobile: Charts stacked vertically.
        Tablet and desktop: Charts side by side.
      */}
      <div className="grid grid-cols-1
                      md:grid-cols-2 gap-3">


        {/* ================================================== */}
        {/* BILL AMOUNT TREND                                  */}
        {/* ================================================== */}

        <ChartCard
          title="Bill Amount Trend"
          icon={ChartNoAxesColumnIncreasing}
          latestLabel="Latest Bill Amount"
          latestValue={latestBillAmount}
        >

          <ResponsiveContainer
            width="100%"
            height="100%"
          >

            <BarChart
              data={chartData}
              margin={{
                top: 8,
                right: 5,
                left: 0,
                bottom: 0
              }}
              barCategoryGap="20%"
            >

              {/* Gradient fill for bill amount bars */}
              <defs>

                <linearGradient
                  id={billGradientId}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >

                  <stop
                    offset="0%"
                    stopColor="#24B494"
                    stopOpacity={0.95}
                  />

                  <stop
                    offset="100%"
                    stopColor="#BCEBDD"
                    stopOpacity={0.85}
                  />

                </linearGradient>

              </defs>


              {/* Horizontal chart grid lines */}
              <CartesianGrid
                strokeDasharray="4 4"
                stroke="#E2DDE9"
                vertical={false}
              />


              {/* Historical month labels */}
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tickMargin={8}
                tick={{
                  fontSize: 11,
                  fill: '#625B75'
                }}
              />


              {/* Bill amount axis */}
              {/* Negative statement balances are supported. */}
              <YAxis
                width={42}
                axisLine={false}
                tickLine={false}
                tickCount={5}
                domain={[
                  dataMin => Math.min(0, dataMin),
                  dataMax => Math.max(0, dataMax) || 1
                ]}
                tickFormatter={formatAxisValue}
                tick={{
                  fontSize: 10,
                  fill: '#625B75'
                }}
              />


              {/* Zero reference line for negative balances */}
              <ReferenceLine
                y={0}
                stroke="#C8C3D3"
              />


              {/* Interactive tooltip */}
              <Tooltip
                content={<FinancialTooltip />}
                cursor={{
                  fill: '#E0F2EA',
                  opacity: 0.4
                }}
              />


              {/* Actual customer bill amounts */}
              <Bar
                dataKey="billAmount"
                name="Bill Amount"
                fill={`url(#${billGradientId})`}
                radius={[5, 5, 0, 0]}
                maxBarSize={48}
                animationDuration={700}
              />

            </BarChart>

          </ResponsiveContainer>

        </ChartCard>


        {/* ================================================== */}
        {/* PAYMENT AMOUNT TREND                               */}
        {/* ================================================== */}

        <ChartCard
          title="Payment Amount Trend"
          icon={TrendingUp}
          latestLabel="Latest Payment Amount"
          latestValue={latestPaymentAmount}
        >

          <ResponsiveContainer
            width="100%"
            height="100%"
          >

            <AreaChart
              data={chartData}
              margin={{
                top: 8,
                right: 8,
                left: 0,
                bottom: 0
              }}
            >

              {/* Gradient fill below the payment line */}
              <defs>

                <linearGradient
                  id={paymentGradientId}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >

                  <stop
                    offset="0%"
                    stopColor="#009B80"
                    stopOpacity={0.28}
                  />

                  <stop
                    offset="100%"
                    stopColor="#009B80"
                    stopOpacity={0.02}
                  />

                </linearGradient>

              </defs>


              <CartesianGrid
                strokeDasharray="4 4"
                stroke="#E2DDE9"
                vertical={false}
              />


              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tickMargin={8}
                tick={{
                  fontSize: 11,
                  fill: '#625B75'
                }}
              />


              {/* Payment amounts cannot be negative. */}
              <YAxis
                width={42}
                axisLine={false}
                tickLine={false}
                tickCount={5}
                domain={[
                  0,
                  dataMax => Math.max(1, dataMax * 1.1)
                ]}
                tickFormatter={formatAxisValue}
                tick={{
                  fontSize: 10,
                  fill: '#625B75'
                }}
              />


              <Tooltip
                content={<FinancialTooltip />}
              />


              {/* Actual customer payment amounts */}
              <Area
                type="linear"
                dataKey="paymentAmount"
                name="Payment Amount"
                stroke="#009B80"
                strokeWidth={2.5}
                fill={`url(#${paymentGradientId})`}
                dot={{
                  r: 3,
                  fill: '#FFFFFF',
                  stroke: '#009B80',
                  strokeWidth: 2
                }}
                activeDot={{
                  r: 5,
                  fill: '#009B80',
                  stroke: '#FFFFFF',
                  strokeWidth: 2
                }}
                animationDuration={700}
              />

            </AreaChart>

          </ResponsiveContainer>

        </ChartCard>

      </div>


      {/* ==================================================== */}
      {/* MODEL DISCLAIMER                                     */}
      {/* ==================================================== */}

      <div className="mt-3 flex items-start
                      gap-2 px-1">

        <Info
          size={15}
          className="text-ink-secondary
                     shrink-0 mt-0.5"
        />

        <p className="text-xs italic
                      text-ink-secondary
                      leading-relaxed">

          Historical model estimate based on past
          financial behavior. Not a lending decision.

        </p>

      </div>

    </section>
  )
}

export default FinancialCharts
