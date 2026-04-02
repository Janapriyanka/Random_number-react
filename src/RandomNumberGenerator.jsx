import { useState } from "react";
import "./styles.css";

export default function RandomNumberGenerator() {
  const [number, setNumber] = useState(null);
  const [count, setCount] = useState(0);
  const [last, setLast] = useState("—");
  const [pop, setPop] = useState(false);

  const MIN = 1, MAX = 100;

  const generate = () => {
    const n = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;
    setLast(number !== null ? number : "—");
    setNumber(n);
    setCount(c => c + 1);

    setPop(false);
    requestAnimationFrame(() => setPop(true));
  };

  return (
    <div className="rng-card">
      <div className="stripe" />

      <div className="card-body">
        <div className="eyebrow">Utility Tool</div>
        <h1 className="title">Random Number<br />Generator</h1>

        <div className={`display-area ${number !== null ? "has-number" : ""}`}>
          {number === null ? (
            <p className="placeholder-text">
              No number generated yet.<br />
              Press the button below to begin.
            </p>
          ) : (
            <>
              <span className={`number-display ${pop ? "pop" : ""}`}>
                {number}
              </span>
              <span className="number-label">Generated</span>
            </>
          )}
        </div>

        <div className="range-row">
          <span className="range-label">Range</span>
          <span className="range-pill">{MIN}</span>
          <div className="range-divider" />
          <span className="range-pill">{MAX}</span>
        </div>

        <button className="gen-btn" onClick={generate}>
          <span className="btn-text">
            {number === null ? "Generate Number" : "Generate Again"}
          </span>
        </button>
      </div>

      <div className="card-footer">
        <div className="footer-stat">
          <div className="stat-value">{count}</div>
          <div className="stat-label">Attempts</div>
        </div>

        <div className="footer-sep" />

        <div className="footer-stat">
          <div className="stat-value">{last}</div>
          <div className="stat-label">Previous</div>
        </div>

        <div className="footer-sep" />

        <div className="footer-stat">
          <div className="stat-value">{MAX - MIN + 1}</div>
          <div className="stat-label">Pool Size</div>
        </div>
      </div>
    </div>
  );
}