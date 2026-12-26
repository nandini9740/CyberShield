
"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { speakText, stopSpeaking } from "@/lib/voice";
import { auth, db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";

export default function MessageChecker() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState("English");
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem("cybershield-language");
    if (savedLanguage === "Kannada" || savedLanguage === "English") {
      setLanguage(savedLanguage);
    }

    return () => stopSpeaking();
  }, []);

  const kn = language === "Kannada";

  async function saveToHistory(input: string, analysis: string) {
    const historyItem = {
      id: Date.now().toString(),
      type: "Message Scam Checker",
      input,
      result: analysis,
      date: new Date().toLocaleString(),
    };

    try {
      const saved = localStorage.getItem("cybershield-history");
      const history = saved ? JSON.parse(saved) : [];

      history.unshift(historyItem);

      localStorage.setItem(
        "cybershield-history",
        JSON.stringify(history.slice(0, 100))
      );
    } catch (error) {
      console.error("Unable to save message history locally:", error);
    }

    const user = auth.currentUser;

    if (user) {
      try {
        await setDoc(
          doc(db, "users", user.uid, "history", historyItem.id),
          historyItem
        );
      } catch (error) {
        console.error("Unable to save message history to Firestore:", error);
      }
    }
  }

  async function analyzeMessage(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    stopSpeaking();
    setSpeaking(false);

    const submittedMessage = message.trim();

    if (submittedMessage.length < 10) {
      setResult(
        kn
          ? "ದಯವಿಟ್ಟು ವಿಶ್ಲೇಷಣೆಗಾಗಿ ಸ್ವಲ್ಪ ಉದ್ದವಾದ ಸಂದೇಶವನ್ನು ನಮೂದಿಸಿ."
          : "Please enter a longer message to analyze."
      );
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const response = await fetch("/api/analyze-message", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: submittedMessage }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Message analysis failed.");
      }

      const analysis = data.analysis;

      if (typeof analysis !== "string" || !analysis.trim()) {
        throw new Error("The AI returned an empty analysis.");
      }

      setResult(analysis);
      await saveToHistory(submittedMessage, analysis);
    } catch (error) {
      setResult(
        error instanceof Error
          ? kn
            ? "ಸಂದೇಶ ವಿಶ್ಲೇಷಣೆ ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
            : error.message
          : kn
            ? "ಸಂದೇಶವನ್ನು ವಿಶ್ಲೇಷಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
            : "Unable to analyze the message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleSpeak() {
    if (!result) return;

    stopSpeaking();
    speakText(result, language);
    setSpeaking(true);
  }

  function handleStop() {
    stopSpeaking();
    setSpeaking(false);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050b1d] px-4 py-7 text-white sm:px-6 sm:py-12">
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
        >
          {kn ? "← ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ" : "← Back to Home"}
        </a>

        <div className="mt-12 text-center sm:mt-16">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-cyan-400/25 bg-cyan-400/10 text-5xl shadow-[0_0_35px_rgba(34,211,238,0.12)]">
            💬
          </div>

          <p className="mt-7 text-xs font-bold tracking-[0.25em] text-cyan-400 sm:text-sm">
            {kn ? "AI ಸಂದೇಶ ರಕ್ಷಣೆ" : "AI MESSAGE PROTECTION"}
          </p>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
            {kn ? "ಸಂದೇಶ ವಂಚನೆ ಪರಿಶೀಲಕ" : "Message Scam Checker"}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            {kn
              ? "ನಿಮಗೆ ಅನುಮಾನಾಸ್ಪದ SMS, WhatsApp ಸಂದೇಶ ಅಥವಾ ಇಮೇಲ್ ಬಂದಿದೆಯೇ? AI ಬಳಸಿ ವಂಚನೆಯ ಎಚ್ಚರಿಕೆ ಲಕ್ಷಣಗಳನ್ನು ಗುರುತಿಸಲು ಅದನ್ನು ಕೆಳಗೆ ಅಂಟಿಸಿ."
              : "Received a suspicious SMS, WhatsApp message or email? Paste it below to identify possible scam warning signs using AI."}
          </p>
        </div>

        <form
          onSubmit={analyzeMessage}
          className="mt-10 rounded-2xl border border-cyan-400/15 bg-gradient-to-br from-[#10243d] to-[#09172b] p-5 shadow-[0_15px_60px_rgba(0,0,0,0.25)] sm:mt-12 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-2xl">
              📝
            </span>

            <div>
              <h2 className="font-bold">
                {kn
                  ? "ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶವನ್ನು ಅಂಟಿಸಿ"
                  : "Paste Your Suspicious Message"}
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                {kn
                  ? "AI ವಿಶ್ಲೇಷಣೆಗಾಗಿ ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ನಮೂದಿಸಿ."
                  : "Enter your message for AI-powered analysis."}
              </p>
            </div>
          </div>

          <textarea
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setResult("");
              stopSpeaking();
              setSpeaking(false);
            }}
            placeholder={
              kn
                ? "ಉದಾಹರಣೆ: ಅಭಿನಂದನೆಗಳು! ನೀವು ಬಹುಮಾನ ಗೆದ್ದಿದ್ದೀರಿ. ಈಗಲೇ ಪಡೆಯಲು ಇಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿ..."
                : "Example: Congratulations! You have won a prize. Click here to claim now..."
            }
            rows={7}
            maxLength={5000}
            disabled={loading}
            className="mt-7 w-full min-w-0 resize-y rounded-xl border border-white/10 bg-[#050b1d] px-4 py-4 text-sm leading-7 text-white outline-none placeholder:text-slate-500 transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 disabled:opacity-50 sm:px-5"
          />

          <div className="mt-2 flex justify-between gap-3 text-xs text-slate-500">
            <span>
              {kn ? "ಗರಿಷ್ಠ 5000 ಅಕ್ಷರಗಳು" : "Maximum 5000 characters"}
            </span>
            <span className="shrink-0">{message.length}/5000</span>
          </div>

          <button
            type="submit"
            disabled={loading || !message.trim()}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-300 px-5 py-4 text-sm font-extrabold text-[#04111f] shadow-lg shadow-cyan-400/10 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-900/30 border-t-slate-900" />
                {kn ? "AI ಮೂಲಕ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ..." : "Analyzing with AI..."}
              </>
            ) : (
              <>
                {kn ? "ಸಂದೇಶ ಪರಿಶೀಲಿಸಿ" : "Check Message"}
                <span>→</span>
              </>
            )}
          </button>

          {loading && (
            <p className="mt-4 text-center text-xs text-cyan-300">
              {kn
                ? "ದಯವಿಟ್ಟು AI ವಿಶ್ಲೇಷಣೆ ಪೂರ್ಣಗೊಳ್ಳುವವರೆಗೆ ಕಾಯಿರಿ."
                : "Please wait while AI analyzes your message."}
            </p>
          )}

          {result && (
            <section
              role="status"
              aria-live="polite"
              className="mt-7 rounded-2xl border border-cyan-400/20 bg-[#071326] p-5 sm:p-7"
            >
              <div className="flex flex-wrap items-center gap-3 border-b border-white/10 pb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-xl">
                  🤖
                </span>
                <div>
                  <h2 className="font-bold text-cyan-300">
                    {kn ? "Groq AI ವಿಶ್ಲೇಷಣೆ" : "Groq AI Analysis"}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    {kn ? "ಸಂದೇಶದ ಭದ್ರತಾ ಮೌಲ್ಯಮಾಪನ" : "Message security assessment"}
                  </p>
                </div>
              </div>

              <div className="prose prose-invert prose-sm mt-5 max-w-none break-words leading-7 text-slate-200 prose-headings:text-cyan-300 prose-strong:text-white prose-a:text-cyan-300">
                <ReactMarkdown>{result}</ReactMarkdown>
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={handleSpeak}
                  className="flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
                >
                  🔊 {kn ? "ಕೇಳಿ" : "Listen"}
                </button>

                <button
                  type="button"
                  onClick={handleStop}
                  className="flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-red-400/50 hover:bg-red-400/10"
                >
                  ⏹ {kn ? "ನಿಲ್ಲಿಸಿ" : "Stop"}
                </button>
              </div>

              <p className="mt-3 text-xs text-slate-500">
                {speaking
                  ? kn
                    ? "ಧ್ವನಿ ಪ್ಲೇ ಆಗುತ್ತಿದೆ..."
                    : "Voice playback started. Press Stop to cancel."
                  : kn
                    ? "ವಿಶ್ಲೇಷಣೆಯನ್ನು ಕೇಳಲು ಬಟನ್ ಒತ್ತಿರಿ."
                    : "Press Listen to hear the analysis."}
              </p>
            </section>
          )}

          <div className="mt-6 rounded-xl border border-yellow-400/15 bg-yellow-400/5 p-4">
            <div className="flex items-start gap-3">
              <span className="text-xl">⚠️</span>
              <p className="text-xs leading-6 text-slate-400">
                {kn
                  ? "AI ವಿಶ್ಲೇಷಣೆ ಮಾರ್ಗದರ್ಶನವನ್ನು ಮಾತ್ರ ನೀಡುತ್ತದೆ; ಸಂಪೂರ್ಣ ಖಾತರಿ ಅಲ್ಲ. OTP, ಪಾಸ್‌ವರ್ಡ್, UPI PIN ಅಥವಾ ಇತರ ಗೌಪ್ಯ ಮಾಹಿತಿಯನ್ನು ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಹೊಂದಿರುವ ಖಾಸಗಿ ಸಂದೇಶಗಳನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಬೇಡಿ."
                  : "AI analysis provides guidance, not a guarantee. Never share OTPs, passwords, UPI PINs or other confidential information. Avoid entering private messages containing personal information."}
              </p>
            </div>
          </div>
        </form>

        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {[
            ["🤖", kn ? "AI ಸಂದೇಶ ವಿಶ್ಲೇಷಣೆ" : "AI Message Analysis"],
            ["🔊", kn ? "ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ" : "Voice Guidance"],
            ["🛡️", kn ? "ವಂಚನೆ ಜಾಗೃತಿ" : "Scam Awareness"],
          ].map(([icon, title]) => (
            <div
              key={title}
              className="flex items-center justify-center gap-3 rounded-xl border border-cyan-400/10 bg-[#0d1d33] p-4"
            >
              <span className="text-2xl">{icon}</span>
              <p className="text-sm font-semibold text-slate-300">{title}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="/history"
            className="text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
          >
            {kn ? "ನಿಮ್ಮ ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ ವೀಕ್ಷಿಸಿ →" : "View Your Scan History →"}
          </a>
        </div>
      </div>
    </main>
  );
}
