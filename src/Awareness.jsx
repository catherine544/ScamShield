import { useMemo, useState } from "react";

const topics = [
  {
    icon: "🎣",
    category: "MESSAGE FRAUD",
    title: "Phishing Scams",
    description:
      "Fraudsters use fake messages, emails, or websites to trick people into sharing confidential information.",
    signs: [
      "Unexpected messages asking you to verify an account.",
      "Links that imitate trusted websites.",
      "Requests for passwords, PINs, or OTPs.",
      "Threatening messages demanding immediate action.",
    ],
    prevention: [
      "Check the sender carefully.",
      "Avoid opening unexpected links.",
      "Visit official websites directly.",
      "Never share confidential verification codes.",
    ],
  },
  {
    icon: "💼",
    category: "EMPLOYMENT FRAUD",
    title: "Fake Job Offers",
    description:
      "Scammers create false employment opportunities to collect money or personal information.",
    signs: [
      "A job offer without a proper interview.",
      "Requests for registration or processing fees.",
      "Unrealistic salary promises.",
      "Recruiters using unofficial email addresses.",
    ],
    prevention: [
      "Check the company's official careers page.",
      "Verify the recruiter's identity.",
      "Never pay money to secure a job.",
      "Research the company independently.",
    ],
  },
  {
    icon: "💳",
    category: "PAYMENT FRAUD",
    title: "Payment Scams",
    description:
      "Fraudsters use fake payment requests and misleading transaction messages to trick people.",
    signs: [
      "Unexpected payment requests.",
      "Fake payment confirmation screenshots.",
      "Pressure to transfer money quickly.",
      "Requests for PINs or OTPs.",
    ],
    prevention: [
      "Verify payments in your official banking app.",
      "Never share your UPI PIN or OTP.",
      "Confirm unexpected requests independently.",
      "Check transaction details carefully.",
    ],
  },
  {
    icon: "👤",
    category: "IDENTITY FRAUD",
    title: "Identity Impersonation",
    description:
      "Someone pretends to be a trusted person or organization to gain information or money.",
    signs: [
      "Messages pretending to come from a bank or authority.",
      "Unknown callers claiming to be officials.",
      "Requests for confidential information.",
      "Unusual requests from familiar accounts.",
    ],
    prevention: [
      "Confirm identities through trusted channels.",
      "Do not disclose private information.",
      "Enable two-factor authentication.",
      "Report suspicious impersonation attempts.",
    ],
  },
  {
    icon: "🎁",
    category: "REWARD FRAUD",
    title: "Prize and Lottery Scams",
    description:
      "Messages falsely claim that you have won a prize to persuade you to pay fees or reveal information.",
    signs: [
      "Unexpected prize announcements.",
      "Requests for a fee to release winnings.",
      "Messages from unknown lottery organizers.",
      "Pressure to respond immediately.",
    ],
    prevention: [
      "Be cautious of unexpected prizes.",
      "Do not pay fees to claim unknown rewards.",
      "Verify promotions through official sources.",
      "Never share banking credentials.",
    ],
  },
  {
    icon: "📱",
    category: "TECHNOLOGY FRAUD",
    title: "Tech Support Scams",
    description:
      "Scammers pretend to offer technical support and may try to gain access to devices or accounts.",
    signs: [
      "Unexpected warnings about device problems.",
      "Unknown callers claiming to be support staff.",
      "Requests to install unfamiliar software.",
      "Demands for remote access or payment.",
    ],
    prevention: [
      "Contact support through official websites.",
      "Do not install unknown applications.",
      "Never give remote access to unverified people.",
      "Keep your devices and software updated.",
    ],
  },
];

const categories = [
  "ALL",
  "MESSAGE FRAUD",
  "EMPLOYMENT FRAUD",
  "PAYMENT FRAUD",
  "IDENTITY FRAUD",
  "REWARD FRAUD",
  "TECHNOLOGY FRAUD",
];

export default function AwarenessCenter() {
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("ALL");

  const filteredTopics = useMemo(() => {
    const query = search.trim().toLowerCase();

    return topics.filter(topic => {
      const matchesCategory =
        activeCategory === "ALL" ||
        topic.category === activeCategory;

      const searchableText = [
        topic.title,
        topic.category,
        topic.description,
        ...topic.signs,
        ...topic.prevention,
      ].join(" ").toLowerCase();

      return matchesCategory && searchableText.includes(query);
    });
  }, [search, activeCategory]);

  function changeCategory(category) {
    setActiveCategory(category);
    setSelected(null);
  }

  return (
    <section className="awareness-page">

      <div className="panel awareness-hero">
        <span className="eyebrow">KNOWLEDGE IS PROTECTION</span>
        <h2>Cyber Fraud Awareness Center</h2>
        <p>
          Understand common online scams, recognize warning signs,
          and learn simple ways to protect yourself.
        </p>

        <div className="awareness-count">
          <span>📚</span>
          <strong>{topics.length} Learning Topics</strong>
        </div>
      </div>

      <div className="panel awareness-search-panel">
        <span className="eyebrow">FIND INFORMATION</span>
        <h3>Explore Cyber Safety Topics</h3>

        <input
          className="awareness-search"
          type="search"
          placeholder="🔍 Search scams, fraud or safety tips..."
          value={search}
          onChange={event => {
            setSearch(event.target.value);
            setSelected(null);
          }}
        />

        <div className="awareness-filters">
          {categories.map(category => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "awareness-filter active"
                  : "awareness-filter"
              }
              onClick={() => changeCategory(category)}
            >
              {category === "ALL"
                ? "All Topics"
                : category.replace(" FRAUD", "")}
            </button>
          ))}
        </div>

        <p className="awareness-results-count">
          Showing {filteredTopics.length} of {topics.length} topics
        </p>
      </div>

      <div className="awareness-grid">
        {filteredTopics.map(topic => {
          const originalIndex = topics.indexOf(topic);

          return (
            <article
              className="awareness-card"
              key={topic.title}
            >
              <div className="awareness-card-top">
                <span className="awareness-icon">{topic.icon}</span>
                <span className="awareness-category">
                  {topic.category}
                </span>
              </div>

              <h3>{topic.title}</h3>
              <p>{topic.description}</p>

              <button
                className="awareness-btn"
                onClick={() =>
                  setSelected(
                    selected === originalIndex
                      ? null
                      : originalIndex
                  )
                }
              >
                {selected === originalIndex
                  ? "Close Details ↑"
                  : "Learn More →"}
              </button>

              {selected === originalIndex && (
                <div className="awareness-details">
                  <div>
                    <h4>⚠️ Warning Signs</h4>
                    <ul>
                      {topic.signs.map(sign => (
                        <li key={sign}>{sign}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4>🛡️ How to Stay Safe</h4>
                    <ul>
                      {topic.prevention.map(tip => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {filteredTopics.length === 0 && (
        <div className="panel awareness-empty">
          <span>🔎</span>
          <h3>No matching topics found</h3>
          <p>Try another search word or select a different category.</p>
          <button
            className="awareness-btn"
            onClick={() => {
              setSearch("");
              setActiveCategory("ALL");
              setSelected(null);
            }}
          >
            Clear Search and Filters
          </button>
        </div>
      )}

      <div className="panel awareness-reminder">
        <span>🛡️</span>
        <div>
          <h3>Remember: Stop, Think, Verify.</h3>
          <p>
            Never rush into sharing information, opening suspicious
            links, or making unexpected payments.
          </p>
        </div>
      </div>

    </section>
  );
}