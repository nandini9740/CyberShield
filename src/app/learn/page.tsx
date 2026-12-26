
"use client";

import { useEffect, useState } from "react";

export default function LearningCentre() {
  const [language, setLanguage] = useState("English");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("cybershield-language");

    if (savedLanguage === "Kannada" || savedLanguage === "English") {
      setLanguage(savedLanguage);
    }
  }, []);

  const kn = language === "Kannada";

  const topics = [
    {
      icon: "🎣",
      number: "01",
      title: kn ? "ಫಿಶಿಂಗ್ ದಾಳಿಗಳು" : "Phishing Attacks",
      description: kn
        ? "ನಕಲಿ ಇಮೇಲ್‌ಗಳು, ಸಂದೇಶಗಳು ಮತ್ತು ವೆಬ್‌ಸೈಟ್‌ಗಳು ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಹೇಗೆ ಕದಿಯುತ್ತವೆ ಎಂಬುದನ್ನು ತಿಳಿಯಿರಿ."
        : "Learn how fake emails, messages and websites steal personal information.",
      tips: kn
        ? [
            "ಕಳುಹಿಸಿದವರ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ಪರಿಶೀಲಿಸಿ.",
            "ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳನ್ನು ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ.",
            "ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಅಥವಾ OTPಗಳನ್ನು ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
          ]
        : [
            "Check the sender's email address.",
            "Avoid clicking unknown links.",
            "Never share passwords or OTPs.",
          ],
    },
    {
      icon: "💳",
      number: "02",
      title: kn ? "UPI ಮತ್ತು ಪಾವತಿ ವಂಚನೆ" : "UPI & Payment Fraud",
      description: kn
        ? "ಸಾಮಾನ್ಯ UPI ವಂಚನೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ ಮತ್ತು ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಪಾವತಿಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡಿ."
        : "Understand common UPI scams and protect your digital payments.",
      tips: kn
        ? [
            "ನಿಮ್ಮ UPI PIN ಅನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
            "ಹಣ ಸ್ವೀಕರಿಸಲು UPI PIN ಅಗತ್ಯವಿಲ್ಲ.",
            "ಪಾವತಿ ವಿನಂತಿಗಳನ್ನು ಅನುಮೋದಿಸುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ.",
          ]
        : [
            "Never share your UPI PIN.",
            "You do not need a PIN to receive money.",
            "Verify payment requests before approving them.",
          ],
    },
    {
      icon: "🛒",
      number: "03",
      title: kn ? "ಆನ್‌ಲೈನ್ ಶಾಪಿಂಗ್ ವಂಚನೆಗಳು" : "Online Shopping Scams",
      description: kn
        ? "ನಕಲಿ ಶಾಪಿಂಗ್ ವೆಬ್‌ಸೈಟ್‌ಗಳು ಮತ್ತು ಅನುಮಾನಾಸ್ಪದ ಕೊಡುಗೆಗಳನ್ನು ಗುರುತಿಸಿ."
        : "Identify fake shopping websites and suspicious offers.",
      tips: kn
        ? [
            "ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸಗಳನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸಿ.",
            "ಅವಾಸ್ತವಿಕ ರಿಯಾಯಿತಿಗಳ ಬಗ್ಗೆ ಎಚ್ಚರದಿಂದಿರಿ.",
            "ವಿಶ್ವಾಸಾರ್ಹ ಪಾವತಿ ವಿಧಾನಗಳನ್ನು ಬಳಸಿ.",
          ]
        : [
            "Check website addresses carefully.",
            "Be cautious of unrealistic discounts.",
            "Use trusted payment methods.",
          ],
    },
    {
      icon: "💼",
      number: "04",
      title: kn ? "ಉದ್ಯೋಗ ಮತ್ತು ಹೂಡಿಕೆ ವಂಚನೆಗಳು" : "Job & Investment Scams",
      description: kn
        ? "ನಕಲಿ ಉದ್ಯೋಗದ ಆಫರ್‌ಗಳು ಮತ್ತು ಖಚಿತ ಲಾಭದ ಭರವಸೆಗಳನ್ನು ಗುರುತಿಸಿ."
        : "Recognize fake job offers and promises of guaranteed returns.",
      tips: kn
        ? [
            "ಪರಿಶೀಲಿಸದ ಉದ್ಯೋಗ ಆಫರ್‌ಗಳಿಗಾಗಿ ಶುಲ್ಕ ಪಾವತಿಸಬೇಡಿ.",
            "ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಕಂಪನಿಗಳ ಬಗ್ಗೆ ತಿಳಿದುಕೊಳ್ಳಿ.",
            "ಖಚಿತ ಲಾಭದ ಹೂಡಿಕೆ ಭರವಸೆಗಳನ್ನು ನಂಬಬೇಡಿ.",
          ]
        : [
            "Do not pay fees for unverified job offers.",
            "Research companies before applying.",
            "Avoid guaranteed-profit investment claims.",
          ],
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050b1d] px-4 py-7 text-white sm:px-6 sm:py-10">
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-20 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <a
          href="/"
          className="inline-flex text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
        >
          {kn ? "← ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ" : "← Back to Home"}
        </a>

        <header className="py-14 text-center sm:py-16">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-cyan-400/25 bg-cyan-400/10 text-5xl shadow-[0_0_35px_rgba(34,211,238,0.12)]">
            📚
          </div>

          <p className="mt-7 text-xs font-bold tracking-[0.25em] text-cyan-400 sm:text-sm">
            {kn
              ? "ಕಲಿಯಿರಿ • ಗುರುತಿಸಿ • ರಕ್ಷಿಸಿಕೊಳ್ಳಿ"
              : "LEARN • IDENTIFY • PROTECT"}
          </p>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
            {kn ? "ಸೈಬರ್ ಕಲಿಕಾ ಕೇಂದ್ರ" : "Cyber Learning Centre"}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            {kn
              ? "ಸಾಮಾನ್ಯ ಆನ್‌ಲೈನ್ ಅಪಾಯಗಳು ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿರುವ ವಿಧಾನಗಳ ಕುರಿತು ಸರಳ ಪಾಠಗಳ ಮೂಲಕ ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಜ್ಞಾನವನ್ನು ಹೆಚ್ಚಿಸಿಕೊಳ್ಳಿ."
              : "Improve your digital safety knowledge through simple lessons about common online threats and ways to stay protected."}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <span className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs font-semibold text-cyan-200">
              🛡️ {kn ? "ಸುರಕ್ಷತಾ ಶಿಕ್ಷಣ" : "Safety Education"}
            </span>
            <span className="rounded-full border border-purple-400/20 bg-purple-400/5 px-4 py-2 text-xs font-semibold text-purple-200">
              📖 {kn ? "4 ಸರಳ ಪಾಠಗಳು" : "4 Simple Lessons"}
            </span>
          </div>
        </header>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              {kn ? "ಕಲಿಕೆಯ ವಿಷಯಗಳು" : "Learning Topics"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {kn
                ? "ಪ್ರತಿಯೊಂದು ವಿಷಯವನ್ನು ಓದಿ ಸುರಕ್ಷತಾ ಸಲಹೆಗಳನ್ನು ಅನುಸರಿಸಿ."
                : "Explore each topic and follow its safety tips."}
            </p>
          </div>

          <span className="rounded-lg border border-white/10 bg-[#10243d] px-3 py-2 text-xs font-semibold text-cyan-300">
            04 {kn ? "ವಿಷಯಗಳು" : "TOPICS"}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {topics.map((topic) => (
            <article
              key={topic.number}
              className="group rounded-2xl border border-cyan-400/15 bg-gradient-to-br from-[#10243d] to-[#09172b] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-1 hover:border-cyan-400/35 sm:p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/15 bg-cyan-400/10 text-3xl">
                  {topic.icon}
                </div>

                <span className="text-sm font-bold tracking-widest text-slate-600">
                  {topic.number}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold leading-snug text-white sm:text-2xl">
                {topic.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                {topic.description}
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <h4 className="flex items-center gap-2 font-bold text-cyan-300">
                  <span>🛡️</span>
                  {kn ? "ಸುರಕ್ಷತಾ ಸಲಹೆಗಳು" : "Safety Tips"}
                </h4>

                <ul className="mt-4 space-y-3">
                  {topic.tips.map((tip, index) => (
                    <li
                      key={tip}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-300"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/10 text-xs font-bold text-emerald-400">
                        ✓
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-10 rounded-2xl border border-cyan-400/15 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 p-6 text-center sm:p-8">
          <div className="text-3xl">🧠</div>

          <h2 className="mt-3 text-xl font-bold">
            {kn ? "ನಿಮ್ಮ ಜ್ಞಾನವನ್ನು ಪರೀಕ್ಷಿಸಿ!" : "Test Your Knowledge!"}
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-400">
            {kn
              ? "ಸೈಬರ್ ಸುರಕ್ಷತೆಯ ಕುರಿತು ನೀವು ಕಲಿತದ್ದನ್ನು ರಸಪ್ರಶ್ನೆಯ ಮೂಲಕ ಪರೀಕ್ಷಿಸಿ."
              : "Take the cybersecurity quiz and test what you have learned."}
          </p>

          <a
            href="/quiz"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            {kn ? "ರಸಪ್ರಶ್ನೆ ಪ್ರಾರಂಭಿಸಿ" : "Start Cyber Quiz"}
            <span>→</span>
          </a>
        </section>

        <div className="mt-8 text-center">
          <a
            href="/"
            className="text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
          >
            {kn ? "← ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ" : "← Return to Home"}
          </a>
        </div>
      </div>
    </main>
  );
}
