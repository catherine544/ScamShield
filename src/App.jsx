import { useState } from "react";
import URLChecker from "./URLChecker";
import AwarenessCenter from "./Awareness.jsx";
import SafetyQuiz from "./SafetyQuiz.jsx";

const scamRules = [
  {
    category: "Urgency and Pressure",
    severity: "Medium",
    words: ["urgent", "immediately", "act now", "last chance", "limited time"],
    message: "The message creates pressure to act quickly.",
  },
  {
    category: "Confidential Information",
    severity: "High",
    words: ["otp", "one time password", "verification code", "upi pin", "cvv"],
    message: "The message mentions confidential security information.",
  },
  {
    category: "Suspicious Links",
    severity: "High",
    words: ["click here", "verify your account", "login now", "open this link"],
    message: "The message encourages you to open a link or sign in.",
  },
  {
    category: "Unexpected Rewards",
    severity: "Medium",
    words: ["prize", "winner", "lottery", "free gift", "congratulations"],
    message: "The message contains an unexpected reward claim.",
  },
  {
    category: "Payment Requests",
    severity: "High",
    words: ["pay fee", "processing fee", "send money", "transfer money", "registration fee"],
    message: "The message requests money or a payment.",
  },
  {
    category: "Account Information",
    severity: "High",
    words: ["password", "bank details", "card details", "account number"],
    message: "The message mentions confidential account information.",
  },
  {
    category: "Threatening Language",
    severity: "High",
    words: ["account blocked", "account suspended", "legal action", "police case"],
    message: "The message uses threats or alarming account claims.",
  },
  {
    category: "Employment Offers",
    severity: "Medium",
    words: ["work from home", "earn money", "job offer", "daily income"],
    message: "The message contains an employment or income claim that needs verification.",
  },
  {
    category: "Impersonation",
    severity: "Medium",
    words: ["dear customer", "bank official", "customer care", "government officer"],
    message: "The message may be pretending to represent an organization.",
  },
  {
    category: "Unusual Requests",
    severity: "Medium",
    words: ["share your details", "send your documents", "install this app"],
    message: "The message asks for information or an action that needs verification.",
  },
];

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);

  function analyzeMessage() {
    const text = message.toLowerCase().trim();

    if (!text) {
      setResult({ error: "Please enter a sample message to analyze." });
      return;
    }

    const matches = scamRules
      .map(rule => {
        const matchedWords = rule.words.filter(word =>
          text.includes(word)
        );

        return matchedWords.length > 0
          ? { ...rule, matchedWords }
          : null;
      })
      .filter(Boolean);

    const highCount = matches.filter(
      item => item.severity === "High"
    ).length;

    const mediumCount = matches.filter(
      item => item.severity === "Medium"
    ).length;

    const score = Math.min(
      highCount * 20 + mediumCount * 10,
      100
    );

    let level = "No Common Warning Signs Detected";
    let riskClass = "low";

    if (highCount >= 2 || score >= 60) {
      level = "High Risk Indicators";
      riskClass = "high";
    } else if (matches.length > 0) {
      level = "Suspicious Indicators";
      riskClass = "medium";
    }

    const recommendations = [
      "Verify the sender using an independent trusted contact method.",
      "Never share passwords, PINs, OTPs or confidential banking details.",
      "Avoid unexpected links and attachments.",
      "Do not transfer money under pressure.",
    ];

    if (matches.some(item => item.category === "Employment Offers")) {
      recommendations.push(
        "Verify job offers through the company's official careers website."
      );
    }

    if (matches.some(item => item.category === "Unexpected Rewards")) {
      recommendations.push(
        "Do not pay a fee to claim an unexpected prize."
      );
    }

    setResult({
      score,
      level,
      riskClass,
      matches,
      highCount,
      mediumCount,
      recommendations,
    });
  }

  function openPage(page) {
    setActivePage(page);
    setResult(null);
  }

  const pageTitles = {
    dashboard: "Security Dashboard",
    analyzer: "Scam Message Analyzer",
    url: "Suspicious URL Checker",
    awareness: "Awareness Center",
    quiz: "Cyber Safety Quiz",
    guide: "Safety Guide",
  };

  const features = [
    {
      icon: "🔍",
      title: "Scam Message Analyzer",
      description: "Check messages for common scam warning signs.",
      page: "analyzer",
    },
    {
      icon: "🌐",
      title: "Suspicious URL Checker",
      description: "Inspect website addresses for suspicious patterns.",
      page: "url",
    },
    {
      icon: "📚",
      title: "Awareness Center",
      description: "Learn about common online fraud techniques.",
      page: "awareness",
    },
    {
      icon: "🧠",
      title: "Cyber Safety Quiz",
      description: "Test your knowledge of online safety.",
      page: "quiz",
    },
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">🛡️</div>
          <div>
            <h2>ScamShield</h2>
            <span>ONLINE SAFETY PLATFORM</span>
          </div>
        </div>

        <p className="nav-heading">MAIN MENU</p>

        <nav className="navigation">
          <button
            className={activePage === "dashboard" ? "nav-item active" : "nav-item"}
            onClick={() => openPage("dashboard")}
          >
            <span>▦</span> Dashboard
          </button>

          <button
            className={activePage === "analyzer" ? "nav-item active" : "nav-item"}
            onClick={() => openPage("analyzer")}
          >
            <span>🔍</span> Scam Analyzer
          </button>

          <button
            className={activePage === "url" ? "nav-item active" : "nav-item"}
            onClick={() => openPage("url")}
          >
            <span>🌐</span> URL Checker
          </button>

          <button
            className={activePage === "awareness" ? "nav-item active" : "nav-item"}
            onClick={() => openPage("awareness")}
          >
            <span>📚</span> Awareness Center
          </button>

          <button
            className={activePage === "quiz" ? "nav-item active" : "nav-item"}
            onClick={() => openPage("quiz")}
          >
            <span>🧠</span> Safety Quiz
          </button>

          <button
            className={activePage === "guide" ? "nav-item active" : "nav-item"}
            onClick={() => openPage("guide")}
          >
            <span>🛡️</span> Safety Guide
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-shield">🔐</div>
          <p>Stay alert. Stay protected.</p>
          <span>Your digital safety matters.</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="eyebrow">SCAMSHIELD / PROTECTION CENTER</span>
            <h1>{pageTitles[activePage]}</h1>
          </div>

          <div className="status-pill">
            <span className="status-dot"></span>
            Browser Protection Tools
          </div>
        </header>

        {activePage === "dashboard" && (
          <div className="dashboard-page">
            <section className="dashboard-hero">
              <div>
                <span className="eyebrow">YOUR DIGITAL SAFETY STARTS HERE</span>
                <h2>Think Before You Click.<br />Stay Safe Online.</h2>
                <p>
                  Explore cyber safety tools, identify common scam warning
                  signs and build safer online habits.
                </p>

                <button
                  className="primary-btn"
                  onClick={() => openPage("analyzer")}
                >
                  Start Message Analysis →
                </button>
              </div>

              <div className="hero-shield">🛡️</div>
            </section>

            <section className="insights-section">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">PLATFORM OVERVIEW</span>
                  <h2>Your Security Toolkit</h2>
                </div>
                <span className="local-label">Browser-based tools</span>
              </div>

              <div className="insights-grid">
                <article className="insight-card">
                  <div className="insight-icon purple">🔍</div>
                  <span>MESSAGE TOOL</span>
                  <h3>01</h3>
                  <p>Message analysis tool</p>
                </article>

                <article className="insight-card">
                  <div className="insight-icon blue">🌐</div>
                  <span>LINK TOOL</span>
                  <h3>01</h3>
                  <p>URL inspection tool</p>
                </article>

                <article className="insight-card">
                  <div className="insight-icon green">📚</div>
                  <span>LEARNING TOPICS</span>
                  <h3>06</h3>
                  <p>Cyber fraud awareness topics</p>
                </article>

                <article className="insight-card">
                  <div className="insight-icon orange">🧠</div>
                  <span>QUIZ QUESTIONS</span>
                  <h3>10</h3>
                  <p>Cyber safety quiz questions</p>
                </article>
              </div>
            </section>

            <section className="features-section">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">EXPLORE FEATURES</span>
                  <h2>Security Tools</h2>
                </div>
              </div>

              <div className="feature-grid">
                {features.map(feature => (
                  <button
                    className="feature-card"
                    key={feature.page}
                    onClick={() => openPage(feature.page)}
                  >
                    <span className="feature-icon">{feature.icon}</span>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                    <span className="feature-link">Explore Tool →</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="panel safety-tip-panel">
              <div className="tip-symbol">💡</div>
              <div>
                <span className="eyebrow">SECURITY TIP OF THE DAY</span>
                <h3>Never share your OTP with anyone.</h3>
                <p>
                  Genuine banks and trusted services do not need you to reveal
                  your confidential verification codes over a call or message.
                </p>
              </div>
            </section>

            <p className="dashboard-note">
              Dashboard figures describe the features included in ScamShield.
              They are not live threat statistics.
            </p>
          </div>
        )}

        {activePage === "analyzer" && (
          <section className="panel tool-panel">
            <span className="eyebrow">MESSAGE SECURITY</span>
            <h2>Smart Scam Message Analyzer</h2>
            <p>
              Check a fictional or sample message for common suspicious
              phrases. Avoid entering private information.
            </p>

            <textarea
              className="message-input"
              value={message}
              onChange={event => {
                setMessage(event.target.value);
                setResult(null);
              }}
              placeholder="Enter a sample message here..."
              rows="6"
            />

            <button className="primary-btn" onClick={analyzeMessage}>
              🔍 Analyze Message
            </button>

            {result && (
              <div className="analysis-results">
                {result.error ? (
                  <p>{result.error}</p>
                ) : (
                  <>
                    <div className="result-heading">
                      <div>
                        <span className="eyebrow">ANALYSIS RESULT</span>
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
                      <h3>📊 Detection Summary</h3>
                      <p>
                        High-severity indicators: {result.highCount}
                      </p>
                      <p>
                        Other warning indicators: {result.mediumCount}
                      </p>
                      <p>
                        Total matched categories: {result.matches.length}
                      </p>
                    </div>

                    <div className="analysis-section">
                      <h3>⚠️ Detected Warning Signs</h3>

                      {result.matches.length > 0 ? (
                        result.matches.map(item => (
                          <div className="detected-rule" key={item.category}>
                            <div className="detected-rule-heading">
                              <strong>{item.category}</strong>
                              <span className={`severity-tag ${item.severity.toLowerCase()}`}>
                                {item.severity}
                              </span>
                            </div>
                            <p>{item.message}</p>
                            <small>
                              Matched phrases: {item.matchedWords.join(", ")}
                            </small>
                          </div>
                        ))
                      ) : (
                        <p>
                          No phrases from the current detection list were found.
                        </p>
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
                      This is a browser-based keyword heuristic, not an AI
                      detector or a verified fraud investigation. It may miss
                      scams or flag legitimate messages. A low score does not
                      prove that a message is genuine or safe.
                    </p>
                  </>
                )}
              </div>
            )}
          </section>
        )}

        {activePage === "url" && <URLChecker />}
        {activePage === "awareness" && <AwarenessCenter />}
        {activePage === "quiz" && <SafetyQuiz />}

        {activePage === "guide" && (
          <section className="panel guide-panel">
            <span className="eyebrow">PROTECT YOURSELF ONLINE</span>
            <h2>Cyber Safety Guide</h2>
            <p>Follow these simple practices to protect your online accounts.</p>

            <div className="guide-grid">
              <article className="guide-card">
                <span>🔐</span>
                <h3>Strong Passwords</h3>
                <p>Use unique passwords for different accounts.</p>
              </article>

              <article className="guide-card">
                <span>🔑</span>
                <h3>Protect OTPs</h3>
                <p>Never share OTPs, PINs or confidential verification codes.</p>
              </article>

              <article className="guide-card">
                <span>🔗</span>
                <h3>Check Links</h3>
                <p>Check website addresses before opening unfamiliar links.</p>
              </article>

              <article className="guide-card">
                <span>💳</span>
                <h3>Safe Payments</h3>
                <p>Verify unexpected payment requests independently.</p>
              </article>

              <article className="guide-card">
                <span>📱</span>
                <h3>Secure Devices</h3>
                <p>Keep your applications and operating system updated.</p>
              </article>

              <article className="guide-card">
                <span>🚨</span>
                <h3>Report Cybercrime</h3>
                <p>In India, use the official cybercrime reporting portal.</p>
                <a
                  href="https://cybercrime.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit Official Portal →
                </a>
              </article>
            </div>

            <div className="awareness-reminder">
              <span>🛡️</span>
              <div>
                <h3>Stop. Think. Verify.</h3>
                <p>
                  Take a moment to check before sharing information or money.
                </p>
              </div>
            </div>
          </section>
        )}

        <footer className="app-footer">
          <span>🛡️ ScamShield</span>
          <span>Think Before You Click. Stay Safe Online.</span>
        </footer>
      </main>
    </div>
  );
}