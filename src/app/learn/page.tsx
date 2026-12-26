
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
    <main className="min-h-screen bg-[#07111f] px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <a href="/" className="text-cyan-400 hover:underline">
          {kn ? "← ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ" : "← Back to Home"}
        </a>

        <div className="py-14 text-center">
          <div className="text-6xl">📚</div>

          <p className="mt-5 text-sm font-bold tracking-widest text-cyan-400">
            {kn
              ? "ಕಲಿಯಿರಿ • ಗುರುತಿಸಿ • ರಕ್ಷಿಸಿಕೊಳ್ಳಿ"
              : "LEARN • IDENTIFY • PROTECT"}
          </p>

          <h1 className="mt-3 text-4xl font-bold md:text-5xl">
            {kn ? "ಸೈಬರ್ ಕಲಿಕಾ ಕೇಂದ್ರ" : "Cyber Learning Centre"}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            {kn
              ? "ಸಾಮಾನ್ಯ ಆನ್‌ಲೈನ್ ಅಪಾಯಗಳು ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿರುವ ವಿಧಾನಗಳ ಕುರಿತು ಸರಳ ಪಾಠಗಳ ಮೂಲಕ ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಜ್ಞಾನವನ್ನು ಹೆಚ್ಚಿಸಿಕೊಳ್ಳಿ."
              : "Improve your digital safety knowledge through simple lessons about common online threats and ways to stay protected."}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {topics.map((topic) => (
            <article
              key={topic.title}
              className="rounded-2xl border border-white/10 bg-[#102238] p-7"
            >
              <div className="text-4xl">{topic.icon}</div>

              <h2 className="mt-4 text-2xl font-bold">
                {topic.title}
              </h2>

              <p className="mt-3 leading-7 text-slate-400">
                {topic.description}
              </p>

              <h3 className="mt-6 font-semibold text-cyan-300">
                {kn ? "ಸುರಕ್ಷತಾ ಸಲಹೆಗಳು" : "Safety Tips"}
              </h3>

              <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-300">
                {topic.tips.map((tip) => (
                  <li key={tip}>✓ {tip}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
