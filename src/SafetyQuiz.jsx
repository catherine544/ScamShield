import { useState } from "react";

const questionBank = [
  {
    question: "What should you do if someone asks for your OTP?",
    options: [
      "Share it immediately",
      "Never share it with anyone",
      "Post it online",
      "Send it to a stranger"
    ],
    answer: 1,
    explanation: "An OTP is private. Never share it, even with someone claiming to be from a bank."
  },
  {
    question: "What is phishing?",
    options: [
      "A computer game",
      "A method of stealing information through fake messages or websites",
      "A software update",
      "A security backup"
    ],
    answer: 1,
    explanation: "Phishing tricks people into revealing personal or financial information."
  },
  {
    question: "What should you do with an unexpected prize message?",
    options: [
      "Pay the processing fee",
      "Share your bank details",
      "Verify it through an official source",
      "Click every link"
    ],
    answer: 2,
    explanation: "Unexpected prize messages can be fraudulent. Verify independently before responding."
  },
  {
    question: "Which password is generally stronger?",
    options: [
      "123456",
      "password",
      "Your name",
      "A long, unique password"
    ],
    answer: 3,
    explanation: "Use long, unique passwords and avoid reusing them across accounts."
  },
  {
    question: "What does HTTPS indicate?",
    options: [
      "The connection is encrypted",
      "The website is always genuine",
      "The website is government approved",
      "The website cannot contain scams"
    ],
    answer: 0,
    explanation: "HTTPS encrypts the connection, but it does not prove a website is trustworthy."
  },
  {
    question: "A stranger asks you to install an unknown app. What should you do?",
    options: [
      "Install it immediately",
      "Check the app and source before installing",
      "Give the stranger access",
      "Share your passwords"
    ],
    answer: 1,
    explanation: "Unknown apps may create privacy and security risks. Use trusted app sources."
  },
  {
    question: "What should you do before sending money to someone?",
    options: [
      "Trust every message",
      "Verify the person's identity independently",
      "Ignore warning signs",
      "Share your PIN"
    ],
    answer: 1,
    explanation: "Verify payment requests using a separate trusted communication channel."
  },
  {
    question: "Which is a common warning sign of a fake job offer?",
    options: [
      "A clear job description",
      "A genuine interview process",
      "A demand for payment to get the job",
      "An official company website"
    ],
    answer: 2,
    explanation: "Requests for money in exchange for a job are an important warning sign."
  },
  {
    question: "What should you do if you receive a suspicious link?",
    options: [
      "Open it immediately",
      "Forward it to everyone",
      "Avoid opening it and verify the sender",
      "Enter your login details"
    ],
    answer: 2,
    explanation: "Avoid suspicious links. Visit official websites directly instead."
  },
  {
    question: "Where can people in India report cybercrime?",
    options: [
      "cybercrime.gov.in",
      "A random social media account",
      "An unknown email address",
      "A gaming website"
    ],
    answer: 0,
    explanation: "The Government of India's National Cyber Crime Reporting Portal is cybercrime.gov.in."
  }
];

function shuffleQuestions() {
  return [...questionBank].sort(() => Math.random() - 0.5);
}

export default function SafetyQuiz() {
  const [questions, setQuestions] = useState(shuffleQuestions);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  const question = questions[current];
  const selected = answers[current];
  const score = questions.filter(
    (q, index) => answers[index] === q.answer
  ).length;

  function chooseAnswer(index) {
    setAnswers(previous => ({
      ...previous,
      [current]: index
    }));
  }

  function nextQuestion() {
    if (current === questions.length - 1) {
      setFinished(true);
    } else {
      setCurrent(previous => previous + 1);
    }
  }

  function restartQuiz() {
    setQuestions(shuffleQuestions());
    setCurrent(0);
    setAnswers({});
    setFinished(false);
  }

  if (finished) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="quiz-upgraded">
        <div className="quiz-result-card">
          <div className="quiz-result-icon">🏆</div>
          <h2>Quiz Completed!</h2>
          <p>Here is your cyber safety knowledge summary.</p>

          <div className="quiz-score">
            {score} / {questions.length}
          </div>

          <h3>{percentage}% Score</h3>

          <p>
            {percentage >= 80
              ? "Excellent! You understand many important cyber safety practices."
              : percentage >= 50
              ? "Good effort! Keep learning to improve your cyber safety knowledge."
              : "Keep practising! Review these explanations to learn more."}
          </p>

          <h3 className="quiz-review-heading">Answer Review</h3>

          {questions.map((q, index) => (
            <div className="quiz-review-item" key={index}>
              <strong>{index + 1}. {q.question}</strong>
              <p>Your answer: {q.options[answers[index]]}</p>
              <p className="quiz-correct">
                Correct answer: {q.options[q.answer]}
              </p>
              <small>{q.explanation}</small>
            </div>
          ))}

          <button className="quiz-restart-btn" onClick={restartQuiz}>
            Restart Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-upgraded">
      <div className="quiz-question-card">
        <div className="quiz-topline">
          <span>CYBER SAFETY QUIZ</span>
          <span>{current + 1} / {questions.length}</span>
        </div>

        <div className="quiz-progress-track">
          <div
            className="quiz-progress-fill"
            style={{ width: `${((current + 1) / questions.length) * 100}%` }}
          />
        </div>

        <h2>{question.question}</h2>
        <p className="quiz-instruction">Choose the correct answer.</p>

        <div className="quiz-options">
          {question.options.map((option, index) => (
            <button
              key={index}
              className={`quiz-choice ${selected === index ? "selected" : ""}`}
              onClick={() => chooseAnswer(index)}
            >
              <span>{String.fromCharCode(65 + index)}</span>
              {option}
            </button>
          ))}
        </div>

        <button
          className="quiz-next-btn"
          onClick={nextQuestion}
          disabled={selected === undefined}
        >
          {current === questions.length - 1 ? "See Results" : "Next Question"}
        </button>
      </div>
    </div>
  );
}