import InvestmentInput from "./components/InvestmentInput.jsx";

import { INVESTMENT_VARIABLES } from "./constants/invesment.js"
import TableHeader from "./components/TableHeader.jsx";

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
      <div>
          <table id="result">
            <TableHeader headers={INVESTMENT_VARIABLES}/>
          </table>
      </div>
    </main>
  )
}

export default App
