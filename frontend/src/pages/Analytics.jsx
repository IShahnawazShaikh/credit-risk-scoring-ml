
import {
  Database,
  ShieldCheck,
  Layers,
  Activity,
  Wallet,
  Users,
  ChartNoAxesCombined,
  ChartColumn,
  TrendingUp,
  Info
} from 'lucide-react'

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine
} from 'recharts'

import analytics from '../data/datasetAnalytics.json'


// ==========================================================
// CHART THEME CONFIGURATION
// ==========================================================

const COLORS = {
  primary: '#342568',
  secondary: '#087F6D',
  teal: '#009B80',
  coral: '#DC625A',
  purple: '#8070B5',
  grid: '#E8E4ED',
  text: '#625B75'
}

const DEFAULT_COLORS = [
  COLORS.teal,
  COLORS.coral
]


// ==========================================================
// FORMATTING UTILITIES
// ==========================================================

// Format numerical values with thousands separators.
function formatNumber(value) {

  return new Intl.NumberFormat('en-US').format(value)

}


// Format monetary values in New Taiwan Dollars.
function formatCurrency(value) {

  return new Intl.NumberFormat('en-TW', {
    style: 'currency',
    currency: 'TWD',
    maximumFractionDigits: 0
  }).format(value)

}


// Compact chart axis labels.
function formatCompactNumber(value) {

  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1
  }).format(value)

}


// ==========================================================
// REUSABLE KPI CARD
// ==========================================================

function StatCard({
  title,
  value,
  description,
  icon: Icon
}) {

  return (

    <div className="min-w-0 rounded-2xl
                    bg-white border border-white
                    shadow-panel p-4 sm:p-5">

      <div className="flex items-center
                      justify-between gap-2">

        <p className="text-sm font-medium
                      text-ink-secondary">

          {title}

        </p>

        <div className="rounded-xl
                        bg-surface-mint p-2.5">

          <Icon
            size={22}
            className="text-brand-secondary"
          />

        </div>

      </div>

      <p className="mt-3 text-2xl sm:text-3xl
                    font-extrabold text-ink-primary
                    tabular-nums break-words">

        {value}

      </p>

      <p className="mt-1 text-xs text-ink-secondary">

        {description}

      </p>

    </div>

  )

}


// ==========================================================
// REUSABLE CHART PANEL
// ==========================================================

function ChartPanel({
  title,
  description,
  icon: Icon,
  children,
  footer
}) {

  return (

    <section className="min-w-0 rounded-2xl
                        bg-white border border-white
                        shadow-panel p-4 sm:p-5">

      <div className="flex items-start gap-3 mb-4">

        <div className="rounded-lg
                        bg-surface-mint p-2">

          <Icon
            size={20}
            className="text-brand-secondary"
          />

        </div>

        <div className="min-w-0">

          <h2 className="text-base sm:text-lg
                         font-bold text-ink-primary">

            {title}

          </h2>

          <p className="mt-1 text-xs
                        text-ink-secondary">

            {description}

          </p>

        </div>

      </div>

      {children}

      {footer && (

        <div className="mt-4 pt-3
                        border-t border-surface-lavender
                        flex items-start gap-2">

          <Info
            size={15}
            className="shrink-0 text-brand-secondary"
          />

          <p className="text-xs leading-relaxed
                        text-ink-secondary">

            {footer}

          </p>

        </div>

      )}

    </section>

  )

}


// ==========================================================
// REUSABLE CHART TOOLTIP
// ==========================================================

function AnalyticsTooltip({
  active,
  payload,
  label,
  percentage = false,
  currency = false
}) {

  if (!active || !payload?.length) {

    return null

  }

  const row = payload[0]?.payload

  return (

    <div className="rounded-xl bg-white
                    border border-[#D8D3E3]
                    shadow-lg p-3 text-xs">

      {label !== undefined && (

        <p className="font-semibold
                      text-ink-primary mb-2">

          {label}

        </p>

      )}

      {payload.map((item, index) => (

        <div
          key={`${item.dataKey}-${index}`}
          className="flex items-center
                     justify-between gap-4 py-1"
        >

          <span
            style={{
              color: item.color || COLORS.primary
            }}
          >

            {item.name}

          </span>

          <span className="font-semibold
                           text-ink-primary">

            {percentage
              ? `${Number(item.value).toFixed(2)}%`
              : currency
                ? formatCurrency(item.value)
                : formatNumber(item.value)
            }

          </span>

        </div>

      ))}

      {row?.totalCustomers !== undefined && (

        <div className="mt-2 pt-2
                        border-t border-surface-lavender
                        space-y-1 text-ink-secondary">

          <p>
            Total records: {formatNumber(row.totalCustomers)}
          </p>

          <p>
            Defaults: {formatNumber(row.defaultCustomers)}
          </p>

        </div>

      )}

    </div>

  )

}


// ==========================================================
// DEFAULT DISTRIBUTION CHART
// ==========================================================

function DefaultDistribution({ data, totalRecords }) {

  return (

    <ChartPanel
      title="Default Distribution"
      description="Historical target class distribution"
      icon={Activity}
      footer="The target classes are imbalanced. Accuracy alone may not adequately represent model performance."
    >

      <div className="relative h-[240px]">

        <ResponsiveContainer width="100%" height="100%">

          <PieChart>

            <Pie
              data={data}
              dataKey="count"
              nameKey="name"
              innerRadius="57%"
              outerRadius="82%"
              paddingAngle={2}
              stroke="none"
            >

              {data.map((entry, index) => (

                <Cell
                  key={entry.name}
                  fill={
                    DEFAULT_COLORS[
                      index % DEFAULT_COLORS.length
                    ]
                  }
                />

              ))}

            </Pie>

            <Tooltip
              formatter={(value) => formatNumber(value)}
            />

          </PieChart>

        </ResponsiveContainer>

        {/* Display the total records inside the donut. */}
        <div className="absolute inset-0
                        flex flex-col items-center
                        justify-center pointer-events-none">

          <p className="text-2xl font-extrabold
                        text-ink-primary">

            {formatNumber(totalRecords)}

          </p>

          <p className="text-xs text-ink-secondary">

            Total Records

          </p>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-3">

        {data.map((entry, index) => (

          <div
            key={entry.name}
            className="rounded-xl bg-surface-main p-3"
          >

            <div className="flex items-center gap-2">

              <span
                className="w-2.5 h-2.5
                           rounded-full shrink-0"
                style={{
                  backgroundColor: DEFAULT_COLORS[index]
                }}
              />

              <p className="text-xs
                            text-ink-secondary">

                {entry.name}

              </p>

            </div>

            <p
              className="mt-2 text-xl
                         font-bold tabular-nums"
              style={{
                color: DEFAULT_COLORS[index]
              }}
            >

              {entry.percentage}%

            </p>

            <p className="mt-1 text-xs
                          text-ink-secondary">

              {formatNumber(entry.count)} records

            </p>

          </div>

        ))}

      </div>

    </ChartPanel>

  )

}


// ==========================================================
// DATA QUALITY SUMMARY
// ==========================================================

function DataQuality({ quality, statistics }) {

  const qualityItems = [

    {
      label: 'Original records',
      value: quality.originalRecords
    },

    {
      label: 'Cleaned records',
      value: quality.cleanedRecords
    },

    {
      label: 'Missing values',
      value: quality.missingValues
    },

    {
      label: 'Duplicates removed',
      value: quality.duplicatesRemoved
    },

    {
      label: 'Remaining duplicates',
      value: quality.remainingDuplicates
    },

    {
      label: 'Input features',
      value: quality.totalFeatures
    },

    {
      label: 'Target variables',
      value: quality.targetVariables
    }

  ]

  return (

    <ChartPanel
      title="Data Quality Summary"
      description="Dataset validation and cleaning results"
      icon={ShieldCheck}
      footer="Only exact full-row duplicates were removed. Feature-only duplicates were retained."
    >

      <div className="divide-y divide-surface-lavender">

        {qualityItems.map(item => (

          <div
            key={item.label}
            className="flex items-center
                       justify-between gap-3 py-3"
          >

            <span className="text-sm
                             text-ink-secondary">

              {item.label}

            </span>

            <span className="font-bold
                             text-brand-secondary
                             tabular-nums">

              {formatNumber(item.value)}

            </span>

          </div>

        ))}

      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">

        <div className="rounded-xl
                        bg-surface-mint p-3">

          <p className="text-xs text-ink-secondary">

            Average Credit Limit

          </p>

          <p className="mt-1 text-lg font-bold
                        text-ink-primary break-words">

            {formatCurrency(
              statistics.averageCreditLimit
            )}

          </p>

        </div>

        <div className="rounded-xl
                        bg-surface-lavender p-3">

          <p className="text-xs text-ink-secondary">

            Average Age

          </p>

          <p className="mt-1 text-lg font-bold
                        text-ink-primary">

            {statistics.averageAge} years

          </p>

        </div>

      </div>

    </ChartPanel>

  )

}


// ==========================================================
// CREDIT LIMIT DISTRIBUTION
// ==========================================================

function CreditLimitChart({ data }) {

  return (

    <ChartPanel
      title="Credit Limit Distribution"
      description="Number of records across credit limit ranges"
      icon={Wallet}
      footer="All credit limit ranges are expressed in New Taiwan Dollars (TWD)."
    >

      <div className="h-[280px] w-full min-w-0">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart
            data={data}
            margin={{
              top: 10,
              right: 8,
              bottom: 5,
              left: 0
            }}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              stroke={COLORS.grid}
              vertical={false}
            />

            <XAxis
              dataKey="range"
              tick={{ fontSize: 10 }}
              tickLine={false}
              interval={0}
              angle={-20}
              textAnchor="end"
              height={50}
            />

            <YAxis
              width={42}
              tick={{ fontSize: 11 }}
              tickFormatter={formatCompactNumber}
              allowDecimals={false}
            />

            <Tooltip
              content={<AnalyticsTooltip />}
            />

            <Bar
              dataKey="count"
              name="Records"
              fill={COLORS.teal}
              radius={[5, 5, 0, 0]}
              maxBarSize={48}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </ChartPanel>

  )

}


// ==========================================================
// AGE GROUP DEFAULT ANALYSIS
// ==========================================================

function AgeGroupChart({ data, overallDefaultRate }) {

  return (

    <ChartPanel
      title="Age Group Default Analysis"
      description="Historical default rate across age groups"
      icon={Users}
      footer="These are descriptive historical statistics. Age groups with fewer records may have unstable default rates."
    >

      <div className="h-[280px] w-full min-w-0">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart
            data={data}
            margin={{
              top: 10,
              right: 8,
              bottom: 5,
              left: 0
            }}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              stroke={COLORS.grid}
              vertical={false}
            />

            <XAxis
              dataKey="ageGroup"
              tick={{ fontSize: 10 }}
              tickLine={false}
              interval={0}
              angle={-20}
              textAnchor="end"
              height={50}
            />

            <YAxis
              width={42}
              domain={[0, 100]}
              tickFormatter={value => `${value}%`}
              tick={{ fontSize: 11 }}
            />

            <Tooltip
              content={
                <AnalyticsTooltip percentage />
              }
            />

            {/* Overall dataset default rate benchmark. */}
            <ReferenceLine
              y={overallDefaultRate}
              stroke={COLORS.coral}
              strokeDasharray="5 5"
            />

            <Bar
              dataKey="defaultRate"
              name="Default Rate"
              fill={COLORS.purple}
              radius={[5, 5, 0, 0]}
              maxBarSize={45}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

      <div className="flex items-center gap-2
                      text-xs text-ink-secondary">

        <span className="w-5 border-t-2
                         border-dashed border-[#DC625A]" />

        Overall default rate: {overallDefaultRate}%

      </div>

    </ChartPanel>

  )

}


// ==========================================================
// REPAYMENT BEHAVIOR ANALYSIS
// ==========================================================

function RepaymentChart({ data }) {

  return (

    <ChartPanel
      title="Repayment Behavior"
      description="Default rates by latest repayment status"
      icon={Activity}
      footer="Repayment delay groups are based on pay_0, the latest recorded repayment status."
    >

      <div className="h-[300px] w-full min-w-0">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart
            data={data}
            layout="vertical"
            margin={{
              top: 10,
              right: 15,
              bottom: 10,
              left: 0
            }}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              stroke={COLORS.grid}
              horizontal={false}
            />

            <XAxis
              type="number"
              domain={[0, 100]}
              tickFormatter={value => `${value}%`}
              tick={{ fontSize: 11 }}
            />

            <YAxis
              type="category"
              dataKey="repaymentStatus"
              width={115}
              tick={{ fontSize: 10 }}
              tickLine={false}
            />

            <Tooltip
              content={
                <AnalyticsTooltip percentage />
              }
            />

            <Bar
              dataKey="defaultRate"
              name="Default Rate"
              radius={[0, 5, 5, 0]}
              maxBarSize={32}
            >

              {data.map((entry, index) => (

                <Cell
                  key={entry.repaymentStatus}
                  fill={
                    index === 0
                      ? COLORS.teal
                      : COLORS.coral
                  }
                />

              ))}

            </Bar>

          </BarChart>

        </ResponsiveContainer>

      </div>

    </ChartPanel>

  )

}


// ==========================================================
// MONTHLY FINANCIAL TRENDS
// ==========================================================

function MonthlyFinancialChart({ data }) {

  return (

    <ChartPanel
      title="Monthly Financial Trends"
      description="Average historical bills and payments"
      icon={TrendingUp}
      footer="M6 represents the oldest recorded month and M1 represents the latest recorded month."
    >

      <div className="h-[300px] w-full min-w-0">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart
            data={data}
            margin={{
              top: 10,
              right: 15,
              bottom: 5,
              left: 0
            }}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              stroke={COLORS.grid}
              vertical={false}
            />

            <XAxis
              dataKey="month"
              tick={{ fontSize: 11 }}
              tickLine={false}
            />

            <YAxis
              width={45}
              tickFormatter={formatCompactNumber}
              tick={{ fontSize: 11 }}
            />

            <Tooltip
              content={
                <AnalyticsTooltip currency />
              }
            />

            <Legend
              wrapperStyle={{ fontSize: 12 }}
            />

            <Line
              type="linear"
              dataKey="averageBill"
              name="Average Bill"
              stroke={COLORS.primary}
              strokeWidth={3}
              dot={{ r: 4 }}
            />

            <Line
              type="linear"
              dataKey="averagePayment"
              name="Average Payment"
              stroke={COLORS.teal}
              strokeWidth={3}
              dot={{ r: 4 }}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </ChartPanel>

  )

}


// ==========================================================
// FEATURE CORRELATION ANALYSIS
// ==========================================================

function CorrelationChart({ data }) {

  // Display the 10 strongest absolute correlations.
  // The Python script has already sorted these values.
  const topFeatures = data.slice(0, 10)

  return (

    <ChartPanel
      title="Feature Correlation Analysis"
      description="Top 10 absolute Pearson correlations with the default target"
      icon={ChartNoAxesCombined}
      footer="Correlation measures linear association, not causation or model feature importance. Nominal demographic codes are excluded."
    >

      <div className="h-[360px] w-full min-w-0">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart
            data={topFeatures}
            layout="vertical"
            margin={{
              top: 10,
              right: 20,
              bottom: 10,
              left: 5
            }}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              stroke={COLORS.grid}
              horizontal={false}
            />

            <XAxis
              type="number"
              domain={[-1, 1]}
              ticks={[-1, -0.5, 0, 0.5, 1]}
              tick={{ fontSize: 11 }}
            />

            <YAxis
              type="category"
              dataKey="feature"
              width={85}
              tick={{ fontSize: 11 }}
              tickLine={false}
            />

            <ReferenceLine
              x={0}
              stroke={COLORS.text}
            />

            <Tooltip
              content={<AnalyticsTooltip />}
            />

            <Bar
              dataKey="correlation"
              name="Pearson Correlation"
              maxBarSize={25}
            >

              {topFeatures.map(entry => (

                <Cell
                  key={entry.feature}
                  fill={
                    entry.correlation >= 0
                      ? COLORS.teal
                      : COLORS.coral
                  }
                />

              ))}

            </Bar>

          </BarChart>

        </ResponsiveContainer>

      </div>

      <div className="flex flex-wrap
                      items-center gap-4 text-xs
                      text-ink-secondary">

        <div className="flex items-center gap-2">

          <span className="w-3 h-3 rounded
                           bg-[#009B80]" />

          Positive correlation

        </div>

        <div className="flex items-center gap-2">

          <span className="w-3 h-3 rounded
                           bg-[#DC625A]" />

          Negative correlation

        </div>

      </div>

    </ChartPanel>

  )

}


// ==========================================================
// MAIN ANALYTICS PAGE
// ==========================================================

function Analytics() {

  // Extract generated dataset statistics.
  // No backend API request is required.
  const {
    dataset,
    dataQuality,
    summaryStatistics,
    defaultDistribution,
    creditLimitDistribution,
    ageGroupAnalysis,
    repaymentAnalysis,
    monthlyFinancialTrends,
    featureCorrelations
  } = analytics


  return (

    <main className="w-full max-w-[1800px]
                     mx-auto px-3 sm:px-5 lg:px-6
                     py-4 lg:py-5 space-y-4">


      {/* ================================================== */}
      {/* PAGE HERO                                          */}
      {/* ================================================== */}

      <section className="rounded-2xl
                          border border-white
                          bg-linear-to-r
                          from-[#F3EBE6]
                          via-[#F9F5F2]
                          to-[#E0F2EA]
                          p-5 sm:p-6 lg:p-7">

        <div className="flex items-center gap-2
                        text-brand-secondary">

          <ChartNoAxesCombined size={20} />

          <span className="text-sm font-semibold">

            Exploratory Data Analysis

          </span>

        </div>

        <h1 className="mt-2 text-2xl sm:text-3xl
                       lg:text-4xl font-extrabold
                       text-brand-primary">

          Dataset Analytics

        </h1>

        <p className="mt-2 text-sm sm:text-base
                      text-ink-secondary max-w-3xl
                      leading-relaxed">

          Explore historical customer credit behavior,
          repayment patterns, financial distributions
          and statistical relationships within the
          credit risk dataset.

        </p>

        <div className="mt-4 flex flex-wrap gap-2">

          <span className="rounded-full bg-white/80
                           px-3 py-1.5 text-xs
                           font-medium text-brand-primary">

            UCI Machine Learning Repository

          </span>

          <span className="rounded-full bg-white/80
                           px-3 py-1.5 text-xs
                           font-medium text-brand-primary">

            Historical Taiwan Dataset · 2005

          </span>

        </div>

      </section>


      {/* ================================================== */}
      {/* DATASET KPI CARDS                                  */}
      {/* ================================================== */}

      <div className="grid grid-cols-2
                      lg:grid-cols-4 gap-3">

        <StatCard
          title="Original Records"
          value={formatNumber(
            dataQuality.originalRecords
          )}
          description="Before data cleaning"
          icon={Database}
        />

        <StatCard
          title="Cleaned Records"
          value={formatNumber(
            dataQuality.cleanedRecords
          )}
          description="After duplicate removal"
          icon={ShieldCheck}
        />

        <StatCard
          title="Input Features"
          value={dataQuality.totalFeatures}
          description="Model input variables"
          icon={Layers}
        />

        <StatCard
          title="Default Rate"
          value={`${summaryStatistics.defaultRate}%`}
          description="Historical observed default rate"
          icon={Activity}
        />

      </div>


      {/* ================================================== */}
      {/* DEFAULT DISTRIBUTION AND DATA QUALITY               */}
      {/* ================================================== */}

      <div className="grid grid-cols-1
                      lg:grid-cols-2 gap-4">

        <DefaultDistribution
          data={defaultDistribution}
          totalRecords={dataQuality.cleanedRecords}
        />

        <DataQuality
          quality={dataQuality}
          statistics={summaryStatistics}
        />

      </div>


      {/* ================================================== */}
      {/* CREDIT LIMIT AND AGE GROUP ANALYSIS                 */}
      {/* ================================================== */}

      <div className="grid grid-cols-1
                      lg:grid-cols-2 gap-4">

        <CreditLimitChart
          data={creditLimitDistribution}
        />

        <AgeGroupChart
          data={ageGroupAnalysis}
          overallDefaultRate={
            summaryStatistics.defaultRate
          }
        />

      </div>


      {/* ================================================== */}
      {/* REPAYMENT AND MONTHLY FINANCIAL ANALYSIS             */}
      {/* ================================================== */}

      <div className="grid grid-cols-1
                      lg:grid-cols-2 gap-4">

        <RepaymentChart
          data={repaymentAnalysis}
        />

        <MonthlyFinancialChart
          data={monthlyFinancialTrends}
        />

      </div>


      {/* ================================================== */}
      {/* FEATURE CORRELATION ANALYSIS                        */}
      {/* ================================================== */}

      <CorrelationChart
        data={featureCorrelations}
      />


      {/* ================================================== */}
      {/* DATASET SOURCE AND LIMITATIONS                      */}
      {/* ================================================== */}

      <section className="rounded-2xl
                          bg-white shadow-panel
                          border border-white
                          p-4 sm:p-5">

        <div className="flex items-center gap-2">

          <Info
            size={20}
            className="text-brand-secondary"
          />

          <h2 className="font-bold text-ink-primary">

            Dataset Source and Limitations

          </h2>

        </div>

        <p className="mt-3 text-sm
                      text-ink-secondary leading-relaxed">

          {dataset.name} is a historical dataset
          from the {dataset.source}. The analytics
          shown here are calculated from the complete
          cleaned dataset, not exclusively from the
          model training or test partition.

        </p>

        <p className="mt-2 text-sm
                      text-ink-secondary leading-relaxed">

          This project is intended for educational
          and machine learning demonstration purposes.
          Historical statistical relationships should
          not be treated as current lending policies
          or evidence of causal relationships.

        </p>

        <a
          href="https://archive.ics.uci.edu/dataset/350/default+of+credit+card+clients"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center
                     gap-2 mt-4 text-sm font-semibold
                     text-brand-secondary
                     hover:underline"
        >

          View Original Dataset

        </a>

      </section>

    </main>

  )

}

export default Analytics
