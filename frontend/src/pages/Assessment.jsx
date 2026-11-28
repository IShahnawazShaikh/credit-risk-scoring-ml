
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

  // ========================================================
  // STATE MANAGEMENT
  // ========================================================

  // State containing all 23 model input features.
  const [formData, setFormData] = useState({
    ...INITIAL_ASSESSMENT_DATA
  })

  // Stores the actual prediction API response.
  const [result, setResult] = useState(null)

  // Tracks whether an API request is in progress.
  const [loading, setLoading] = useState(false)

  // Stores validation or API error messages.
  const [error, setError] = useState('')

  // Stores the exact customer data used for prediction.
  // Financial charts and summary use this data.
  const [assessmentData, setAssessmentData] = useState(null)


  // ========================================================
  // DOM REFERENCES
  // ========================================================

  // References provide direct access to DOM elements
  // without triggering component re-renders.
  const assessmentFormRef = useRef(null)
  const assessmentResultsRef = useRef(null)


  // ========================================================
  // AUTOMATIC SCROLL TO ASSESSMENT RESULTS
  // ========================================================

  // Execute after React renders a successful prediction.
  useEffect(() => {

    if (!result || loading) return

    const resultsPanel = assessmentResultsRef.current

    if (!resultsPanel) return

    // Determine the position relative to the viewport.
    const position = resultsPanel.getBoundingClientRect()

    // Account for the sticky navigation bar.
    const navbarOffset = 96

    // Scroll only when the result heading is outside
    // the useful visible screen area.
    const shouldScroll =
      position.top < navbarOffset ||
      position.top > window.innerHeight - 180

    if (shouldScroll) {

      // Respect the user's reduced motion preference.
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


  // ========================================================
  // CLEAR PREVIOUS ASSESSMENT
  // ========================================================

  const clearAssessment = () => {

    setResult(null)
    setAssessmentData(null)
    setError('')

  }


  // ========================================================
  // HANDLE INPUT CHANGES
  // ========================================================

  const handleChange = (event) => {

    const { name, value } = event.target

    setFormData(previousData => ({
      ...previousData,
      [name]: value
    }))

    // Prevent displaying outdated prediction results.
    clearAssessment()

  }


  // ========================================================
  // LOAD SYNTHETIC CUSTOMER SAMPLE
  // ========================================================

  const loadSample = (sample) => {

    setFormData({ ...sample })

    // Clear results associated with the previous customer.
    clearAssessment()

  }


  // ========================================================
  // RESET ASSESSMENT
  // ========================================================

  const handleReset = () => {

    setFormData({
      ...INITIAL_ASSESSMENT_DATA
    })

    clearAssessment()

  }


  // ========================================================
  // RETURN TO ASSESSMENT FORM
  // ========================================================

  const handleEditInputs = () => {

    const formPanel = assessmentFormRef.current

    if (!formPanel) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    // Scroll back to the assessment form.
    formPanel.scrollIntoView({
      behavior: prefersReducedMotion
        ? 'instant'
        : 'smooth',
      block: 'start'
    })

    // Find and focus the first editable input.
    const firstInput = formPanel.querySelector(
      'input:not(:disabled)'
    )

    firstInput?.focus({
      preventScroll: true
    })

    // Do not clear the existing result here.
    // Results are cleared only when an input changes.

  }


  // ========================================================
  // SUBMIT CREDIT RISK ASSESSMENT
  // ========================================================

  const handleSubmit = async (event) => {

    event.preventDefault()

    // Prevent duplicate API requests.
    if (loading) return

    setLoading(true)

    clearAssessment()

    try {

      // STEP 1:
      // Validate and convert all 23 features into numbers.
      const payload = buildPredictionPayload(formData)


      // STEP 2:
      // Call the actual FastAPI prediction endpoint.
      const predictionResponse = await predictCreditRisk(
        payload
      )


      // STEP 3:
      // Store the actual model prediction.
      setResult(predictionResponse)


      // STEP 4:
      // Preserve the exact financial data sent to the model.
      setAssessmentData({ ...payload })


      // Automatic scrolling is handled by useEffect
      // after the updated result has been rendered.


    } catch (err) {

      // FastAPI/Pydantic validation errors.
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

        // API request timeout.
        setError(
          'The prediction request timed out. Please try again.'
        )

      } else if (err.response) {

        // Backend returned an unsuccessful HTTP response.
        setError(
          'The prediction service encountered an error. ' +
          'Please try again.'
        )

      } else if (err.request) {

        // Backend is unavailable or unreachable.
        setError(
          'Unable to connect to the prediction service. ' +
          'Please check backend availability.'
        )

      } else {

        // Frontend validation or unexpected errors.
        setError(
          err.message || 'Unable to complete assessment.'
        )

      }

    } finally {

      // Always stop the loading state.
      setLoading(false)

    }

  }


  // ========================================================
  // RENDER ASSESSMENT PAGE
  // ========================================================

  return (
    <>

      <HeroBanner />


      {/* Main dashboard container */}
      <main className="w-full max-w-[1800px] mx-auto
                       px-3 sm:px-5 lg:px-6
                       py-3 lg:py-4">

        {/*
          Desktop: 43% assessment and 57% results.
          Tablet and mobile: vertically stacked panels.
        */}
        <div className="grid grid-cols-1
                        xl:grid-cols-[minmax(0,43fr)_minmax(0,57fr)]
                        gap-3 lg:gap-4
                        items-start">


          {/* ============================================== */}
          {/* LEFT PANEL: ASSESSMENT FORM                    */}
          {/* ============================================== */}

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

            {/* Assessment heading */}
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


            {/* ========================================== */}
            {/* SYNTHETIC CUSTOMER SAMPLES                 */}
            {/* ========================================== */}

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


              {/* Equal-width sample buttons */}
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


            {/* ========================================== */}
            {/* MAIN ASSESSMENT FORM                       */}
            {/* ========================================== */}

            <form onSubmit={handleSubmit}>

              {/* Prevent input changes during prediction */}
              <fieldset
                disabled={loading}
                className="min-w-0 disabled:opacity-70"
              >

                {/* Customer demographic information */}
                <CustomerInformation
                  formData={formData}
                  onChange={handleChange}
                />


                {/* Six-month financial history */}
                <FinancialHistory
                  formData={formData}
                  onChange={handleChange}
                />

              </fieldset>


              {/* ======================================== */}
              {/* API AND VALIDATION ERRORS                */}
              {/* ======================================== */}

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


              {/* ======================================== */}
              {/* ASSESSMENT ACTION BUTTONS                */}
              {/* ======================================== */}

              <div className="mt-4 flex flex-col
                              sm:flex-row gap-3">

                {/* Submit assessment */}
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


                {/* Reset assessment */}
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


          {/* ============================================== */}
          {/* RIGHT PANEL: UNIFIED ASSESSMENT DASHBOARD      */}
          {/* ============================================== */}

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

            {/* SECTION 1: Prediction result and risk gauge */}
            <PredictionResult
              result={result}
              loading={loading}
              onEditInputs={handleEditInputs}
            />


            {/* SECTION 2: Dynamic financial summary */}
            <FinancialSummary
              assessmentData={assessmentData}
            />


            {/* SECTION 3: Historical financial trends */}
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
