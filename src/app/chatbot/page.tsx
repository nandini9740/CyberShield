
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

  const kn = language === "Kannada";

  // Save chatbot conversation to localStorage and Firestore
  async function saveToHistory(question: string, answer: string) {
    const historyItem = {
      id: Date.now().toString(),
      type: "AI Chatbot",
      input: question,
      result: answer,
      date: new Date().toLocaleString(),
    };

    // Save locally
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

    // Save to Firestore
    const user = auth.currentUser;

    if (user) {
      try {
        await setDoc(
          doc(db, "users", user.uid, "history", historyItem.id),
          historyItem
        );

        console.log("Chatbot conversation saved to Firestore successfully.");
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
    setLoading(true);

    try {
      const response = await fetch("/api/chatbot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: question,
          language: language,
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
    <main className="min-h-screen bg-[#07111f] px-5 py-10 text-white">
      <div className="mx-auto max-w-4xl">
        <a href="/" className="text-cyan-400 hover:underline">
          {kn ? "← ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ" : "← Back to Home"}
        </a>

        <div className="mt-12 text-center">
          <div className="text-6xl">🤖</div>

          <p className="mt-5 text-sm font-bold tracking-widest text-cyan-400">
            {kn ? "ಸೈಬರ್‌ಶೀಲ್ಡ್ AI ಸಹಾಯಕ" : "CYBERSHIELD AI ASSISTANT"}
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            {kn ? "ಸೈಬರ್ ಸುರಕ್ಷತಾ ಚಾಟ್‌ಬಾಟ್" : "Cyber Safety Chatbot"}
          </h1>

          <p className="mt-4 text-slate-400">
            {kn
              ? "ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ ಮತ್ತು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿರುವುದನ್ನು ಕಲಿಯಿರಿ."
              : "Ask questions and learn how to stay safe online."}
          </p>
        </div>

        <div className="mt-10 min-h-[350px] space-y-5 rounded-2xl border border-white/10 bg-[#102238] p-6">
          {messages.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-lg font-semibold text-cyan-300">
                {kn
                  ? "ನಮಸ್ಕಾರ! CyberShield AI ಗೆ ಸ್ವಾಗತ."
                  : "Hello! Welcome to CyberShield AI."}
              </p>

              <p className="mt-3 text-sm text-slate-400">
                {kn
                  ? "ಫಿಶಿಂಗ್, UPI ವಂಚನೆಗಳು, ಪಾಸ್‌ವರ್ಡ್‌ಗಳು, ಆನ್‌ಲೈನ್ ಗೌಪ್ಯತೆ ಅಥವಾ ಸೈಬರ್ ಸುರಕ್ಷತೆಯ ಬಗ್ಗೆ ನನ್ನನ್ನು ಕೇಳಿ."
                  : "Ask me about phishing, UPI scams, passwords, online privacy or cyber safety."}
              </p>
            </div>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`rounded-xl p-4 ${
                msg.role === "user"
                  ? "ml-8 bg-cyan-400/10 text-cyan-100"
                  : "mr-8 bg-[#07111f] text-slate-200"
              }`}
            >
              <p className="mb-2 text-xs font-bold text-cyan-400">
                {msg.role === "user"
                  ? kn
                    ? "ನೀವು"
                    : "YOU"
                  : "CYBERSHIELD AI"}
              </p>

              <div className="prose prose-invert prose-sm max-w-none whitespace-pre-wrap">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>

              {msg.role === "assistant" && (
                <div className="mt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => handleSpeak(msg.content, index)}
                    className="rounded-lg bg-cyan-400 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-cyan-300"
                  >
                    🔊 {kn ? "ಕೇಳಿ" : "Listen"}
                  </button>

                  <button
                    type="button"
                    onClick={handleStop}
                    className="rounded-lg border border-white/20 px-4 py-2 text-sm hover:bg-white/10"
                  >
                    ⏹ {kn ? "ನಿಲ್ಲಿಸಿ" : "Stop"}
                  </button>
                </div>
              )}
            </div>
          ))}

          {loading && (
            <p className="text-sm text-cyan-300">
              {kn
                ? "CyberShield AI ಉತ್ತರವನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತಿದೆ..."
                : "CyberShield AI is thinking..."}
            </p>
          )}
        </div>

        <form onSubmit={sendMessage} className="mt-5 flex gap-3">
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
            className="min-w-0 flex-1 rounded-xl border border-white/15 bg-[#102238] px-5 py-4 text-white outline-none focus:border-cyan-400"
          />

          <button
            type="button"
            onClick={listening ? stopListening : startListening}
            disabled={loading}
            className={`rounded-xl px-5 font-bold ${
              listening
                ? "bg-red-500 text-white"
                : "border border-cyan-400 text-cyan-300 hover:bg-cyan-400/10"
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
            className="rounded-xl bg-cyan-400 px-6 font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-50"
          >
            {kn ? "ಕಳುಹಿಸಿ" : "Send"}
          </button>
        </form>

        {voiceError && (
          <p className="mt-3 text-center text-sm text-red-400">
            {voiceError}
          </p>
        )}

        <p className="mt-4 text-center text-xs text-slate-500">
          {kn
            ? "ನಿಮ್ಮ OTP, ಪಾಸ್‌ವರ್ಡ್, UPI PIN ಅಥವಾ ಇತರ ಗೌಪ್ಯ ಮಾಹಿತಿಯನ್ನು ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."
            : "Never share your OTP, password, UPI PIN or other confidential information."}
        </p>
      </div>
    </main>
  );
}
