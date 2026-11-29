
import {
  Brain,
  Target,
  Crosshair,
  Activity,
  ChartNoAxesCombined,
  Settings,
  Workflow,
  Info,
  AlertTriangle
} from 'lucide-react'

// Baseline evaluation results on the held-out test set.
const confusionMatrix = {
  tn: 4542,
  fp: 125,
  fn: 996,
  tp: 330
}

const { tn, fp, fn, tp } = confusionMatrix
const totalSamples = tn + fp + fn + tp

// Derive metrics from the confusion matrix.
const accuracy = (tp + tn) / totalSamples
const precision = tp / (tp + fp)
const recall = tp / (tp + fn)
const f1Score = (2 * precision * recall) / (precision + recall)

const metrics = [
  {
    name: 'Accuracy',
    value: accuracy,
    description: 'Overall correct predictions',
    icon: Target
  },
  {
    name: 'Precision',
    value: precision,
    description: 'Correctly identified predicted defaults',
    icon: Crosshair
  },
  {
    name: 'Recall',
    value: recall,
    description: 'Actual defaults successfully identified',
    icon: Activity
  },
  {
    name: 'F1 Score',
    value: f1Score,
    description: 'Balance between precision and recall',
    icon: ChartNoAxesCombined
  }
]

const modelConfiguration = [
  ['Algorithm', 'Logistic Regression'],
  ['Problem Type', 'Binary Classification'],
  ['Input Features', '23'],
  ['Preprocessing', 'StandardScaler'],
  ['Train-Test Split', '80:20'],
  ['Sampling Strategy', 'Stratified Split'],
  ['Maximum Iterations', '1000'],
  ['Classification Threshold', '0.50'],
  ['Output', 'Default Probability']
]

const trainingSteps = [
  {
    title: 'Data Preparation',
    description: 'Load the historical dataset and remove exact duplicate records.'
  },
  {
    title: 'Train-Test Split',
    description: 'Use stratified sampling to preserve the target class distribution.'
  },
  {
    title: 'Feature Scaling',
    description: 'Fit StandardScaler on training data and transform both partitions.'
  },
  {
    title: 'Model Training',
    description: 'Train a Logistic Regression model on the scaled training features.'
  },
  {
    title: 'Model Evaluation',
    description: 'Evaluate classification performance using the held-out test set.'
  },
  {
    title: 'Model Serving',
    description: 'Load serialized model artifacts and serve predictions through FastAPI.'
  }
]

function formatPercentage(value) {
  return `${(value * 100).toFixed(2)}%`
}

function MetricCard({ name, value, description, icon: Icon }) {
  return (
    <div className="min-w-0 rounded-2xl bg-white shadow-panel p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-ink-secondary">
          {name}
        </p>

        <div className="rounded-xl bg-surface-mint p-2.5">
          <Icon size={22} className="text-brand-secondary" />
        </div>
      </div>

      <p className="mt-3 text-2xl sm:text-3xl font-extrabold text-ink-primary tabular-nums">
        {formatPercentage(value)}
      </p>

      <div className="mt-3 h-1.5 rounded-full bg-surface-lavender overflow-hidden">
        <div
          className="h-full rounded-full bg-brand-secondary"
          style={{ width: `${value * 100}%` }}
        />
      </div>

      <p className="mt-2 text-xs text-ink-secondary">
        {description}
      </p>
    </div>
  )
}

function Panel({ title, icon: Icon, children }) {
  return (
    <section className="min-w-0 rounded-2xl bg-white shadow-panel p-4 sm:p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className="rounded-lg bg-surface-mint p-2">
          <Icon size={21} className="text-brand-secondary" />
        </div>

        <h2 className="text-lg font-bold text-ink-primary">
          {title}
        </h2>
      </div>

      {children}
    </section>
  )
}

function MatrixCell({ value, label, correct }) {
  return (
    <div
      className={`rounded-xl p-3 sm:p-5 text-center ${
        correct ? 'bg-emerald-50' : 'bg-red-50'
      }`}
    >
      <p className={`text-xl sm:text-3xl font-extrabold tabular-nums ${
        correct ? 'text-brand-secondary' : 'text-red-600'
      }`}>
        {value.toLocaleString('en-US')}
      </p>

      <p className="mt-1 text-xs text-ink-secondary">
        {label}
      </p>
    </div>
  )
}

function ConfusionMatrix() {
  return (
    <Panel title="Confusion Matrix" icon={Target}>
      <p className="mb-5 text-sm text-ink-secondary">
        Classification results on the held-out test dataset.
      </p>

      <div className="grid grid-cols-[75px_minmax(0,1fr)_minmax(0,1fr)] gap-2 sm:gap-3 items-center">
        <div />

        <p className="col-span-2 text-center text-xs font-semibold text-ink-secondary">
          Predicted Class
        </p>

        <div />

        <p className="text-center text-xs font-semibold text-ink-primary">
          No Default
        </p>

        <p className="text-center text-xs font-semibold text-ink-primary">
          Default
        </p>

        <p className="text-xs font-semibold text-ink-secondary">
          Actual No Default
        </p>

        <MatrixCell value={tn} label="True Negative" correct />

        <MatrixCell value={fp} label="False Positive" />

        <p className="text-xs font-semibold text-ink-secondary">
          Actual Default
        </p>

        <MatrixCell value={fn} label="False Negative" />

        <MatrixCell value={tp} label="True Positive" correct />
      </div>

      <div className="mt-5 rounded-xl bg-surface-main p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm text-ink-secondary">
            Total Test Records
          </span>

          <span className="font-bold text-ink-primary">
            {totalSamples.toLocaleString('en-US')}
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2">
        <AlertTriangle
          size={17}
          className="shrink-0 text-amber-600"
        />

        <p className="text-xs leading-relaxed text-ink-secondary">
          The baseline model misses a substantial number of actual
          defaults. Improving recall is an important objective for
          future model development.
        </p>
      </div>
    </Panel>
  )
}

function ModelConfiguration() {
  return (
    <Panel title="Model Configuration" icon={Settings}>
      <div className="divide-y divide-surface-lavender">
        {modelConfiguration.map(([label, value]) => (
          <div
            key={label}
            className="flex flex-wrap items-center justify-between gap-2 py-3"
          >
            <span className="text-sm text-ink-secondary">
              {label}
            </span>

            <span className="text-sm font-semibold text-ink-primary">
              {value}
            </span>
          </div>
        ))}
      </div>
    </Panel>
  )
}

function TrainingPipeline() {
  return (
    <Panel title="Model Training Pipeline" icon={Workflow}>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {trainingSteps.map((step, index) => (
          <div
            key={step.title}
            className="rounded-xl border border-surface-lavender bg-surface-main p-4"
          >
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 shrink-0 rounded-full bg-brand-primary text-white text-sm font-semibold">
                {index + 1}
              </span>

              <h3 className="text-sm font-bold text-ink-primary">
                {step.title}
              </h3>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  )
}

function Model() {
  return (
    <main className="w-full max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-6 py-4 lg:py-5 space-y-4">

      <section className="rounded-2xl border border-white bg-linear-to-r from-[#F3EBE6] via-[#F9F5F2] to-[#E0F2EA] p-5 sm:p-6 lg:p-7">
        <div className="flex items-center gap-2 text-brand-secondary">
          <Brain size={22} />

          <span className="text-sm font-semibold">
            Machine Learning Model
          </span>
        </div>

        <h1 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-primary">
          Model Performance
        </h1>

        <p className="mt-2 text-sm sm:text-base text-ink-secondary max-w-3xl leading-relaxed">
          Explore the baseline classification model, training
          methodology and evaluation metrics for credit risk
          prediction.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-medium text-brand-primary">
            Logistic Regression
          </span>

          <span className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-medium text-brand-primary">
            Scikit-learn
          </span>

          <span className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-medium text-brand-primary">
            Baseline Model
          </span>
        </div>
      </section>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {metrics.map(metric => (
          <MetricCard key={metric.name} {...metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ConfusionMatrix />
        <ModelConfiguration />
      </div>

      <TrainingPipeline />

      <Panel title="Model Limitations" icon={Info}>
        <div className="space-y-3 text-sm leading-relaxed text-ink-secondary">
          <p>
            The model is trained on historical credit card records
            from Taiwan in 2005. Its performance may not generalize
            to present-day customers or other financial markets.
          </p>

          <p>
            The dataset is imbalanced, and the baseline model has
            relatively low recall for the default class. Further
            evaluation and model comparison are required.
          </p>

          <p>
            Demographic features require additional fairness and
            regulatory assessment before any real-world application.
            Predicted probabilities have not been independently
            validated for calibration.
          </p>

          <p className="font-semibold text-brand-primary">
            This model is intended for educational and demonstration
            purposes, not real lending decisions.
          </p>
        </div>
      </Panel>

    </main>
  )
}

export default Model
