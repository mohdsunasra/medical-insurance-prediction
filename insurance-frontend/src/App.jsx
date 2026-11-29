
import { useState } from "react";
import "./App.css";

// Set this to false when your FastAPI backend is ready.
const DEMO_MODE = false;
const API_URL = "http://localhost:8000";

const initialForm = {
  age: 25,
  sex: "male",
  bmi: 25,
  children: 0,
  smoker: "no",
  region: "southeast",
};

function App() {
  const [form, setForm] = useState(initialForm);
  const [page, setPage] = useState("dashboard");
  const [prediction, setPrediction] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handlePredict(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setPrediction(null);

    try {
      let result;

      if (DEMO_MODE) {
        // Demonstration only: this is NOT your trained ML model.
        const estimatedCost =
          2500 +
          Number(form.age) * 110 +
          Number(form.bmi) * 90 +
          Number(form.children) * 450 +
          (form.smoker === "yes" ? 18000 : 0) +
          (form.sex === "male" ? 250 : 0);

        result = {
          predicted_cost: estimatedCost,
        };
      } else {
        const response = await fetch(`${API_URL}/predict`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            age: Number(form.age),
            sex: form.sex,
            bmi: Number(form.bmi),
            children: Number(form.children),
            smoker: form.smoker,
            region: form.region,
          }),
        });

        if (!response.ok) {
          throw new Error("Prediction request failed. Check your backend.");
        }

        result = await response.json();
      }

      const newPrediction = {
        id: Date.now(),
        cost: Number(result.predicted_cost),
        date: new Date().toLocaleString(),
        details: { ...form },
      };

      setPrediction(newPrediction);
      setHistory((previous) => [newPrediction, ...previous]);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function formatCurrency(value) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">MI</div>
          <div>
            <h2>InsurePredict</h2>
            <span>Insurance Analytics</span>
          </div>
        </div>

        <p className="menu-label">MENU</p>

        <button
          className={page === "dashboard" ? "nav-item active" : "nav-item"}
          onClick={() => setPage("dashboard")}
        >
          <span>⌂</span> Dashboard
        </button>

        <button
          className={page === "history" ? "nav-item active" : "nav-item"}
          onClick={() => setPage("history")}
        >
          <span>◷</span> Prediction History
        </button>

        <button
          className={page === "model" ? "nav-item active" : "nav-item"}
          onClick={() => setPage("model")}
        >
          <span>▦</span> Model Information
        </button>

        <div className="sidebar-bottom">
          <div className="status-dot"></div>
          <div>
            <strong>ML System</strong>
            <p>{DEMO_MODE ? "Demo mode" : "API mode"}</p>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">MEDICAL INSURANCE PROJECT</p>
            <h1>
              {page === "dashboard"
                ? "Insurance Dashboard"
                : page === "history"
                ? "Prediction History"
                : "Model Information"}
            </h1>
          </div>
          <div className="user-avatar">U</div>
        </header>

        {page === "dashboard" && (
          <>
            <section className="welcome">
              <div>
                <p className="eyebrow light">WELCOME TO INSUREPREDICT</p>
                <h2>Estimate your medical insurance cost.</h2>
                <p>
                  Enter your details to receive an estimated insurance cost
                  from the prediction system.
                </p>
              </div>
              <div className="welcome-icon">✚</div>
            </section>

            {DEMO_MODE && (
              <div className="demo-notice">
                Demo mode is enabled. Predictions are illustrative and do not
                come from your trained ML model.
              </div>
            )}

            <div className="dashboard-grid">
              <section className="panel form-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Personal Information</h2>
                    <p>Enter the details required for prediction.</p>
                  </div>
                  <span className="step-tag">STEP 01</span>
                </div>

                <form onSubmit={handlePredict}>
                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="age">Age</label>
                      <input
                        id="age"
                        name="age"
                        type="number"
                        min="18"
                        max="100"
                        value={form.age}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="sex">Gender</label>
                      <select
                        id="sex"
                        name="sex"
                        value={form.sex}
                        onChange={handleChange}
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>

                    <div className="field">
                      <label htmlFor="bmi">BMI</label>
                      <input
                        id="bmi"
                        name="bmi"
                        type="number"
                        min="10"
                        max="70"
                        step="0.1"
                        value={form.bmi}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="children">Number of children</label>
                      <input
                        id="children"
                        name="children"
                        type="number"
                        min="0"
                        max="20"
                        value={form.children}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="smoker">Smoking status</label>
                      <select
                        id="smoker"
                        name="smoker"
                        value={form.smoker}
                        onChange={handleChange}
                      >
                        <option value="no">Non-smoker</option>
                        <option value="yes">Smoker</option>
                      </select>
                    </div>

                    <div className="field">
                      <label htmlFor="region">Region</label>
                      <select
                        id="region"
                        name="region"
                        value={form.region}
                        onChange={handleChange}
                      >
                        <option value="southeast">Southeast</option>
                        <option value="southwest">Southwest</option>
                        <option value="northeast">Northeast</option>
                        <option value="northwest">Northwest</option>
                      </select>
                    </div>
                  </div>

                  {error && <p className="error-message">{error}</p>}

                  <button className="predict-button" type="submit" disabled={loading}>
                    {loading ? "Calculating..." : "Calculate Insurance Cost →"}
                  </button>
                </form>
              </section>

              <section className="panel result-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Prediction Result</h2>
                    <p>Your estimated insurance cost.</p>
                  </div>
                  <span className="result-icon">₹</span>
                </div>

                {prediction ? (
                  <div className="result-content">
                    <p className="result-label">ESTIMATED INSURANCE COST</p>
                    <h2>{formatCurrency(prediction.cost)}</h2>
                    <p className="result-description">
                      Prediction generated successfully.
                    </p>
                    <div className="result-divider"></div>
                    <p className="result-date">
                      Generated: {prediction.date}
                    </p>
                  </div>
                ) : (
                  <div className="empty-result">
                    <div className="empty-icon">₹</div>
                    <h3>No prediction yet</h3>
                    <p>
                      Fill in the form and click the calculate button to
                      see your estimated cost here.
                    </p>
                  </div>
                )}
              </section>
            </div>

            <section className="info-strip">
              <div>
                <span className="info-icon">⌁</span>
                <div>
                  <strong>Machine Learning</strong>
                  <p>Regression-based cost estimation</p>
                </div>
              </div>
              <div>
                <span className="info-icon">✓</span>
                <div>
                  <strong>Input Validation</strong>
                  <p>Checks required form fields</p>
                </div>
              </div>
              <div>
                <span className="info-icon">◷</span>
                <div>
                  <strong>Prediction History</strong>
                  <p>Review results during this session</p>
                </div>
              </div>
            </section>
          </>
        )}

        {page === "history" && (
          <section className="panel history-panel">
            <div className="panel-heading">
              <div>
                <h2>Previous Predictions</h2>
                <p>Predictions made during this browser session.</p>
              </div>
              <span className="count-tag">{history.length} records</span>
            </div>

            {history.length === 0 ? (
              <div className="empty-history">
                <h3>No prediction history</h3>
                <p>Make your first prediction from the dashboard.</p>
                <button onClick={() => setPage("dashboard")}>
                  Go to Dashboard
                </button>
              </div>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Age</th>
                      <th>BMI</th>
                      <th>Smoker</th>
                      <th>Region</th>
                      <th>Predicted Cost</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((item) => (
                      <tr key={item.id}>
                        <td>{item.date}</td>
                        <td>{item.details.age}</td>
                        <td>{item.details.bmi}</td>
                        <td>{item.details.smoker}</td>
                        <td>{item.details.region}</td>
                        <td className="cost-cell">
                          {formatCurrency(item.cost)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {page === "model" && (
          <section className="panel model-panel">
            <div className="panel-heading">
              <div>
                <h2>Model Information</h2>
                <p>Overview of the machine learning system.</p>
              </div>
              <span className="step-tag">ML MODEL</span>
            </div>

            <div className="model-grid">
              <div className="model-card">
                <span>MODEL TYPE</span>
                <h3>Regression</h3>
                <p>Predicts a continuous insurance charge.</p>
              </div>
              <div className="model-card">
                <span>INPUT FEATURES</span>
                <h3>6 Features</h3>
                <p>Age, sex, BMI, children, smoker and region.</p>
              </div>
              <div className="model-card">
                <span>TARGET</span>
                <h3>Charges</h3>
                <p>Estimated medical insurance cost.</p>
              </div>
              <div className="model-card">
                <span>PREPROCESSING</span>
                <h3>Encoding + Scaling</h3>
                <p>Uses the transformations from the ML workflow.</p>
              </div>
            </div>

            <div className="model-note">
              <strong>Important:</strong> These are project details, not
              measured model-performance results. Add your actual selected
              model name, test R², MAE and RMSE after connecting the trained
              model.
            </div>
          </section>
        )}

        <footer>
          InsurePredict · Medical Insurance Cost Prediction Project
        </footer>
      </main>
    </div>
  );
}

export default App;
