
"use client";

import { useEffect, useState } from "react";

type Question = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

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

  const questions: Question[] = [
    {
      question: kn
        ? "ಯಾರಾದರೂ ನಿಮ್ಮ OTP ಹಂಚಿಕೊಳ್ಳಲು ಕೇಳಿದರೆ, ನೀವು ಏನು ಮಾಡಬೇಕು?"
        : "Someone asks you to share your OTP. What should you do?",
      options: kn
        ? ["ತಕ್ಷಣ ಹಂಚಿಕೊಳ್ಳಿ", "ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ", "ಸ್ನೇಹಿತರಿಗೆ ಕಳುಹಿಸಿ", "ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಪ್ರಕಟಿಸಿ"]
        : ["Share it immediately", "Never share it", "Send it to a friend", "Post it online"],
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
        ? ["ಅದನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ", "ಎಲ್ಲರಿಗೂ ಫಾರ್ವರ್ಡ್ ಮಾಡಿ", "ಅದನ್ನು ತೆರೆಯುವುದನ್ನು ತಪ್ಪಿಸಿ", "ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ"]
        : ["Click it", "Forward it to everyone", "Avoid opening it", "Enter your bank details"],
      answer: 2,
      explanation: kn
        ? "ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳು ಫಿಶಿಂಗ್ ಅಥವಾ ಮಾಲ್‌ವೇರ್‌ಗೆ ಕಾರಣವಾಗಬಹುದು."
        : "Unknown links may lead to phishing or malware.",
    },
    {
      question: kn
        ? "ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಯಾವುದು ಬಲವಾದ ಪಾಸ್‌ವರ್ಡ್?"
        : "Which is a strong password?",
      options: ["123456", "password", "yourname123", "T9!mQ#72vLp"],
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
        ? ["ಅದನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ", "ಒಂದು ವಾರ ಕಾಯಿರಿ", "ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ", "ನಿಮ್ಮ PIN ಹಂಚಿಕೊಳ್ಳಿ"]
        : ["Ignore it", "Wait for a week", "Call 1930 promptly", "Share your PIN"],
      answer: 2,
      explanation: kn
        ? "ಭಾರತದ ಸೈಬರ್ ಹಣಕಾಸು ವಂಚನೆ ಸಹಾಯವಾಣಿ 1930 ಗೆ ತಕ್ಷಣ ಕರೆ ಮಾಡಿ ಮತ್ತು cybercrime.gov.in ಮೂಲಕ ದೂರು ದಾಖಲಿಸಿ."
        : "Call India's cyber financial fraud helpline 1930 promptly and report through cybercrime.gov.in.",
    },
  ];

  const question = questions[current];
  const progress = ((current + 1) / questions.length) * 100;

  function nextQuestion() {
    if (selected === null) return;

    if (selected === question.answer) {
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
    <main className="relative min-h-screen overflow-hidden bg-[#050b1d] px-4 py-7 text-white sm:px-6 sm:py-10">
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-3xl">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
        >
          {kn ? "← ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ" : "← Back to Home"}
        </a>

        <header className="py-9 text-center sm:py-12">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-cyan-400/20 bg-cyan-400/10 text-5xl shadow-lg shadow-cyan-500/10">
            🧠
          </div>

          <p className="mt-6 text-xs font-bold tracking-[0.25em] text-cyan-400 sm:text-sm">
            {kn ? "ನಿಮ್ಮ ಜ್ಞಾನವನ್ನು ಪರೀಕ್ಷಿಸಿ" : "TEST YOUR KNOWLEDGE"}
          </p>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {kn ? "ಸೈಬರ್ ಸುರಕ್ಷತಾ ರಸಪ್ರಶ್ನೆ" : "Cyber Safety Quiz"}
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
            {kn
              ? "ನಿಮ್ಮ ಆನ್‌ಲೈನ್ ಸುರಕ್ಷತಾ ಜ್ಞಾನವನ್ನು ಪರೀಕ್ಷಿಸಿ."
              : "Challenge yourself and learn how to stay safe online."}
          </p>
        </header>

        <section className="rounded-3xl border border-cyan-400/15 bg-[#0d1930]/95 p-5 shadow-2xl shadow-black/30 sm:p-8">
          {finished ? (
            <div className="py-8 text-center sm:py-12">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-yellow-400/20 bg-yellow-400/10 text-6xl">
                🏆
              </div>

              <p className="mt-6 text-xs font-bold tracking-[0.2em] text-cyan-400">
                {kn ? "ನಿಮ್ಮ ಫಲಿತಾಂಶ" : "YOUR RESULTS"}
              </p>

              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                {kn ? "ರಸಪ್ರಶ್ನೆ ಪೂರ್ಣಗೊಂಡಿದೆ!" : "Quiz Completed!"}
              </h2>

              <div className="mx-auto mt-7 max-w-xs rounded-2xl border border-cyan-400/20 bg-[#07111f] p-6">
                <p className="text-sm text-slate-400">
                  {kn ? "ನಿಮ್ಮ ಅಂಕಗಳು" : "Your Score"}
                </p>

                <p className="mt-2 text-5xl font-extrabold text-cyan-300">
                  {score}
                  <span className="text-2xl text-slate-500">/{questions.length}</span>
                </p>

                <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                    style={{ width: `${(score / questions.length) * 100}%` }}
                  />
                </div>
              </div>

              <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-slate-300">
                {score === questions.length
                  ? kn
                    ? "ಅತ್ಯುತ್ತಮ! ನೀವು ಸೈಬರ್ ಸುರಕ್ಷತಾ ಚಾಂಪಿಯನ್."
                    : "Excellent! You are a cyber safety champion."
                  : score >= 3
                    ? kn
                      ? "ಉತ್ತಮ ಕೆಲಸ! ನೀವು ಸೈಬರ್ ಸುರಕ್ಷತೆಯ ಬಗ್ಗೆ ಚೆನ್ನಾಗಿ ತಿಳಿದಿದ್ದೀರಿ."
                      : "Well done! You have a good understanding of cyber safety."
                    : kn
                      ? "ಉತ್ತಮ ಪ್ರಯತ್ನ! ಪಾಠಗಳನ್ನು ಮತ್ತೊಮ್ಮೆ ಓದಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
                      : "Good effort! Review the lessons and try again."}
              </p>

              <button
                onClick={restartQuiz}
                className="mt-8 w-full rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-7 py-4 font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110 sm:w-auto"
              >
                {kn ? "↻ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ" : "↻ Try Again"}
              </button>
            </div>
          ) : (
            <>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-300">
                  {kn ? "ಪ್ರಶ್ನೆ" : "QUESTION"} {current + 1} / {questions.length}
                </span>

                <span className="rounded-full border border-purple-400/20 bg-purple-400/10 px-4 py-2 text-xs font-semibold text-purple-300">
                  ⭐ {kn ? "ಅಂಕಗಳು" : "Score"}: {score}
                </span>
              </div>

              <div className="mb-8">
                <div className="mb-2 flex justify-between text-xs text-slate-400">
                  <span>{kn ? "ಪ್ರಗತಿ" : "Your Progress"}</span>
                  <span>{Math.round(progress)}%</span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-white/5 bg-[#07111f] p-5 sm:p-6">
                <p className="text-xs font-bold tracking-widest text-cyan-400">
                  {kn ? "ಪ್ರಶ್ನೆ" : "QUESTION"} {current + 1}
                </p>

                <h2 className="mt-3 text-lg font-bold leading-8 sm:text-xl">
                  {question.question}
                </h2>
              </div>

              <div className="mt-6 space-y-3">
                {question.options.map((option, index) => {
                  const isSelected = selected === index;
                  const isCorrect = index === question.answer;
                  const showResult = selected !== null;

                  let optionStyle =
                    "border-white/10 bg-[#07111f] hover:border-cyan-400/50";

                  if (showResult && isCorrect) {
                    optionStyle =
                      "border-emerald-400 bg-emerald-400/10 text-emerald-300";
                  } else if (isSelected && !isCorrect) {
                    optionStyle =
                      "border-red-400 bg-red-400/10 text-red-300";
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        if (selected === null) setSelected(index);
                      }}
                      disabled={selected !== null}
                      className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm transition duration-200 disabled:cursor-default sm:p-5 sm:text-base ${optionStyle}`}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-sm font-bold">
                        {String.fromCharCode(65 + index)}
                      </span>

                      <span className="flex-1 leading-6">{option}</span>

                      {showResult && isCorrect && (
                        <span className="shrink-0 text-lg">✓</span>
                      )}

                      {isSelected && !isCorrect && (
                        <span className="shrink-0 text-lg">✕</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <div
                  className={`mt-5 rounded-xl border p-4 ${
                    selected === question.answer
                      ? "border-emerald-400/30 bg-emerald-400/10"
                      : "border-amber-400/30 bg-amber-400/10"
                  }`}
                >
                  <p
                    className={`text-sm font-bold ${
                      selected === question.answer
                        ? "text-emerald-300"
                        : "text-amber-300"
                    }`}
                  >
                    {selected === question.answer
                      ? kn
                        ? "✓ ಸರಿಯಾದ ಉತ್ತರ!"
                        : "✓ Correct Answer!"
                      : kn
                        ? "✕ ತಪ್ಪಾದ ಉತ್ತರ"
                        : "✕ Incorrect Answer"}
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {question.explanation}
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={nextQuestion}
                disabled={selected === null}
                className="mt-7 w-full rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-4 font-bold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {current === questions.length - 1
                  ? kn
                    ? "ರಸಪ್ರಶ್ನೆ ಮುಗಿಸಿ ✓"
                    : "Finish Quiz ✓"
                  : kn
                    ? "ಮುಂದಿನ ಪ್ರಶ್ನೆ →"
                    : "Next Question →"}
              </button>

              <p className="mt-4 text-center text-xs text-slate-500">
                {kn
                  ? "ಮುಂದುವರಿಯಲು ಒಂದು ಉತ್ತರವನ್ನು ಆಯ್ಕೆಮಾಡಿ."
                  : "Select an answer to continue."}
              </p>
            </>
          )}
        </section>

        <footer className="mt-7 text-center text-xs text-slate-500">
          🔒 {kn ? "ಸುರಕ್ಷಿತವಾಗಿರಿ. ಜಾಗರೂಕರಾಗಿರಿ." : "Stay Safe. Stay Aware."}
        </footer>
      </div>
    </main>
  );
}
