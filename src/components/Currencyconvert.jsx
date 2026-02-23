
import { useState } from "react";
import "./Currencyconvert.css";

const CurrencyConverter = () => {
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("INR");
  const [to, setTo] = useState("USD");
  const [result, setResult] = useState(null);

  const rates = {
    INR: { USD: 0.012, EUR: 0.011 },
    USD: { INR: 83, EUR: 0.92 },
    EUR: { INR: 90, USD: 1.08 }
  };

  const convertCurrency = () => {
    if (!amount) return;
    const converted = amount * rates[from][to];
    setResult(converted.toFixed(2));
  };

  return (
    <div className="app">
      <div className="card">
        <h2>💱 Currency Converter</h2>

        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <div className="row">
          <select value={from} onChange={(e) => setFrom(e.target.value)}>
            <option value="INR">INR 🇮🇳</option>
            <option value="USD">USD 🇺🇸</option>
            <option value="EUR">EUR 🇪🇺</option>
          </select>

          <span className="arrow">→</span>

          <select value={to} onChange={(e) => setTo(e.target.value)}>
            <option value="USD">USD 🇺🇸</option>
            <option value="INR">INR 🇮🇳</option>
            <option value="EUR">EUR 🇪🇺</option>
          </select>
        </div>

        <button onClick={convertCurrency}>Convert</button>

        {result && (
          <p className="result">
            Result: <strong>{result}</strong>
          </p>
        )}
      </div>
    </div>
  );
};

export default CurrencyConverter;
