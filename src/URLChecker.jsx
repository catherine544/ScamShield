import { useState } from "react";

export default function URLChecker() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);

  function checkURL() {
    const value = url.trim();

    if (!value) {
      setResult({ error: "Please enter a website URL." });
      return;
    }

    let parsed;

    try {
      parsed = new URL(
        /^https?:\/\//i.test(value) ? value : `https://${value}`
      );
    } catch {
      setResult({ error: "Please enter a valid website URL." });
      return;
    }

    if (!["http:", "https:"].includes(parsed.protocol)) {
      setResult({ error: "Only HTTP and HTTPS website URLs are supported." });
      return;
    }

    const warnings = [];

    if (parsed.protocol === "http:") {
      warnings.push("This website does not use HTTPS encryption.");
    }

    if (parsed.username || parsed.password) {
      warnings.push("The URL contains unusual embedded login information.");
    }

    if (parsed.hostname.includes("xn--")) {
      warnings.push("The domain uses encoded characters. Check it carefully.");
    }

    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(parsed.hostname)) {
      warnings.push("The URL uses a direct IP address instead of a domain name.");
    }

    if (parsed.hostname.split(".").length > 4) {
      warnings.push("The domain contains an unusually large number of subdomains.");
    }

    const suspiciousWords = [
      "login",
      "verify",
      "secure",
      "account",
      "update",
      "free",
      "prize",
      "gift",
    ];

    const foundWords = suspiciousWords.filter(word =>
      parsed.hostname.toLowerCase().includes(word)
    );

    if (foundWords.length > 0) {
      warnings.push(
        `The domain contains potentially deceptive words: ${foundWords.join(", ")}.`
      );
    }

    let level = "No Common Warning Signs Found";
    let riskClass = "low";
    let score = 0;

    if (warnings.length >= 3) {
      level = "High Caution";
      riskClass = "high";
      score = 80;
    } else if (warnings.length >= 1) {
      level = "Review Recommended";
      riskClass = "medium";
      score = 40;
    }

    setResult({
      level,
      riskClass,
      score,
      warnings,
      hostname: parsed.hostname,
      recommendations: [
        "Check the domain spelling carefully.",
        "Never enter passwords or payment details on an unverified website.",
        "Open important services using their official website or app.",
      ],
    });
  }

  return (
    <section className="panel tool-panel url-checker">
      <span className="eyebrow">LINK SECURITY</span>
      <h2>Suspicious URL Checker</h2>
      <p>Inspect a website address for common suspicious patterns.</p>

      <div className="url-input-group">
        <input
          className="url-input"
          type="text"
          value={url}
          onChange={event => {
            setUrl(event.target.value);
            setResult(null);
          }}
          placeholder="Enter a website URL..."
        />

        <button className="primary-btn" onClick={checkURL}>
          🔍 Check URL
        </button>
      </div>

      {result && (
        <div className="url-results">
          {result.error ? (
            <p>{result.error}</p>
          ) : (
            <>
              <div className="url-result-heading">
                <div>
                  <span className="eyebrow">INSPECTION RESULT</span>
                  <h3>{result.level}</h3>
                </div>

                <div className={`risk-score ${result.riskClass}`}>
                  {result.score}/100
                </div>
              </div>

              <div className="risk-meter">
                <div
                  className={`risk-meter-fill ${result.riskClass}`}
                  style={{ width: `${result.score}%` }}
                />
              </div>

              <div className="analysis-section">
                <h3>🌐 Website Details</h3>
                <p>{result.hostname}</p>
              </div>

              <div className="analysis-section">
                <h3>⚠️ Inspection Findings</h3>

                {result.warnings.length > 0 ? (
                  <ul>
                    {result.warnings.map(warning => (
                      <li key={warning}>{warning}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No listed warning patterns were detected.</p>
                )}
              </div>

              <div className="analysis-section recommendations">
                <h3>🛡️ Safety Recommendations</h3>
                <ul>
                  {result.recommendations.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <p className="disclaimer">
                This is a basic browser-side heuristic inspection.
                It does not scan for malware or verify website ownership.
                A low score does not mean a website is safe.
              </p>
            </>
          )}
        </div>
      )}
    </section>
  );
}