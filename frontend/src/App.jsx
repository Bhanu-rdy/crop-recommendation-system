import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    N: "",
    P: "",
    K: "",
    temperature: "",
    humidity: "",
    ph: "",
    rainfall: "",
  });

  const [prediction, setPrediction] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setPrediction("");

    try {
      const response = await fetch("http://localhost:8080/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.prediction) {
        setPrediction(data.prediction);
      } else {
        setError("Something went wrong. Try again.");
      }
    } catch (err) {
      setError("Cannot connect to server.");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h1>🌾 Crop Recommendation System</h1>
      <p className="subtitle">Enter soil and climate details to get a crop recommendation</p>

      <form onSubmit={handleSubmit}>
        <div className="grid">
          <div className="field">
            <label>Nitrogen (N)</label>
            <input type="number" name="N" value={formData.N} onChange={handleChange} required placeholder="e.g. 90" />
          </div>
          <div className="field">
            <label>Phosphorus (P)</label>
            <input type="number" name="P" value={formData.P} onChange={handleChange} required placeholder="e.g. 42" />
          </div>
          <div className="field">
            <label>Potassium (K)</label>
            <input type="number" name="K" value={formData.K} onChange={handleChange} required placeholder="e.g. 43" />
          </div>
          <div className="field">
            <label>Temperature (°C)</label>
            <input type="number" name="temperature" value={formData.temperature} onChange={handleChange} required placeholder="e.g. 20.8" />
          </div>
          <div className="field">
            <label>Humidity (%)</label>
            <input type="number" name="humidity" value={formData.humidity} onChange={handleChange} required placeholder="e.g. 82" />
          </div>
          <div className="field">
            <label>pH Level</label>
            <input type="number" name="ph" value={formData.ph} onChange={handleChange} required placeholder="e.g. 6.5" step="0.1" />
          </div>
          <div className="field">
            <label>Rainfall (mm)</label>
            <input type="number" name="rainfall" value={formData.rainfall} onChange={handleChange} required placeholder="e.g. 202" />
          </div>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Predicting..." : "Get Recommendation"}
        </button>
      </form>

      {prediction && (
        <div className="result">
          <p>Recommended Crop</p>
          <h2>{prediction.toUpperCase()}</h2>
        </div>
      )}

      {error && <div className="error">{error}</div>}
    </div>
  );
}

export default App;