
import {
  ChartNoAxesColumnIncreasing,
  CalendarDays,
  Info
} from 'lucide-react'

import {
  FINANCIAL_HISTORY_FIELDS,
  REPAYMENT_STATUS_OPTIONS
} from '../../constants/assessmentConstants'


function FinancialHistory({ formData, onChange }) {

  // ========================================================
  // COMMON FINANCIAL INPUT STYLING
  // ========================================================

  const inputClassName = `
    w-full min-w-0
    rounded-md
    border border-[#D8D3E3]
    bg-white
    px-2 py-1.5
    text-base sm:text-xs
    text-ink-primary
    outline-none
    transition-all duration-200
    focus:border-brand-secondary
    focus:ring-2
    focus:ring-emerald-100
    placeholder:text-gray-400
  `

  // Shared grid configuration for header and data rows.
  // This keeps all financial columns properly aligned.

  const financialGridClass = `
    grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.6fr)]
  `


  return (
    <section className="min-w-0 @container">

      {/* ================================================== */}
      {/* SECTION HEADING                                    */}
      {/* ================================================== */}

      <div className="flex items-center gap-2
                      rounded-lg
                      bg-linear-to-r
                      from-surface-mint
                      to-[#F1FAF6]
                      px-3 py-2
                      mb-2">

        <ChartNoAxesColumnIncreasing
          size={19}
          className="text-brand-secondary shrink-0"
        />

        <h3 className="text-sm font-bold
                       text-brand-secondary">

          Six-Month Financial History

        </h3>

      </div>


      <p className="text-[11px]
                    text-ink-secondary
                    mb-3">

        Enter historical statement balances, payments
        and repayment status. All amounts are in NT$.

      </p>


      {/* ================================================== */}
      {/* DESKTOP TABLE HEADER                               */}
      {/* ================================================== */}

      <div className={`
        hidden @min-[440px]:grid
        ${financialGridClass}
        gap-2
        items-center
        px-1 pb-2
        border-b border-[#E8E4ED]
        text-[11px] font-semibold
        text-ink-secondary
      `}>

        <span>Month</span>

        <span>Bill Amount</span>

        <span>Payment</span>

        <span>Repayment Status</span>

      </div>


      {/* ================================================== */}
      {/* SIX-MONTH FINANCIAL INPUT ROWS                     */}
      {/* ================================================== */}

      <div className="space-y-2
                      @min-[440px]:space-y-0">

        {FINANCIAL_HISTORY_FIELDS.map((month, index) => (

          <div
            key={month.bill}
            className={`
              grid grid-cols-2
              @min-[440px]:${''}
              @min-[440px]:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.6fr)]
              gap-2
              items-center
              rounded-lg
              border border-[#E8E4ED]
              bg-[#FAFCFB]
              p-2

              @min-[440px]:rounded-none
              @min-[440px]:border-0
              @min-[440px]:border-b
              @min-[440px]:bg-transparent
              @min-[440px]:px-1
              @min-[440px]:py-1.5
            `}
          >

            {/* ============================================ */}
            {/* MONTH LABEL                                  */}
            {/* ============================================ */}

            <div className="col-span-2
                            @min-[440px]:col-span-1
                            flex items-center gap-1">

              <CalendarDays
                size={13}
                className="text-brand-secondary shrink-0"
              />

              <span
                title={month.label}
                className="text-[11px]
                           font-medium
                           text-ink-secondary"
              >

                {index === 0
                  ? 'Latest'
                  : `M${index + 1}`
                }

              </span>

            </div>


            {/* ============================================ */}
            {/* BILL AMOUNT                                  */}
            {/* ============================================ */}

            <div className="min-w-0">

              <label
                htmlFor={month.bill}
                className="block mb-1
                           text-xs text-ink-secondary
                           @min-[440px]:sr-only"
              >

                {month.label} Bill Amount

              </label>

              <input
                id={month.bill}
                name={month.bill}
                type="number"
                value={formData[month.bill]}
                onChange={onChange}
                placeholder="0"
                step="any"
                required
                className={inputClassName}
              />

            </div>


            {/* ============================================ */}
            {/* PAYMENT AMOUNT                               */}
            {/* ============================================ */}

            <div className="min-w-0">

              <label
                htmlFor={month.payment}
                className="block mb-1
                           text-xs text-ink-secondary
                           @min-[440px]:sr-only"
              >

                {month.label} Payment

              </label>

              <input
                id={month.payment}
                name={month.payment}
                type="number"
                value={formData[month.payment]}
                onChange={onChange}
                placeholder="0"
                min={0}
                step="any"
                required
                className={inputClassName}
              />

            </div>


            {/* ============================================ */}
            {/* REPAYMENT STATUS                             */}
            {/* ============================================ */}

            <div className="min-w-0 col-span-2
                            @min-[440px]:col-span-1">

              <label
                htmlFor={month.status}
                className="block mb-1
                           text-xs text-ink-secondary
                           @min-[440px]:sr-only"
              >

                {month.label} Repayment Status

              </label>

              <select
                id={month.status}
                name={month.status}
                value={formData[month.status]}
                onChange={onChange}
                required
                className={inputClassName}
              >

                <option value="" disabled>

                  Select status

                </option>

                {REPAYMENT_STATUS_OPTIONS.map(option => (

                  <option
                    key={option.value}
                    value={option.value}
                  >

                    {option.label}

                  </option>

                ))}

              </select>

            </div>

          </div>

        ))}

      </div>


      {/* ================================================== */}
      {/* FINANCIAL DATA INFORMATION                         */}
      {/* ================================================== */}

      <div className="mt-2.5 flex items-start gap-1.5">

        <Info
          size={13}
          className="text-ink-secondary
                     shrink-0 mt-0.5"
        />

        <div className="text-[11px]
                        text-ink-secondary
                        leading-relaxed">

          <p>

            M1 represents the most recent month and
            M6 the oldest month.

          </p>

          <p className="mt-1">

            Negative bill amounts may represent credits.
            Payments must be non-negative.
            Repayment codes -2 and 0 use common
            dataset interpretations.

          </p>

        </div>

      </div>

    </section>
  )
}

export default FinancialHistory
