import { useState, useEffect, useRef } from 'react'

import {
  ShieldCheck,
  Zap,
  RotateCcw,
  FlaskConical,
  LoaderCircle,
  AlertCircle
} from 'lucide-react'

import HeroBanner from '../components/layout/HeroBanner'

import FinancialSummary from
  '../components/assessment/FinancialSummary'

import CustomerInformation from
  '../components/assessment/CustomerInformation'

import FinancialHistory from
  '../components/assessment/FinancialHistory'

import PredictionResult from
  '../components/assessment/PredictionResult'

import FinancialCharts from
  '../components/assessment/FinancialCharts'

import {
  INITIAL_ASSESSMENT_DATA,
  LOW_RISK_SAMPLE,
  HIGH_RISK_SAMPLE
} from '../constants/assessmentConstants'

import {
  buildPredictionPayload
} from '../utils/financialUtils'

import {
  predictCreditRisk
} from '../services/predictionService'

function Assessment() {

  const [formData, setFormData] = useState({
    ...INITIAL_ASSESSMENT_DATA
  })

  const [result, setResult] = useState(null)

  const [loading, setLoading] = useState(false)

  const [error, setError] = useState('')

  // The charts use the values submitted with the prediction.
  const [assessmentData, setAssessmentData] = useState(null)

  const assessmentFormRef = useRef(null)
  const assessmentResultsRef = useRef(null)

  useEffect(() => {

    if (!result || loading) return

    const resultsPanel = assessmentResultsRef.current

    if (!resultsPanel) return

    const position = resultsPanel.getBoundingClientRect()

    // Account for the sticky navigation bar.
    const navbarOffset = 96

    const shouldScroll =
      position.top < navbarOffset ||
      position.top > window.innerHeight - 180

    if (shouldScroll) {

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches

      resultsPanel.scrollIntoView({
        behavior: prefersReducedMotion
          ? 'instant'
          : 'smooth',
        block: 'start'
      })

    }

  }, [result, loading])

  const clearAssessment = () => {

    setResult(null)
    setAssessmentData(null)
    setError('')

  }

  const handleChange = (event) => {

    const { name, value } = event.target

    setFormData(previousData => ({
      ...previousData,
      [name]: value
    }))

    clearAssessment()

  }

  const loadSample = (sample) => {

    setFormData({ ...sample })

    clearAssessment()

  }

  const handleReset = () => {

    setFormData({
      ...INITIAL_ASSESSMENT_DATA
    })

    clearAssessment()

  }

  const handleEditInputs = () => {

    const formPanel = assessmentFormRef.current

    if (!formPanel) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    formPanel.scrollIntoView({
      behavior: prefersReducedMotion
        ? 'instant'
        : 'smooth',
      block: 'start'
    })

    const firstInput = formPanel.querySelector(
      'input:not(:disabled)'
    )

    firstInput?.focus({
      preventScroll: true
    })

  }

  const handleSubmit = async (event) => {

    event.preventDefault()

    if (loading) return

    setLoading(true)

    clearAssessment()

    try {

      const payload = buildPredictionPayload(formData)

      const predictionResponse = await predictCreditRisk(
        payload
      )

      setResult(predictionResponse)

      setAssessmentData({ ...payload })

    } catch (err) {

      if (err.response?.status === 422) {

        const details = err.response.data?.detail

        if (Array.isArray(details)) {

          const message = details.map(item => {

            const field = item.loc?.slice(1).join('.')

            return `${field || 'Input'}: ${item.msg}`

          }).join(' | ')

          setError(
            message || 'Invalid assessment data.'
          )

        } else {

          setError(
            'Please verify the assessment inputs.'
          )

        }

      } else if (
        err.code === 'ECONNABORTED' ||
        err.code === 'ETIMEDOUT'
      ) {

        setError(
          'The prediction request timed out. Please try again.'
        )

      } else if (err.response) {

        setError(
          'The prediction service encountered an error. ' +
          'Please try again.'
        )

      } else if (err.request) {

        setError(
          'Unable to connect to the prediction service. ' +
          'Please check backend availability.'
        )

      } else {

        setError(
          err.message || 'Unable to complete assessment.'
        )

      }

    } finally {

      setLoading(false)

    }

  }

  return (
    <>

      <HeroBanner />

      <main className="w-full max-w-[1800px] mx-auto
                       px-3 sm:px-5 lg:px-6
                       py-3 lg:py-4">

        <div className="grid grid-cols-1
                        xl:grid-cols-[minmax(0,43fr)_minmax(0,57fr)]
                        gap-3 lg:gap-4
                        items-start">

          <section
            ref={assessmentFormRef}
            id="assessment-form"
            aria-label="Credit risk assessment form"
            className="min-w-0 bg-white
                       rounded-2xl
                       border border-white
                       shadow-panel
                       p-3 sm:p-4 lg:p-5
                       scroll-mt-24"
          >

            <div className="flex items-center
                            gap-2 sm:gap-3 mb-4">

              <ShieldCheck
                className="w-6 h-6 sm:w-7 sm:h-7
                           shrink-0 text-brand-secondary"
              />

              <h2 className="text-lg sm:text-xl
                             font-bold text-ink-primary">

                Credit Risk Assessment

              </h2>

            </div>

            <div className="mb-4 rounded-xl
                            bg-surface-lavender/60
                            border border-surface-lavender
                            p-3">

              <div className="flex items-center gap-2
                              text-brand-primary">

                <FlaskConical size={17} />

                <h3 className="text-sm font-semibold">

                  Try a Sample Customer

                </h3>

              </div>

              <p className="text-xs text-ink-secondary
                            mt-1.5 mb-3">

                Load synthetic financial data to explore
                the prediction workflow.

              </p>

              <div className="grid grid-cols-1
                              sm:grid-cols-2 gap-2">

                <button
                  type="button"
                  disabled={loading}
                  onClick={() => loadSample(LOW_RISK_SAMPLE)}
                  className="rounded-lg px-3 py-2
                             bg-white border border-emerald-200
                             text-brand-secondary text-xs
                             font-semibold
                             hover:bg-emerald-50
                             disabled:opacity-50
                             transition"
                >

                  Regular Repayment

                </button>

                <button
                  type="button"
                  disabled={loading}
                  onClick={() => loadSample(HIGH_RISK_SAMPLE)}
                  className="rounded-lg px-3 py-2
                             bg-white border border-red-200
                             text-red-600 text-xs
                             font-semibold
                             hover:bg-red-50
                             disabled:opacity-50
                             transition"
                >

                  Overdue Repayment

                </button>

              </div>

            </div>

            <form onSubmit={handleSubmit}>

              <fieldset
                disabled={loading}
                className="min-w-0 disabled:opacity-70"
              >

                <CustomerInformation
                  formData={formData}
                  onChange={handleChange}
                />

                <FinancialHistory
                  formData={formData}
                  onChange={handleChange}
                />

              </fieldset>

              {error && (

                <div
                  role="alert"
                  className="mt-4 rounded-xl
                             bg-red-50 border border-red-200
                             p-3 flex items-start gap-3"
                >

                  <AlertCircle
                    size={20}
                    className="text-red-600 shrink-0"
                  />

                  <div className="min-w-0">

                    <h3 className="text-sm font-semibold
                                   text-red-700">

                      Assessment Failed

                    </h3>

                    <p className="mt-1 text-xs sm:text-sm
                                  text-red-700 break-words">

                      {error}

                    </p>

                  </div>

                </div>

              )}

              <div className="mt-4 flex flex-col
                              sm:flex-row gap-3">

                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 flex items-center
                             justify-center gap-2
                             rounded-xl px-4 py-3
                             bg-linear-to-r
                             from-brand-primary
                             to-[#51418B]
                             text-white font-semibold
                             shadow-md hover:shadow-lg
                             hover:opacity-95
                             disabled:opacity-60
                             transition-all"
                >

                  {loading ? (

                    <>

                      <LoaderCircle
                        size={19}
                        className="animate-spin"
                      />

                      Assessing Risk...

                    </>

                  ) : (

                    <>

                      <Zap size={19} />

                      Assess Credit Risk

                    </>

                  )}

                </button>

                <button
                  type="button"
                  disabled={loading}
                  onClick={handleReset}
                  className="flex items-center
                             justify-center gap-2
                             rounded-xl border
                             border-[#D8D3E3]
                             px-5 py-3
                             text-brand-primary
                             font-semibold text-sm
                             hover:bg-surface-lavender
                             disabled:opacity-50
                             transition"
                >

                  <RotateCcw size={17} />

                  Reset

                </button>

              </div>

            </form>

          </section>

          <section
            ref={assessmentResultsRef}
            id="assessment-results"
            aria-label="Assessment results"
            className="min-w-0 bg-white
                       rounded-2xl
                       border border-white
                       shadow-panel
                       p-3 sm:p-4 lg:p-5
                       space-y-4
                       scroll-mt-24"
          >

            <PredictionResult
              result={result}
              loading={loading}
              onEditInputs={handleEditInputs}
            />

            <FinancialSummary
              assessmentData={assessmentData}
            />

            <FinancialCharts
              assessmentData={assessmentData}
            />

          </section>

        </div>

      </main>

    </>
  )
}

export default Assessment
