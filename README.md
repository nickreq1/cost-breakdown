# Cost Breakdown Calculator

A React-based retained-in-trust cost breakdown calculator. Enter a loan amount and fee parameters to instantly see all deductions and the net borrower surplus funds.

## Features

- Editable inputs: loan amount, term, establishment fee %, approval fee %, interest rate, compliance fee %, and all fixed disbursements
- Live calculated outputs: all individual fees, total deductions, and net borrower surplus
- Pre-populated with a realistic default scenario (AUD $4,517,500 loan)
- Formats all currency as AUD
- Responsive design with light/dark mode support
- Zero backend required — fully static

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm (included with Node.js)

### Install dependencies

```bash
npm install
```

### Run in development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

Output is placed in the `dist/` folder. The contents of `dist/` can be deployed to any static hosting provider.

## Deployment

### GitHub Pages

1. In `vite.config.js`, set the `base` option to your repository name:

   ```js
   export default defineConfig({
     base: '/cost-breakdown/',
     plugins: [react()],
   })
   ```

2. Build the project:

   ```bash
   npm run build
   ```

3. Deploy the `dist/` folder to the `gh-pages` branch (e.g. using [gh-pages](https://www.npmjs.com/package/gh-pages)):

   ```bash
   npx gh-pages -d dist
   ```

4. Enable GitHub Pages in your repository settings, pointing to the `gh-pages` branch.

### Netlify / Vercel / Cloudflare Pages

Upload the repository or connect it via Git. Set the build command to `npm run build` and the publish directory to `dist`.

## Calculation Logic

| Output | Formula |
|---|---|
| Establishment Fee | `loanAmount × (establishmentRate / 100)` |
| Approval Fee | `loanAmount × (approvalRate / 100)` |
| Interest for Term | `loanAmount × (interestRate / 100) × (termMonths / 12)` |
| Compliance Fee for Term | `loanAmount × (complianceRate / 100) × (termMonths / 12)` |
| Total Interest | `interestFee + complianceFee + paymentProcessingFee` |
| Total Deductions | sum of all fees and disbursements |
| Borrower Surplus (NET) | `loanAmount − totalDeductions` |
