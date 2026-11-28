
import {
  Target,
  ShieldCheck,
  ShieldAlert,
  LoaderCircle,
  Check,
  Pencil
} from 'lucide-react'

import RiskGauge from './RiskGauge'


function PredictionResult({
  result,
  loading,
  onEditInputs
}) {

  // ========================================================
  // EXTRACT BACKEND PREDICTION
  // ========================================================

  // Use the actual classification returned by FastAPI.
  const isDefault = result?.prediction === 1

  // Select the appropriate classification icon.
  const ResultIcon = isDefault
    ? ShieldAlert
    : ShieldCheck


  // ========================================================
  // RENDER PREDICTION RESULT
  // ========================================================

  return (
    <section
      className="min-w-0 @container"
      aria-busy={loading}
    >

      {/* ================================================== */}
      {/* SECTION HEADING                                    */}
      {/* ================================================== */}

      <div className="flex items-center
                      justify-between flex-wrap
                      gap-2 mb-3">

        <div className="flex items-center gap-2">

          <Target
            size={25}
            className="text-brand-secondary shrink-0"
          />

          <h2 className="text-lg sm:text-xl
                         font-bold text-ink-primary">

            Assessment Result

          </h2>

        </div>


        {/* ================================================ */}
        {/* SUCCESS INDICATOR AND EDIT INPUTS BUTTON          */}
        {/* ================================================ */}

        {result && !loading && (

          <div className="flex items-center
                          flex-wrap gap-2">

            {/* Assessment completed indicator */}
            <div className="flex items-center gap-1.5
                            rounded-full bg-emerald-50
                            px-2.5 py-1.5
                            text-xs font-medium
                            text-brand-secondary">

              <Check size={14} />

              Assessment completed

            </div>


            {/* Return to the existing assessment form */}
            <button
              type="button"
              onClick={onEditInputs}
              className="flex items-center gap-1.5
                         rounded-lg
                         border border-[#D8D3E3]
                         px-3 py-1.5
                         text-xs font-semibold
                         text-brand-primary
                         hover:bg-surface-lavender
                         focus-visible:outline-2
                         focus-visible:outline-brand-primary
                         transition-colors"
            >

              <Pencil size={14} />

              Edit Inputs

            </button>

          </div>

        )}

      </div>


      {/* ================================================== */}
      {/* LOADING STATE                                      */}
      {/* ================================================== */}

      {loading ? (

        <div
          role="status"
          className="min-h-[220px]
                     rounded-2xl bg-surface-lavender/50
                     flex flex-col items-center
                     justify-center text-center p-5"
        >

          <LoaderCircle
            size={38}
            className="animate-spin
                       text-brand-secondary mb-3"
          />

          <h3 className="font-semibold text-ink-primary">

            Assessing Credit Risk

          </h3>

          <p className="mt-2 text-sm text-ink-secondary">

            Analyzing customer financial information...

          </p>

        </div>


      /* ==================================================== */
      /* EMPTY STATE                                          */
      /* ==================================================== */

      ) : !result ? (

        <div className="min-h-[220px]
                        rounded-2xl bg-surface-main
                        flex flex-col items-center
                        justify-center text-center p-5">

          <ShieldCheck
            size={48}
            strokeWidth={1.2}
            className="text-brand-secondary/40 mb-3"
          />

          <h3 className="font-semibold text-ink-primary">

            Awaiting Assessment

          </h3>

          <p className="mt-2 text-sm text-ink-secondary
                        max-w-sm leading-relaxed">

            Complete the customer information and
            financial history to estimate default risk.

          </p>

        </div>


      /* ==================================================== */
      /* SUCCESSFUL PREDICTION                                */
      /* ==================================================== */

      ) : (

        <div
          role="status"
          className={`
            rounded-2xl p-3 sm:p-4
            transition-colors duration-300

            ${isDefault
              ? 'bg-red-50'
              : 'bg-[#ECF9F3]'
            }
          `}
        >

          {/*
            Container-based responsive layout.

            Wide container:
            Gauge and classification side by side.

            Narrow container:
            Gauge and classification stacked vertically.
          */}
          <div className="grid grid-cols-1
                          @min-[440px]:grid-cols-2
                          items-center gap-3 sm:gap-4">


            {/* ============================================ */}
            {/* LEFT: DEFAULT PROBABILITY GAUGE              */}
            {/* ============================================ */}

            <div className="min-w-0">

              <RiskGauge
                probability={result.default_probability}
                isDefault={isDefault}
              />

            </div>


            {/* ============================================ */}
            {/* RIGHT: CLASSIFICATION DETAILS                */}
            {/* ============================================ */}

            <div className="min-w-0
                            @min-[440px]:border-l
                            @min-[440px]:border-[#D8D3E3]
                            @min-[440px]:pl-4">


              {/* Predicted classification */}
              <div className={`
                flex items-center gap-3
                rounded-xl p-3 sm:p-4

                ${isDefault
                  ? 'bg-red-100 text-red-700'
                  : 'bg-emerald-100 text-brand-secondary'
                }
              `}>

                <ResultIcon
                  size={38}
                  strokeWidth={1.8}
                  className="shrink-0"
                />

                <div className="min-w-0">

                  <p className="text-xs sm:text-sm
                                font-semibold">

                    Predicted:

                  </p>

                  <h3 className="mt-1
                                 text-xl 2xl:text-3xl
                                 font-extrabold
                                 leading-tight">

                    {isDefault
                      ? 'Default'
                      : 'No Default'
                    }

                  </h3>

                </div>

              </div>


              {/* Classification threshold */}
              <div className="mt-3 pt-3
                              border-t border-[#D8D3E3]
                              flex items-center
                              justify-between gap-2">

                <span className="text-xs sm:text-sm
                                 text-ink-secondary">

                  Classification Threshold

                </span>

                <span className="text-lg font-bold
                                 text-ink-primary
                                 tabular-nums">

                  {Number(
                    (result.threshold * 100).toFixed(2)
                  )}%

                </span>

              </div>

            </div>

          </div>

        </div>

      )}

    </section>
  )
}

export default PredictionResult
