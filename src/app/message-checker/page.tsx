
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

    // Save to browser history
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

    // Save to Firebase Firestore for signed-in users
    const user = auth.currentUser;

    if (user) {
      try {
        await setDoc(
          doc(db, "users", user.uid, "history", historyItem.id),
          historyItem
        );

        console.log("Message scan saved to Firestore successfully.");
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

    speakText(result, language);
    setSpeaking(true);
  }

  function handleStop() {
    stopSpeaking();
    setSpeaking(false);
  }

  return (
    <main className="min-h-screen bg-[#07111f] px-6 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-cyan-400 hover:underline">
          {kn ? "← ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ" : "← Back to Home"}
        </a>

        <div className="mt-16 text-center">
          <div className="text-6xl">💬</div>

          <p className="mt-6 text-sm font-bold tracking-widest text-cyan-400">
            {kn ? "AI ಸಂದೇಶ ರಕ್ಷಣೆ" : "AI MESSAGE PROTECTION"}
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            {kn ? "ಸಂದೇಶ ವಂಚನೆ ಪರಿಶೀಲಕ" : "Message Scam Checker"}
          </h1>

          <p className="mt-5 leading-7 text-slate-400">
            {kn
              ? "ನಿಮಗೆ ಅನುಮಾನಾಸ್ಪದ SMS, WhatsApp ಸಂದೇಶ ಅಥವಾ ಇಮೇಲ್ ಬಂದಿದೆಯೇ? AI ಬಳಸಿ ವಂಚನೆಯ ಎಚ್ಚರಿಕೆ ಲಕ್ಷಣಗಳನ್ನು ಗುರುತಿಸಲು ಅದನ್ನು ಕೆಳಗೆ ಅಂಟಿಸಿ."
              : "Received a suspicious SMS, WhatsApp message or email? Paste it below to identify possible scam warning signs using AI."}
          </p>
        </div>

        <form
          onSubmit={analyzeMessage}
          className="mt-12 rounded-2xl border border-white/10 bg-[#102238] p-7 shadow-xl"
        >
          <label className="mb-3 block font-semibold">
            {kn
              ? "ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶವನ್ನು ಅಂಟಿಸಿ"
              : "Paste your suspicious message"}
          </label>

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
            className="w-full resize-y rounded-xl border border-white/15 bg-[#07111f] px-5 py-4 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400 disabled:opacity-50"
          />

          <p className="mt-2 text-right text-xs text-slate-500">
            {message.length}/5000 {kn ? "ಅಕ್ಷರಗಳು" : "characters"}
          </p>

          <button
            type="submit"
            disabled={loading}
            className="mt-5 w-full rounded-xl bg-cyan-400 px-6 py-4 font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading
              ? kn
                ? "AI ಮೂಲಕ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ..."
                : "Analyzing with AI..."
              : kn
                ? "ಸಂದೇಶ ಪರಿಶೀಲಿಸಿ →"
                : "Check Message →"}
          </button>

          {result && (
            <div
              role="status"
              className="mt-6 rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-5 text-sm leading-7 text-cyan-100"
            >
              <h2 className="mb-2 font-bold text-cyan-300">
                {kn ? "Groq AI ವಿಶ್ಲೇಷಣೆ" : "Groq AI Analysis"}
              </h2>

              <div className="prose prose-invert prose-sm max-w-none text-cyan-100">
                <ReactMarkdown>{result}</ReactMarkdown>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleSpeak}
                  className="rounded-lg bg-cyan-400 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-300"
                >
                  🔊 {kn ? "ಕೇಳಿ" : "Listen"}
                </button>

                <button
                  type="button"
                  onClick={handleStop}
                  className="rounded-lg border border-white/20 px-5 py-3 font-semibold text-white hover:bg-white/10"
                >
                  ⏹ {kn ? "ನಿಲ್ಲಿಸಿ" : "Stop"}
                </button>
              </div>

              <p className="mt-2 text-xs text-slate-400">
                {speaking
                  ? kn
                    ? "ಧ್ವನಿ ಪ್ಲೇ ಆಗುತ್ತಿದೆ..."
                    : "Voice playback started. Press Stop to cancel."
                  : kn
                    ? "ವಿಶ್ಲೇಷಣೆಯನ್ನು ಕೇಳಲು ಬಟನ್ ಒತ್ತಿರಿ."
                    : "Press Listen to hear the analysis."}
              </p>
            </div>
          )}

          <p className="mt-5 text-xs leading-5 text-slate-500">
            {kn
              ? "AI ವಿಶ್ಲೇಷಣೆ ಮಾರ್ಗದರ್ಶನವನ್ನು ಮಾತ್ರ ನೀಡುತ್ತದೆ; ಸಂಪೂರ್ಣ ಖಾತರಿ ಅಲ್ಲ. OTP, ಪಾಸ್‌ವರ್ಡ್, UPI PIN ಅಥವಾ ಇತರ ಗೌಪ್ಯ ಮಾಹಿತಿಯನ್ನು ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಹೊಂದಿರುವ ಖಾಸಗಿ ಸಂದೇಶಗಳನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಬೇಡಿ."
              : "AI analysis provides guidance, not a guarantee. Never share OTPs, passwords, UPI PINs or other confidential information. Avoid entering private messages containing personal information."}
          </p>
        </form>
      </div>
    </main>
  );
}
