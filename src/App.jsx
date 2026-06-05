import { useState, useMemo } from 'react'
import './App.css'

const DEFAULTS = {
  loanAmount: 4517500,
  termMonths: 12,
  establishmentRate: 0.55,
  approvalRate: 1.10,
  interestRate: 8.95,
  complianceRate: 0.25,
  documentationFee: 3850,
  paymentProcessingFee: 792,
  assessmentFee: 110,
  valuationFee: 0,
  lawyerDisbursements: 880,
  searches: 165,
}

const aud = (value) =>
  new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(value ?? 0)

function InputField({ label, id, value, onChange, step = '0.01', prefix }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="input-wrapper">
        {prefix && <span className="input-prefix">{prefix}</span>}
        <input
          id={id}
          type="number"
          value={value}
          step={step}
          min="0"
          onChange={(e) => onChange(id, e.target.value)}
        />
      </div>
    </div>
  )
}

function ResultRow({ label, value, highlight }) {
  return (
    <tr className={highlight ? 'result-highlight' : ''}>
      <td>{label}</td>
      <td>{aud(value)}</td>
    </tr>
  )
}

function calculate(inputs) {
  const {
    loanAmount,
    termMonths,
    establishmentRate,
    approvalRate,
    interestRate,
    complianceRate,
    documentationFee,
    paymentProcessingFee,
    assessmentFee,
    valuationFee,
    lawyerDisbursements,
    searches,
  } = inputs

  const termFactor = termMonths / 12
  const establishmentFee = loanAmount * (establishmentRate / 100)
  const approvalFee = loanAmount * (approvalRate / 100)
  const interestFee = loanAmount * (interestRate / 100) * termFactor
  const complianceFee = loanAmount * (complianceRate / 100) * termFactor
  const totalInterest = interestFee + complianceFee + paymentProcessingFee

  const totalDeductions =
    establishmentFee +
    approvalFee +
    documentationFee +
    totalInterest +
    assessmentFee +
    valuationFee +
    lawyerDisbursements +
    searches

  const netSurplus = loanAmount - totalDeductions

  return {
    establishmentFee,
    approvalFee,
    interestFee,
    complianceFee,
    paymentProcessingFee,
    totalInterest,
    documentationFee,
    assessmentFee,
    valuationFee,
    lawyerDisbursements,
    searches,
    totalDeductions,
    netSurplus,
  }
}

function App() {
  const [inputs, setInputs] = useState(DEFAULTS)

  const handleChange = (id, rawValue) => {
    setInputs((prev) => ({ ...prev, [id]: parseFloat(rawValue) || 0 }))
  }

  const results = useMemo(() => calculate(inputs), [inputs])

  return (
    <div className="app">
      <header className="app-header">
        <h1>Cost Breakdown Calculator</h1>
        <p>Retained-in-trust cost breakdown — estimate net borrower surplus after fees, interest, and disbursements.</p>
      </header>

      <main className="calculator-grid">
        <section className="card inputs-card">
          <h2>Inputs</h2>

          <div className="field-group">
            <h3>Loan Details</h3>
            <InputField label="Loan Amount" id="loanAmount" value={inputs.loanAmount} onChange={handleChange} step="100" prefix="$" />
            <InputField label="Term (Months)" id="termMonths" value={inputs.termMonths} onChange={handleChange} step="1" />
          </div>

          <div className="field-group">
            <h3>Percentage Fees</h3>
            <InputField label="Establishment Fee (%)" id="establishmentRate" value={inputs.establishmentRate} onChange={handleChange} step="0.001" prefix="%" />
            <InputField label="Approval Fee (%)" id="approvalRate" value={inputs.approvalRate} onChange={handleChange} step="0.001" prefix="%" />
            <InputField label="Interest Rate (%)" id="interestRate" value={inputs.interestRate} onChange={handleChange} step="0.001" prefix="%" />
            <InputField label="Compliance Fee (%)" id="complianceRate" value={inputs.complianceRate} onChange={handleChange} step="0.001" prefix="%" />
          </div>

          <div className="field-group">
            <h3>Fixed Fees &amp; Disbursements</h3>
            <InputField label="Documentation Fee" id="documentationFee" value={inputs.documentationFee} onChange={handleChange} prefix="$" />
            <InputField label="Payment Processing Fee" id="paymentProcessingFee" value={inputs.paymentProcessingFee} onChange={handleChange} prefix="$" />
            <InputField label="Assessment Fee" id="assessmentFee" value={inputs.assessmentFee} onChange={handleChange} prefix="$" />
            <InputField label="Valuation Fee" id="valuationFee" value={inputs.valuationFee} onChange={handleChange} prefix="$" />
            <InputField label="Lawyer Disbursements" id="lawyerDisbursements" value={inputs.lawyerDisbursements} onChange={handleChange} prefix="$" />
            <InputField label="Searches" id="searches" value={inputs.searches} onChange={handleChange} prefix="$" />
          </div>

          <button
            className="reset-btn"
            type="button"
            onClick={() => setInputs(DEFAULTS)}
          >
            Reset to Defaults
          </button>
        </section>

        <section className="card results-card">
          <h2>Results</h2>

          <table className="results-table">
            <tbody>
              <tr className="section-header"><td colSpan="2">Upfront Fees</td></tr>
              <ResultRow label="Establishment Fee" value={results.establishmentFee} />
              <ResultRow label="Approval Fee" value={results.approvalFee} />
              <ResultRow label="Documentation Fee" value={results.documentationFee} />

              <tr className="section-header"><td colSpan="2">Holding Costs</td></tr>
              <ResultRow label="Interest for Term" value={results.interestFee} />
              <ResultRow label="Compliance Fee for Term" value={results.complianceFee} />
              <ResultRow label="Payment Processing Fee" value={results.paymentProcessingFee} />
              <ResultRow label="Total Interest / Holding Cost" value={results.totalInterest} />

              <tr className="section-header"><td colSpan="2">Other Disbursements</td></tr>
              <ResultRow label="Assessment Fee" value={results.assessmentFee} />
              <ResultRow label="Valuation Fee" value={results.valuationFee} />
              <ResultRow label="Lawyer Disbursements" value={results.lawyerDisbursements} />
              <ResultRow label="Searches" value={results.searches} />

              <tr className="section-divider"><td colSpan="2"></td></tr>
              <ResultRow label="Total Deductions" value={results.totalDeductions} />
              <ResultRow label="Borrower Surplus Funds (NET)" value={results.netSurplus} highlight />
            </tbody>
          </table>
        </section>
      </main>
    </div>
  )
}

export default App
