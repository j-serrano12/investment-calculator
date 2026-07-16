import InvestmentInput from "./components/InvestmentInput.jsx";

import {INVESTMENT_VARIABLES, TABLE_COLUMNS} from "./constants/invesment.js"
import TableHeader from "./components/TableHeader.jsx";
import {useState} from "react";
import TableBody from "./components/TableBody.jsx";
import {calculateInvestmentResults} from "./util/investment.js";

function App() {

    const [investment, setInvestment] = useState(INVESTMENT_VARIABLES);
    const handleChange = (newValue, label) => {
        setInvestment(prevInvestment => {
            return {
                ...prevInvestment,
                [label]: newValue,
            }
        })
    }

    const annualResult = calculateInvestmentResults(investment);
    // console.log(INVESTMENT_VARIABLES);
  return (
    <main>
      <div id="user-input">
          {/* Row 1: Left and Right Columns */}
          <div className="input-group">
              <InvestmentInput label="initialInvestment"  onInvestmentChange={handleChange} value={investment.initialInvestment}/>
              <InvestmentInput label="annualInvestment" onInvestmentChange={handleChange} value={investment.annualInvestment}/>
          </div>

          {/* Row 2: Left and Right Columns */}
          <div className="input-group">
              <InvestmentInput label="expectedReturn" onInvestmentChange={handleChange} value={investment.expectedReturn}/>
              <InvestmentInput label="duration" onInvestmentChange={handleChange} value={investment.duration}/>
          </div>
      </div>
      <div>
          <table id="result">
            <TableHeader headers={TABLE_COLUMNS}/>
            <TableBody investments={annualResult}/>
          </table>
      </div>
    </main>
  )
}

export default App
