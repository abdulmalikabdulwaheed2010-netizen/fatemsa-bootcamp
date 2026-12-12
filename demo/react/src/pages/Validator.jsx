// FILE: src/pages/Validator.jsx | SESSION 7
// TEACHES: validating multiple input conditions and executing a function only when all conditions are met.
import { useState } from "react";

function Validator() {
  const [username, setUsername] = useState("");
  const [age, setAge] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [executionResult, setExecutionResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  // Define input validation conditions
  const conditions = [
    {
      id: "username",
      label: "Username is at least 4 characters (letters/numbers only)",
      met: /^[a-zA-Z0-9]{4,}$/.test(username.trim()),
    },
    {
      id: "age",
      label: "Age is between 18 and 100",
      met: Number(age) >= 18 && Number(age) <= 100,
    },
    {
      id: "code",
      label: 'Access code equals "REACT2026"',
      met: accessCode.trim() === "REACT2026",
    },
    {
      id: "terms",
      label: "Terms & conditions checkbox is checked",
      met: acceptedTerms,
    },
  ];

  // Check if every condition is satisfied
  const allConditionsMet = conditions.every((condition) => condition.met);

  // Target function executed only when all conditions are met
  function executeVerifiedAction(payload) {
    const timestamp = new Date().toLocaleTimeString();
    setExecutionResult({
      message: `Function executed for "${payload.username}" (Age ${payload.age}) at ${timestamp}.`,
      token: `PASS-${payload.username.toUpperCase()}-${payload.age}`,
    });
  }

  function handleRunCheck(e) {
    e.preventDefault();

    if (!allConditionsMet) {
      setExecutionResult(null);
      setErrorMessage("Cannot execute function: please satisfy all input conditions first.");
      return;
    }

    setErrorMessage("");
    executeVerifiedAction({
      username: username.trim(),
      age: Number(age),
    });
  }

  return (
    <main className="page">
      <h1>Condition Validator</h1>
      <p className="muted">
        All input conditions must pass before the target function will execute.
      </p>

      <div className="contact-layout">
        <section className="card contact-card">
          <h2>Input Form</h2>

          {errorMessage && <div className="alert-error">{errorMessage}</div>}
          {executionResult && (
            <div className="alert-success">
              <strong>{executionResult.message}</strong>
              <div>Generated Pass: <code>{executionResult.token}</code></div>
            </div>
          )}

          <form className="contact-form" onSubmit={handleRunCheck}>
            <label className="form-group">
              <span>Username</span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. Alex99"
              />
            </label>

            <label className="form-group">
              <span>Age</span>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="18 - 100"
              />
            </label>

            <label className="form-group">
              <span>Access Code</span>
              <input
                type="text"
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value)}
                placeholder="Hint: REACT2026"
              />
            </label>

            <label className="checkbox-group">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
              />
              <span>I accept the terms and conditions</span>
            </label>

            <button
              type="submit"
              className={allConditionsMet ? "btn-done" : ""}
            >
              {allConditionsMet ? "Execute Function" : "Validate & Execute"}
            </button>
          </form>
        </section>

        <aside className="card contact-info">
          <h2>Conditions Checklist</h2>
          <p className="muted">
            {conditions.filter((c) => c.met).length} of {conditions.length} met
          </p>

          <ul className="condition-list">
            {conditions.map((condition) => (
              <li
                key={condition.id}
                className={`condition-item ${condition.met ? "condition-met" : "condition-unmet"}`}
              >
                <span>{condition.met ? "✓" : "○"}</span>
                <span>{condition.label}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </main>
  );
}

export default Validator;
