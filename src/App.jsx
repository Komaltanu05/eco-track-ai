import { useState } from "react";
import "./App.css";

export default function App() {
  const [transport, setTransport] = useState("car");
  const [distance, setDistance] = useState("");
  const [result, setResult] = useState(null);

  const calculateFootprint = () => {
    const factors = {
      car: 0.21,
      bus: 0.08,
      bike: 0.02,
      walk: 0,
    };

    const emission = (distance * factors[transport]).toFixed(2);

    let suggestion = "";

    if (transport === "car") {
      suggestion = "Try carpooling or public transport to reduce emissions.";
    } else if (transport === "bus") {
      suggestion = "Great choice! Public transport helps reduce carbon footprint.";
    } else if (transport === "bike") {
      suggestion = "Cycling is eco-friendly and healthy.";
    } else {
      suggestion = "Walking produces almost no carbon emissions.";
    }

    setResult({ emission, suggestion });
  };

  return (
    <div className="container">
      <h1>🌱 EcoTrack AI</h1>

      <label>Transport Mode</label>

      <select
        value={transport}
        onChange={(e) => setTransport(e.target.value)}
      >
        <option value="car">Car</option>
        <option value="bus">Bus</option>
        <option value="bike">Bike</option>
        <option value="walk">Walk</option>
      </select>

      <label>Distance Travelled (km)</label>

      <input
        type="number"
        value={distance}
        onChange={(e) => setDistance(e.target.value)}
        placeholder="Enter distance"
      />

      <button onClick={calculateFootprint}>
        Calculate
      </button>

      {result && (
        <div className="result">
          <h2>Carbon Emission</h2>
          <p>{result.emission} kg CO₂</p>

          <h3>Suggestion</h3>
          <p>{result.suggestion}</p>
        </div>
      )}
    </div>
  );
}