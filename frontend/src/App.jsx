import { useState } from "react";

function App() {
  const [profile, setProfile] = useState({
    education: "UG",
    state: "Madhya Pradesh",
    annualIncome: "",
    category: "General"
  });
  const [combos, setCombos] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResults([]);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/evaluate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            ...profile,
            annualIncome: Number(profile.annualIncome)
          })
        }
      );

      if (!response.ok) {
        throw new Error("Eligibility check failed");
      }

      const data = await response.json();
      setResults(data.results);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  const fetchCombos = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/combos");
      const data = await response.json();
      setCombos(data);
    } catch (error) {
      console.error("Combo Finder Error:", error);
    }
  };
  const fetchDocuments = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/documents");

      if (!response.ok) {
        throw new Error("Could not load documents");
      }

      const data = await response.json();
      setDocuments(data.documents);
    } catch (error) {
      console.error("Document Priority Error:", error);
    }
  };
  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "auto" }}>
      <h1>YojanaSaathi</h1>
      <h2>Student Profile</h2>

      <form onSubmit={handleSubmit}>
        <p>Education Level</p>
        <select name="education" value={profile.education}
          onChange={handleChange}>
          <option value="School">School</option>
          <option value="Diploma">Diploma</option>
          <option value="UG">Undergraduate</option>
          <option value="PG">Postgraduate</option>
        </select>

        <p>State</p>
        <input name="state" value={profile.state}
          onChange={handleChange} />

        <p>Annual Family Income (₹)</p>
        <input
          type="number"
          name="annualIncome"
          value={profile.annualIncome}
          onChange={handleChange}
          required
          min="0"
        />

        <p>Category</p>
        <select name="category" value={profile.category}
          onChange={handleChange}>
          <option>General</option>
          <option>OBC</option>
          <option>SC</option>
          <option>ST</option>
          <option>EWS</option>
        </select>

        <br /><br />

        <button type="submit" disabled={loading}>
          {loading ? "Checking..." : "Save & Check Eligibility"}
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {results.length > 0 && (
        <div>
          <h2>Eligibility Results</h2>

          {results.map((item, index) => (
            <div key={index}
              style={{
                border: "1px solid gray",
                padding: "15px",
                marginBottom: "10px",
                borderRadius: "8px"
              }}>
              <h3>{item.name}</h3>
              <strong>{item.status}</strong>
              <p>{item.reason}</p>
              <small>SIMULATED DEMO DATA</small>
            </div>
          ))}
        </div>
      )}
      <div>
        <h2>Combo Finder</h2>

        <button onClick={fetchCombos}>
          Find Scholarship Combinations
        </button>

        <p><strong>SIMULATED DEMO DATA</strong></p>

        {combos && (
          <>
            <h3>Allowed Combinations</h3>

            {combos.allowed_combinations.map((item, index) => (
              <div key={index}>
                <p>{item.combo.join(" + ")}</p>
                <p>Total Benefit: ₹{item.total_benefit}</p>
              </div>
            ))}

            <h3>Blocked Combinations</h3>

            {combos.blocked_combinations.map((item, index) => (
              <div key={index}>
                <p>{item.combo.join(" + ")}</p>
                <p>Reason: {item.reason}</p>
              </div>
            ))}
          </>
        )}
      </div>
      <div style={{ marginTop: "30px" }}>
        <h2>Document Priority</h2>

        <button onClick={fetchDocuments}>
          Check Required Documents
        </button>

        <p><strong>SIMULATED DEMO DATA</strong></p>

        {documents.map((item, index) => (
          <div
            key={index}
            style={{
              border: "1px solid gray",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px"
            }}
          >
            <h3>{item.name}</h3>
            <strong>Priority: {item.priority}</strong>
            <p>{item.reason}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;