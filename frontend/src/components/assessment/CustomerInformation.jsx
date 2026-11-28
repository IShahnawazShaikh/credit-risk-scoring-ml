
import {
  UserRound,
  Wallet,
  GraduationCap,
  Users,
  CalendarDays,
  Info
} from 'lucide-react'

import FormField from '../common/FormField'

import {
  GENDER_OPTIONS,
  EDUCATION_OPTIONS,
  MARITAL_STATUS_OPTIONS
} from '../../constants/assessmentConstants'


function CustomerInformation({ formData, onChange }) {

  return (
    <section className="min-w-0 mb-4 @container">

      {/* ================================================== */}
      {/* SECTION HEADING                                    */}
      {/* ================================================== */}

      <div className="flex items-center gap-2
                      rounded-lg
                      bg-linear-to-r
                      from-surface-mint
                      to-[#F1FAF6]
                      px-3 py-2
                      mb-3">

        <UserRound
          size={19}
          className="text-brand-secondary shrink-0"
        />

        <h3 className="text-sm font-bold
                       text-brand-secondary">

          Customer Information

        </h3>

      </div>


      {/* ================================================== */}
      {/* CUSTOMER INPUT FIELDS                              */}
      {/* ================================================== */}

      {/*
        Container-based responsive grid.

        The layout depends on the available width
        of this component, not the entire browser window.

        Small container: 1 column
        Medium container: 2 columns
        Wide container: 3 columns
      */}

      <div className="grid grid-cols-1
                      @min-[280px]:grid-cols-2
                      @min-[440px]:grid-cols-3
                      gap-x-3 gap-y-3">


        {/* Credit limit */}
        <FormField
          label="Credit Limit (NT$)"
          name="credit_limit"
          type="number"
          value={formData.credit_limit}
          onChange={onChange}
          placeholder="Enter amount"
          icon={Wallet}
          min={1}
          step="any"
        />


        {/* Gender */}
        <FormField
          label="Gender"
          name="sex"
          value={formData.sex}
          onChange={onChange}
          options={GENDER_OPTIONS}
          placeholder="Select"
          icon={UserRound}
        />


        {/* Customer age */}
        <FormField
          label="Age"
          name="age"
          type="number"
          value={formData.age}
          onChange={onChange}
          placeholder="Enter age"
          icon={CalendarDays}
          min={18}
          step={1}
        />


        {/* Education */}
        <FormField
          label="Education"
          name="education"
          value={formData.education}
          onChange={onChange}
          options={EDUCATION_OPTIONS}
          placeholder="Select"
          icon={GraduationCap}
        />


        {/* Marital status */}
        <FormField
          label="Marital Status"
          name="marriage"
          value={formData.marriage}
          onChange={onChange}
          options={MARITAL_STATUS_OPTIONS}
          placeholder="Select"
          icon={Users}
        />

      </div>


      {/* ================================================== */}
      {/* HISTORICAL MODEL INFORMATION                       */}
      {/* ================================================== */}

      <div className="mt-2.5
                      flex items-start gap-1.5">

        <Info
          size={13}
          className="text-ink-secondary
                     shrink-0 mt-0.5"
        />

        <p className="text-[11px]
                      text-ink-secondary
                      leading-relaxed">

          Demographic fields are retained for compatibility
          with the historical trained model.
          Use synthetic customer information only.

        </p>

      </div>

    </section>
  )
}

export default CustomerInformation
