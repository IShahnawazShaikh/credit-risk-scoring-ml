import {
  Layers,
  Wallet,
  CreditCard,
  Banknote,
  Percent,
  Info
} from 'lucide-react'

function formatSummaryCurrency(amount) {

  return new Intl.NumberFormat('en-TW', {
    style: 'currency',
    currency: 'TWD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(amount)

}

function SummaryCard({
  title,
  value,
  icon: Icon,
  description
}) {

  return (
    <div className="min-w-0 rounded-xl
                    border border-[#D8D3E3]
                    bg-linear-to-br
                    from-white to-[#F2F9F6]
                    p-3
                    transition-all duration-200
                    hover:border-brand-secondary/40
                    hover:shadow-sm">

      <div className="flex items-center gap-2">

        <Icon
          size={21}
          className="text-brand-secondary shrink-0"
        />

        <span className="text-xs font-medium
                         text-ink-secondary leading-tight">

          {title}

        </span>

      </div>

      <div className="mt-2 flex items-center
                      gap-1.5 flex-wrap">

        <p className="text-base lg:text-lg
                      font-bold text-ink-primary
                      break-all tabular-nums">

          {value}

        </p>

        {description && (

          <span
            title={description}
            aria-label={description}
            tabIndex={0}
            className="text-ink-secondary
                       cursor-help shrink-0"
          >

            <Info size={14} />

          </span>

        )}

      </div>

    </div>
  )
}

function FinancialSummary({ assessmentData }) {

  if (!assessmentData) {
    return null
  }

  const creditLimit = Number(
    assessmentData.credit_limit
  )

  const latestBillAmount = Number(
    assessmentData.bill_amt1
  )

  const latestPaymentAmount = Number(
    assessmentData.pay_amt1
  )

  // A negative statement balance can represent a credit.

  const latestUtilization = creditLimit > 0
    ? (latestBillAmount / creditLimit) * 100
    : null

  const summaryItems = [

    {
      title: 'Credit Limit',
      value: formatSummaryCurrency(creditLimit),
      icon: Wallet
    },

    {
      title: 'Latest Bill Amount',
      value: formatSummaryCurrency(latestBillAmount),
      icon: CreditCard
    },

    {
      title: 'Latest Payment',
      value: formatSummaryCurrency(latestPaymentAmount),
      icon: Banknote
    },

    {
      title: 'Latest Utilization',
      value: latestUtilization !== null
        ? `${latestUtilization.toFixed(2)}%`
        : 'N/A',
      icon: Percent,
      description:
        'Latest statement balance divided by credit limit. ' +
        'This is a historical utilization proxy.'
    }

  ]

  return (
    <section className="min-w-0">

      <div className="flex items-center gap-2 mb-3">

        <Layers
          size={23}
          className="text-brand-secondary shrink-0"
        />

        <h3 className="text-base sm:text-lg
                       font-bold text-ink-primary">

          Financial Summary

        </h3>

      </div>

      <div className="grid grid-cols-2
                      md:grid-cols-4
                      xl:grid-cols-2
                      2xl:grid-cols-4
                      gap-2 sm:gap-3">

        {summaryItems.map(item => (

          <SummaryCard
            key={item.title}
            title={item.title}
            value={item.value}
            icon={item.icon}
            description={item.description}
          />

        ))}

      </div>

    </section>
  )
}

export default FinancialSummary
