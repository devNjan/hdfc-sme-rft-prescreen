import { useState } from "react";
import ApplicantForm from "./components/ApplicantForm";
import ResultCard from "./components/ResultCard";
import Dashboard from "./components/Dashboard";
import "./styles.css";

function App() {
  const [view, setView] = useState("apply");
  const [lastResult, setLastResult] = useState(null);

  return (
    <div className="app-container">
      <header>
        <h1>SME Loan Pre-Screen: Right-First-Time</h1>

        <nav>
          <button onClick={() => setView("apply")}>Applicant View</button>
          <button onClick={() => setView("dashboard")}>Staff Dashboard</button>
        </nav>
      </header>

      {view === "apply" && (
        <div className="two-column">
          <ApplicantForm onResult={setLastResult} />
          {lastResult && <ResultCard result={lastResult} />}
        </div>
      )}

      {view === "dashboard" && <Dashboard />}
    </div>
  );
}

export default App;
