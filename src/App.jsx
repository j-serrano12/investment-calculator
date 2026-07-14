import InvestmentInput from "./components/InvestmentInput.jsx";

function App() {
  return (
    <main>
      <div id="user-input">
          {/* Row 1: Left and Right Columns */}
          <div className="input-group">
              <InvestmentInput label="initialInvestment" />
              <InvestmentInput label="annualInvestment" />
          </div>

          {/* Row 2: Left and Right Columns */}
          <div className="input-group">
              <InvestmentInput label="expectedReturn" />
              <InvestmentInput label="duration" />
          </div>
      </div>
    </main>
  )
}

export default App
