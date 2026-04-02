import { useState, useEffect } from 'react';
import './App.css'; // <--- Ye line lazmi hai CSS link karne ke liye
export default function App() {
  // 1. State for the rates data
  const [rates, setRates] = useState(null);
  // 2. Loading state — starts as true
  const [loading, setLoading] = useState(true);

  // 3. useEffect fires ONCE after first render
  useEffect(() => {
    const fetchRates = async () => {
      try {
        const res = await fetch(
          'https://api.exchangerate-api.com/v4/latest/PKR'
        );
        const data = await res.json();
        // Extract only USD, EUR, GBP
        const { USD, EUR, GBP } = data.rates;
        setRates({
          USD: 1 / USD,  // Convert to PKR per 1 unit
          EUR: 1 / EUR,
          GBP: 1 / GBP,
        });
      } catch (err) {
        console.error('Fetch failed:', err);
      } finally {
        setLoading(false); // Remove loading screen
      }
    };
    fetchRates();
  }, []); // ← CRITICAL: empty [] = run only once!

  // 4. Show loading message until data arrives
  if (loading) {
    return (
      <div className="text-center p-20">
        <p className="text-2xl font-semibold">
          Fetching live rates...
        </p>
      </div>
    );
  }

  // 5. Data is ready — render the table
  return (
    <div className="fx-container">
      <h1 className="fx-title">FX Live Rates</h1>
      <table className="fx-table">
        <thead>
          <tr>
            <th>Pair</th>
            <th className="text-right">Rate (PKR)</th>
          </tr>
        </thead>
        <tbody>
          {['USD', 'EUR', 'GBP'].map(cur => (
            <tr key={cur}>
              <td>{cur}/PKR</td>
              <td className="text-right font-mono">
                {rates[cur].toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}