import InvestmentInput from "./components/InvestmentInput.jsx";

function App() {
  return (
    <main>
      <div id="user-input">
          {/* Row 1: Left and Right Columns */}
          <div className="input-group">
              <InvestmentInput label="Initial Investment" />
              <InvestmentInput label="Annual Investment" />
          </div>

          {/* Row 2: Left and Right Columns */}
          <div className="input-group">
              <InvestmentInput label="Expected Return" />
              <InvestmentInput label="Duration" />
          </div>
      </div>
    </main>
  )
}

export default App
