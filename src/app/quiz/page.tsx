
"use client";

import { useEffect, useState } from "react";

export default function CyberSafetyQuiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [language, setLanguage] = useState("English");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("cybershield-language");
    if (savedLanguage === "Kannada" || savedLanguage === "English") {
      setLanguage(savedLanguage);
    }
  }, []);

  const kn = language === "Kannada";

  const questions = [
    {
      question: kn
        ? "ಯಾರಾದರೂ ನಿಮ್ಮ OTP ಹಂಚಿಕೊಳ್ಳಲು ಕೇಳಿದರೆ, ನೀವು ಏನು ಮಾಡಬೇಕು?"
        : "Someone asks you to share your OTP. What should you do?",
      options: kn
        ? [
            "ತಕ್ಷಣ ಹಂಚಿಕೊಳ್ಳಿ",
            "ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ",
            "ಸ್ನೇಹಿತರಿಗೆ ಕಳುಹಿಸಿ",
            "ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಪ್ರಕಟಿಸಿ",
          ]
        : [
            "Share it immediately",
            "Never share it",
            "Send it to a friend",
            "Post it online",
          ],
      answer: 1,
      explanation: kn
        ? "OTP ಖಾಸಗಿ ಮಾಹಿತಿಯಾಗಿದೆ. ಅದನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."
        : "An OTP is private. Never share it with anyone.",
    },
    {
      question: kn
        ? "ಅಪರಿಚಿತ ಸಂಖ್ಯೆಯಿಂದ ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್ ಬಂದರೆ, ನೀವು ಏನು ಮಾಡಬೇಕು?"
        : "You receive a suspicious link from an unknown number. What should you do?",
      options: kn
        ? [
            "ಅದನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ",
            "ಎಲ್ಲರಿಗೂ ಫಾರ್ವರ್ಡ್ ಮಾಡಿ",
            "ಅದನ್ನು ತೆರೆಯುವುದನ್ನು ತಪ್ಪಿಸಿ",
            "ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ",
          ]
        : [
            "Click it",
            "Forward it to everyone",
            "Avoid opening it",
            "Enter your bank details",
          ],
      answer: 2,
      explanation: kn
        ? "ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳು ಫಿಶಿಂಗ್ ಅಥವಾ ಮಾಲ್‌ವೇರ್‌ಗೆ ಕಾರಣವಾಗಬಹುದು."
        : "Unknown links may lead to phishing or malware.",
    },
    {
      question: kn
        ? "ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಯಾವುದು ಬಲವಾದ ಪಾಸ್‌ವರ್ಡ್?"
        : "Which is a strong password?",
      options: [
        "123456",
        "password",
        "yourname123",
        "T9!mQ#72vLp",
      ],
      answer: 3,
      explanation: kn
        ? "ವಿವಿಧ ಅಕ್ಷರಗಳು, ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಚಿಹ್ನೆಗಳನ್ನು ಒಳಗೊಂಡ ಉದ್ದವಾದ ವಿಶಿಷ್ಟ ಪಾಸ್‌ವರ್ಡ್ ಬಳಸಿ."
        : "Use long, unique passwords with a mix of characters.",
    },
    {
      question: kn
        ? "ಹಣ ಸ್ವೀಕರಿಸಲು UPI PIN ಅಗತ್ಯವಿದೆಯೇ?"
        : "Do you need a UPI PIN to receive money?",
      options: kn
        ? ["ಹೌದು", "ಇಲ್ಲ", "ರಾತ್ರಿ ಮಾತ್ರ", "ದೊಡ್ಡ ಮೊತ್ತಕ್ಕೆ ಮಾತ್ರ"]
        : ["Yes", "No", "Only at night", "Only for large amounts"],
      answer: 1,
      explanation: kn
        ? "ಹಣ ಸ್ವೀಕರಿಸಲು ನಿಮ್ಮ UPI PIN ನಮೂದಿಸುವ ಅಗತ್ಯವಿಲ್ಲ."
        : "You do not need to enter your UPI PIN to receive money.",
    },
    {
      question: kn
        ? "ಭಾರತದಲ್ಲಿ ನೀವು ಹಣಕಾಸಿನ ಸೈಬರ್ ವಂಚನೆಗೆ ಬಲಿಯಾದರೆ ಏನು ಮಾಡಬೇಕು?"
        : "What should you do if you become a victim of financial cyber fraud in India?",
      options: kn
        ? [
            "ಅದನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ",
            "ಒಂದು ವಾರ ಕಾಯಿರಿ",
            "ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ",
            "ನಿಮ್ಮ PIN ಹಂಚಿಕೊಳ್ಳಿ",
          ]
        : [
            "Ignore it",
            "Wait for a week",
            "Call 1930 promptly",
            "Share your PIN",
          ],
      answer: 2,
      explanation: kn
        ? "ಭಾರತದ ಸೈಬರ್ ಹಣಕಾಸು ವಂಚನೆ ಸಹಾಯವಾಣಿ 1930 ಗೆ ತಕ್ಷಣ ಕರೆ ಮಾಡಿ ಮತ್ತು cybercrime.gov.in ಮೂಲಕ ದೂರು ದಾಖಲಿಸಿ."
        : "Call India's cyber financial fraud helpline 1930 promptly and report through cybercrime.gov.in.",
    },
  ];

  function nextQuestion() {
    if (selected === null) return;

    if (selected === questions[current].answer) {
      setScore((previous) => previous + 1);
    }

    if (current === questions.length - 1) {
      setFinished(true);
    } else {
      setCurrent((previous) => previous + 1);
      setSelected(null);
    }
  }

  function restartQuiz() {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  }

  return (
    <main className="min-h-screen bg-[#07111f] px-6 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-cyan-400 hover:underline">
          {kn ? "← ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ" : "← Back to Home"}
        </a>

        <div className="py-12 text-center">
          <div className="text-6xl">🧠</div>

          <p className="mt-5 text-sm font-bold tracking-widest text-cyan-400">
            {kn ? "ನಿಮ್ಮ ಜ್ಞಾನವನ್ನು ಪರೀಕ್ಷಿಸಿ" : "TEST YOUR KNOWLEDGE"}
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            {kn ? "ಸೈಬರ್ ಸುರಕ್ಷತಾ ರಸಪ್ರಶ್ನೆ" : "Cyber Safety Quiz"}
          </h1>
        </div>

        <section className="rounded-2xl border border-white/10 bg-[#102238] p-7">
          {finished ? (
            <div className="py-8 text-center">
              <div className="text-6xl">🏆</div>

              <h2 className="mt-5 text-3xl font-bold">
                {kn ? "ರಸಪ್ರಶ್ನೆ ಪೂರ್ಣಗೊಂಡಿದೆ!" : "Quiz Completed!"}
              </h2>

              <p className="mt-4 text-xl text-cyan-300">
                {kn ? "ನಿಮ್ಮ ಅಂಕಗಳು: " : "Your score: "}
                {score}/{questions.length}
              </p>

              <p className="mt-3 text-slate-400">
                {score === questions.length
                  ? kn
                    ? "ಅತ್ಯುತ್ತಮ! ನೀವು ಸೈಬರ್ ಸುರಕ್ಷತಾ ಚಾಂಪಿಯನ್."
                    : "Excellent! You are a cyber safety champion."
                  : kn
                    ? "ಉತ್ತಮ ಪ್ರಯತ್ನ! ಪಾಠಗಳನ್ನು ಮತ್ತೊಮ್ಮೆ ಓದಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
                    : "Good effort! Review the lessons and try again."}
              </p>

              <button
                onClick={restartQuiz}
                className="mt-8 rounded-xl bg-cyan-400 px-7 py-3 font-bold text-slate-950"
              >
                {kn ? "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ" : "Try Again"}
              </button>
            </div>
          ) : (
            <>
              <div className="mb-6 flex justify-between text-sm text-slate-400">
                <span>
                  {kn ? "ಪ್ರಶ್ನೆ" : "Question"} {current + 1} {kn ? "ರಲ್ಲಿ" : "of"}{" "}
                  {questions.length}
                </span>

                <span>
                  {kn ? "ಅಂಕಗಳು" : "Score"}: {score}
                </span>
              </div>

              <div className="mb-7 h-2 overflow-hidden rounded-full bg-slate-700">
                <div
                  className="h-full rounded-full bg-cyan-400"
                  style={{
                    width: `${((current + 1) / questions.length) * 100}%`,
                  }}
                />
              </div>

              <h2 className="text-xl font-bold leading-8">
                {questions[current].question}
              </h2>

              <div className="mt-7 space-y-3">
                {questions[current].options.map((option, index) => (
                  <button
                    key={option}
                    onClick={() => setSelected(index)}
                    className={`w-full rounded-xl border p-4 text-left transition ${
                      selected === index
                        ? "border-cyan-400 bg-cyan-400/10 text-cyan-300"
                        : "border-white/10 bg-[#07111f] hover:border-cyan-400/50"
                    }`}
                  >
                    {String.fromCharCode(65 + index)}. {option}
                  </button>
                ))}
              </div>

              <button
                onClick={nextQuestion}
                disabled={selected === null}
                className="mt-8 w-full rounded-xl bg-cyan-400 px-6 py-4 font-bold text-slate-950 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {current === questions.length - 1
                  ? kn
                    ? "ರಸಪ್ರಶ್ನೆ ಮುಗಿಸಿ"
                    : "Finish Quiz"
                  : kn
                    ? "ಮುಂದಿನ ಪ್ರಶ್ನೆ →"
                    : "Next Question →"}
              </button>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
