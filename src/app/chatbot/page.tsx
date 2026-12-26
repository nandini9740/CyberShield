
"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { speakText, stopSpeaking } from "@/lib/voice";
import { auth, db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type SpeechResultEvent = {
  resultIndex: number;
  results: ArrayLike<{
    isFinal: boolean;
    0: { transcript: string };
  }>;
};

type SpeechRecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechResultEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

export default function ChatbotPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState("English");
  const [speakingIndex, setSpeakingIndex] = useState<number | null>(null);
  const [listening, setListening] = useState(false);
  const [voiceError, setVoiceError] = useState("");

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const savedLanguage = localStorage.getItem("cybershield-language");

    if (savedLanguage === "Kannada" || savedLanguage === "English") {
      setLanguage(savedLanguage);
    }

    return () => {
      stopSpeaking();
      recognitionRef.current?.stop();
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const kn = language === "Kannada";

  async function saveToHistory(question: string, answer: string) {
    const historyItem = {
      id: Date.now().toString(),
      type: "AI Chatbot",
      input: question,
      result: answer,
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
      console.error("Unable to save chatbot history locally:", error);
    }

    const user = auth.currentUser;

    if (user) {
      try {
        await setDoc(
          doc(db, "users", user.uid, "history", historyItem.id),
          historyItem
        );
      } catch (error) {
        console.error("Unable to save chatbot history to Firestore:", error);
      }
    }
  }

  function handleSpeak(content: string, index: number) {
    stopSpeaking();
    speakText(content, language);
    setSpeakingIndex(index);
  }

  function handleStop() {
    stopSpeaking();
    setSpeakingIndex(null);
  }

  function startListening() {
    setVoiceError("");

    const browserWindow = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };

    const SpeechRecognition =
      browserWindow.SpeechRecognition ||
      browserWindow.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceError(
        kn
          ? "ನಿಮ್ಮ ಬ್ರೌಸರ್ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಅನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. Chrome ಬಳಸಿ ಪ್ರಯತ್ನಿಸಿ."
          : "Voice input is not supported in this browser. Please try Chrome."
      );
      return;
    }

    try {
      const recognition = new SpeechRecognition();

      recognition.lang = kn ? "kn-IN" : "en-IN";
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onresult = (event) => {
        let transcript = "";

        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            transcript += event.results[i][0].transcript;
          }
        }

        if (transcript.trim()) {
          setInput((previous) =>
            `${previous} ${transcript.trim()}`.trim()
          );
        }
      };

      recognition.onerror = (event) => {
        setVoiceError(
          event.error === "not-allowed"
            ? kn
              ? "ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿಯನ್ನು ನೀಡಿ."
              : "Please allow microphone access."
            : kn
              ? "ಧ್ವನಿಯನ್ನು ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
              : "Could not recognize your voice. Please try again."
        );
      };

      recognition.onend = () => {
        setListening(false);
        recognitionRef.current = null;
      };

      recognitionRef.current = recognition;
      setListening(true);
      recognition.start();
    } catch {
      setListening(false);
      recognitionRef.current = null;

      setVoiceError(
        kn
          ? "ಮೈಕ್ರೋಫೋನ್ ಪ್ರಾರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ."
          : "Unable to start the microphone."
      );
    }
  }

  function stopListening() {
    recognitionRef.current?.stop();
    setListening(false);
    recognitionRef.current = null;
  }

  async function sendMessage(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const question = input.trim();

    if (!question || loading) return;

    stopListening();
    handleStop();

    const updatedMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: question },
    ];

    setMessages(updatedMessages);
    setInput("");
    setVoiceError("");
    setLoading(true);

    try {
      const response = await fetch("/api/chatbot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: question,
          language,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to get an AI response.");
      }

      if (typeof data.answer !== "string" || !data.answer.trim()) {
        throw new Error("The AI returned an empty response.");
      }

      const answer = data.answer;

      setMessages([
        ...updatedMessages,
        { role: "assistant", content: answer },
      ]);

      await saveToHistory(question, answer);
    } catch (error) {
      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content:
            error instanceof Error
              ? kn
                ? "ಕ್ಷಮಿಸಿ, ಪ್ರತಿಕ್ರಿಯೆ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
                : `Sorry, ${error.message}`
              : kn
                ? "ಕ್ಷಮಿಸಿ, ಏನೋ ತಪ್ಪಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
                : "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050b1d] px-4 py-6 text-white sm:px-6 sm:py-10">
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl">
        <a
          href="/"
          className="inline-flex text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
        >
          {kn ? "← ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ" : "← Back to Home"}
        </a>

        <header className="mt-10 text-center sm:mt-12">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-cyan-400/25 bg-cyan-400/10 text-5xl shadow-[0_0_35px_rgba(34,211,238,0.12)]">
            🤖
          </div>

          <p className="mt-6 text-xs font-bold tracking-[0.25em] text-cyan-400 sm:text-sm">
            {kn ? "ಸೈಬರ್‌ಶೀಲ್ಡ್ AI ಸಹಾಯಕ" : "CYBERSHIELD AI ASSISTANT"}
          </p>

          <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
            {kn ? "ಸೈಬರ್ ಸುರಕ್ಷತಾ ಚಾಟ್‌ಬಾಟ್" : "Cyber Safety Chatbot"}
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
            {kn
              ? "ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ ಮತ್ತು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿರುವುದನ್ನು ಕಲಿಯಿರಿ."
              : "Ask questions and learn how to stay safe online."}
          </p>
        </header>

        <section className="mt-9 rounded-2xl border border-cyan-400/15 bg-gradient-to-br from-[#10243d] to-[#09172b] p-3 shadow-[0_15px_60px_rgba(0,0,0,0.25)] sm:mt-10 sm:p-6">
          <div className="mb-4 flex items-center gap-3 border-b border-white/10 px-2 pb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-xl">
              🛡️
            </span>
            <div>
              <h2 className="text-sm font-bold text-white">
                CyberShield AI
              </h2>
              <p className="mt-1 text-xs text-emerald-400">
                ● {kn ? "ಸೈಬರ್ ಸುರಕ್ಷತಾ ಸಹಾಯಕ" : "Cyber Safety Assistant"}
              </p>
            </div>
          </div>

          <div
            aria-live="polite"
            className="min-h-[350px] max-h-[60vh] space-y-5 overflow-y-auto overscroll-contain px-1 py-3 sm:min-h-[400px] sm:px-2"
          >
            {messages.length === 0 && (
              <div className="flex min-h-[300px] flex-col items-center justify-center px-4 py-10 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10 text-4xl">
                  👋
                </div>

                <p className="mt-5 text-lg font-bold text-cyan-300">
                  {kn
                    ? "ನಮಸ್ಕಾರ! CyberShield AI ಗೆ ಸ್ವಾಗತ."
                    : "Hello! Welcome to CyberShield AI."}
                </p>

                <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">
                  {kn
                    ? "ಫಿಶಿಂಗ್, UPI ವಂಚನೆಗಳು, ಪಾಸ್‌ವರ್ಡ್‌ಗಳು, ಆನ್‌ಲೈನ್ ಗೌಪ್ಯತೆ ಅಥವಾ ಸೈಬರ್ ಸುರಕ್ಷತೆಯ ಬಗ್ಗೆ ನನ್ನನ್ನು ಕೇಳಿ."
                    : "Ask me about phishing, UPI scams, passwords, online privacy or cyber safety."}
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {(kn
                    ? ["ಫಿಶಿಂಗ್ ಎಂದರೇನು?", "UPI ವಂಚನೆಗಳಿಂದ ಹೇಗೆ ತಪ್ಪಿಸಿಕೊಳ್ಳುವುದು?"]
                    : ["What is phishing?", "How can I avoid UPI scams?"]
                  ).map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => setInput(suggestion)}
                      className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-2 text-xs text-cyan-200 transition hover:bg-cyan-400/10"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex min-w-0 ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`min-w-0 max-w-[92%] overflow-hidden rounded-2xl p-4 sm:max-w-[85%] sm:p-5 ${
                    msg.role === "user"
                      ? "rounded-br-sm border border-cyan-400/20 bg-cyan-400/10 text-cyan-100"
                      : "rounded-bl-sm border border-white/10 bg-[#071326] text-slate-200"
                  }`}
                >
                  <p className="mb-3 text-xs font-bold tracking-wider text-cyan-400">
                    {msg.role === "user"
                      ? kn
                        ? "ನೀವು"
                        : "YOU"
                      : "CYBERSHIELD AI"}
                  </p>

                  <div className="prose prose-invert prose-sm max-w-none break-words leading-7 text-slate-200 prose-headings:text-cyan-300 prose-strong:text-white prose-a:text-cyan-300">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>

                  {msg.role === "assistant" && (
                    <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                      <button
                        type="button"
                        onClick={() => handleSpeak(msg.content, index)}
                        className="rounded-lg bg-cyan-400 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-cyan-300"
                      >
                        🔊 {kn ? "ಕೇಳಿ" : "Listen"}
                      </button>

                      <button
                        type="button"
                        onClick={handleStop}
                        className="rounded-lg border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
                      >
                        ⏹ {kn ? "ನಿಲ್ಲಿಸಿ" : "Stop"}
                      </button>

                      {speakingIndex === index && (
                        <span className="self-center text-xs text-cyan-300">
                          {kn ? "ಧ್ವನಿ ಪ್ರಾರಂಭಿಸಲಾಗಿದೆ" : "Voice started"}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-xl border border-cyan-400/15 bg-[#071326] px-5 py-4">
                  <div className="flex items-center gap-3 text-sm text-cyan-300">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-cyan-400/30 border-t-cyan-400" />
                    {kn
                      ? "CyberShield AI ಉತ್ತರವನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತಿದೆ..."
                      : "CyberShield AI is thinking..."}
                  </div>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={sendMessage}
            className="mt-4 border-t border-white/10 pt-4"
          >
            <div className="flex min-w-0 flex-col gap-3 sm:flex-row">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  kn
                    ? "ಸೈಬರ್ ಸುರಕ್ಷತೆಯ ಬಗ್ಗೆ ಪ್ರಶ್ನೆ ಕೇಳಿ..."
                    : "Ask a cybersecurity question..."
                }
                maxLength={3000}
                disabled={loading}
                className="min-w-0 w-full flex-1 rounded-xl border border-white/10 bg-[#050b1d] px-4 py-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 disabled:opacity-50"
              />

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={listening ? stopListening : startListening}
                  disabled={loading}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition disabled:opacity-50 sm:flex-none ${
                    listening
                      ? "bg-red-500 text-white hover:bg-red-400"
                      : "border border-cyan-400/30 bg-cyan-400/5 text-cyan-300 hover:bg-cyan-400/10"
                  }`}
                >
                  {listening
                    ? kn
                      ? "⏹ ನಿಲ್ಲಿಸಿ"
                      : "⏹ Stop"
                    : kn
                      ? "🎤 ಮಾತನಾಡಿ"
                      : "🎤 Speak"}
                </button>

                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-300 px-5 py-3 text-sm font-extrabold text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
                >
                  {kn ? "ಕಳುಹಿಸಿ" : "Send"}
                  <span>➤</span>
                </button>
              </div>
            </div>

            {voiceError && (
              <p role="alert" className="mt-3 text-sm text-red-400">
                {voiceError}
              </p>
            )}

            <p className="mt-4 text-center text-xs leading-5 text-slate-500">
              {kn
                ? "ನಿಮ್ಮ OTP, ಪಾಸ್‌ವರ್ಡ್, UPI PIN ಅಥವಾ ಇತರ ಗೌಪ್ಯ ಮಾಹಿತಿಯನ್ನು ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."
                : "Never share your OTP, password, UPI PIN or other confidential information."}
            </p>
          </form>
        </section>

        <div className="mt-7 text-center">
          <a
            href="/history"
            className="text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
          >
            {kn ? "ನಿಮ್ಮ ಚಾಟ್ ಇತಿಹಾಸ ವೀಕ್ಷಿಸಿ →" : "View Your Chat History →"}
          </a>
        </div>
      </div>
    </main>
  );
}
