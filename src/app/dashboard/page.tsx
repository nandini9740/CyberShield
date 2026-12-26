
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged } from "firebase/auth";
import ReactMarkdown from "react-markdown";
import {
  collection,
  getDocs,
} from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

type HistoryItem = {
  id: string;
  type: string;
  input: string;
  result: string;
  date: string;
};

export default function DashboardPage() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [language, setLanguage] = useState("English");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("cybershield-language");

    if (savedLanguage) {
      setLanguage(savedLanguage);
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setLoading(true);
      setError("");

      try {
        if (user) {
          const historyRef = collection(
            db,
            "users",
            user.uid,
            "history"
          );

          const snapshot = await getDocs(historyRef);

          const cloudHistory: HistoryItem[] = snapshot.docs.map((document) => {
            const data = document.data();

            return {
              id: document.id,
              type: data.type || "",
              input: data.input || "",
              result: data.result || "",
              date: data.date || "",
            };
          });

          cloudHistory.sort(
            (a, b) =>
              new Date(b.date).getTime() - new Date(a.date).getTime()
          );

          setHistory(cloudHistory);
        } else {
          const savedHistory = localStorage.getItem("cybershield-history");

          if (savedHistory) {
            try {
              setHistory(JSON.parse(savedHistory));
            } catch {
              setHistory([]);
            }
          } else {
            setHistory([]);
          }
        }
      } catch (err) {
        console.error("Dashboard history error:", err);
        setError(
          "Unable to load your activity. Please refresh the page."
        );
        setHistory([]);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const kannada = language === "Kannada";

  const urlScans = history.filter(
    (item) => item.type === "URL Scanner"
  );

  const messageChecks = history.filter(
    (item) => item.type === "Message Scam Checker"
  );

  const malicious = urlScans.filter(
    (item) => item.result === "Malicious"
  ).length;

  const suspicious = urlScans.filter(
    (item) => item.result === "Suspicious"
  ).length;

  const safe = urlScans.filter(
    (item) => item.result === "No malicious detections"
  ).length;

  const stats = [
    {
      title: kannada ? "ಒಟ್ಟು ಪರಿಶೀಲನೆಗಳು" : "Total Checks",
      value: history.length,
      icon: "🛡️",
      color: "text-cyan-400",
    },
    {
      title: kannada ? "URL ಸ್ಕ್ಯಾನ್‌ಗಳು" : "URL Scans",
      value: urlScans.length,
      icon: "🔗",
      color: "text-blue-400",
    },
    {
      title: kannada ? "ಸಂದೇಶ ಪರಿಶೀಲನೆಗಳು" : "Message Checks",
      value: messageChecks.length,
      icon: "💬",
      color: "text-purple-400",
    },
    {
      title: kannada ? "ಅಪಾಯಕಾರಿ URL ಗಳು" : "Malicious URLs",
      value: malicious,
      icon: "🚨",
      color: "text-red-400",
    },
  ];

  return (
    <main className="min-h-screen bg-[#07111f] text-white px-5 py-10">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-wrap justify-between items-center gap-4 mb-10">
          <div>
            <p className="text-cyan-400 text-sm font-semibold tracking-widest">
              CYBERSHIELD
            </p>
            <h1 className="text-3xl md:text-4xl font-bold mt-2">
              {kannada ? "ಭದ್ರತಾ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್" : "Security Dashboard"}
            </h1>
            <p className="text-gray-400 mt-2">
              {kannada
                ? "ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆಯ ಚಟುವಟಿಕೆಗಳ ಅವಲೋಕನ."
                : "An overview of your digital safety activities."}
            </p>
          </div>

          <Link
            href="/"
            className="px-5 py-3 rounded-xl bg-cyan-500 text-[#07111f] font-bold hover:bg-cyan-400"
          >
            {kannada ? "← ಮುಖಪುಟ" : "← Home"}
          </Link>
        </div>

        {loading ? (
          <p className="text-center text-cyan-400 py-10">
            {kannada ? "ಚಟುವಟಿಕೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ..." : "Loading your activity..."}
          </p>
        ) : error ? (
          <p className="text-center text-red-400 py-10">{error}</p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
              {stats.map((stat) => (
                <div
                  key={stat.title}
                  className="bg-[#111f32] border border-gray-700 rounded-2xl p-6"
                >
                  <div className="flex justify-between items-center">
                    <p className="text-gray-400 text-sm">{stat.title}</p>
                    <span className="text-2xl">{stat.icon}</span>
                  </div>
                  <h2 className={`text-4xl font-bold mt-5 ${stat.color}`}>
                    {stat.value}
                  </h2>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
              <div className="bg-[#111f32] border border-gray-700 rounded-2xl p-6">
                <h2 className="text-xl font-bold mb-6">
                  {kannada ? "URL ಸ್ಕ್ಯಾನ್ ಫಲಿತಾಂಶಗಳು" : "URL Scan Results"}
                </h2>

                {[
                  {
                    label: kannada ? "ಸುರಕ್ಷಿತ" : "No malicious detections",
                    value: safe,
                    color: "bg-green-500",
                  },
                  {
                    label: kannada ? "ಅನುಮಾನಾಸ್ಪದ" : "Suspicious",
                    value: suspicious,
                    color: "bg-yellow-500",
                  },
                  {
                    label: kannada ? "ಅಪಾಯಕಾರಿ" : "Malicious",
                    value: malicious,
                    color: "bg-red-500",
                  },
                ].map((item) => (
                  <div key={item.label} className="mb-5">
                    <div className="flex justify-between text-sm mb-2">
                      <span>{item.label}</span>
                      <span>{item.value}</span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-gray-700 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{
                          width: `${
                            urlScans.length
                              ? (item.value / urlScans.length) * 100
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-[#111f32] border border-gray-700 rounded-2xl p-6">
                <h2 className="text-xl font-bold mb-4">
                  {kannada ? "ತ್ವರಿತ ಪ್ರವೇಶ" : "Quick Access"}
                </h2>

                <div className="space-y-4">
                  <Link href="/scan-url" className="block p-4 rounded-xl bg-[#1b2c43] hover:bg-[#263d59]">
                    🔗 {kannada ? "ಲಿಂಕ್ ಸುರಕ್ಷತಾ ಸ್ಕ್ಯಾನರ್" : "Link Safety Scanner"} →
                  </Link>

                  <Link href="/message-checker" className="block p-4 rounded-xl bg-[#1b2c43] hover:bg-[#263d59]">
                    💬 {kannada ? "ಸಂದೇಶ ವಂಚನೆ ಪರಿಶೀಲಕ" : "Message Scam Checker"} →
                  </Link>

                  <Link href="/history" className="block p-4 rounded-xl bg-[#1b2c43] hover:bg-[#263d59]">
                    📋 {kannada ? "ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ" : "View Scan History"} →
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-[#111f32] border border-gray-700 rounded-2xl p-6">
              <div className="flex justify-between items-center flex-wrap gap-3 mb-5">
                <h2 className="text-xl font-bold">
                  {kannada ? "ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆಗಳು" : "Recent Security Activity"}
                </h2>

                <Link href="/history" className="text-cyan-400 text-sm hover:underline">
                  {kannada ? "ಎಲ್ಲವನ್ನೂ ವೀಕ್ಷಿಸಿ →" : "View All →"}
                </Link>
              </div>

              {history.length === 0 ? (
                <div className="text-center py-10">
                  <span className="text-4xl">🔍</span>
                  <p className="text-gray-400 mt-4">
                    {kannada
                      ? "ಇನ್ನೂ ಯಾವುದೇ ಚಟುವಟಿಕೆಗಳಿಲ್ಲ."
                      : "No security activity yet."}
                  </p>
                  <p className="text-gray-500 text-sm mt-2">
                    {kannada
                      ? "ನಿಮ್ಮ ಮೊದಲ URL ಅಥವಾ ಸಂದೇಶವನ್ನು ಪರಿಶೀಲಿಸಿ."
                      : "Start by scanning a URL or checking a message."}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {history.slice(0, 5).map((item) => (
                    <div
  key={item.id}
  className="flex flex-col gap-4 p-5 rounded-xl bg-[#1b2c43] w-full min-w-0"
>
  <div className="flex flex-wrap justify-between items-start gap-2">
    <div className="min-w-0">
      <p className="font-semibold">
        {item.type === "URL Scanner"
          ? "🔗"
          : item.type === "AI Chatbot"
            ? "🤖"
            : "💬"}{" "}
        {item.type}
      </p>

      <p className="text-gray-400 text-sm break-all mt-2">
        {item.input}
      </p>

      <p className="text-gray-500 text-xs mt-2">
        {new Date(item.date).toLocaleString()}
      </p>
    </div>
  </div>

  <div className="border-t border-gray-600 pt-3 min-w-0">
    <p className="text-cyan-400 text-sm font-semibold mb-2">
      {kannada ? "ಫಲಿತಾಂಶ" : "Result"}
    </p>

    <div className="text-gray-200 text-sm leading-7 break-words overflow-hidden [&_strong]:font-bold [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-2">
      <ReactMarkdown>
        {item.result}
      </ReactMarkdown>
    </div>
  </div>
</div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        <p className="text-center text-gray-500 text-xs mt-8">
          {kannada
            ? "ನಿಮ್ಮ ಚಟುವಟಿಕೆಗಳು ನಿಮ್ಮ ಖಾತೆಯೊಂದಿಗೆ ಕ್ಲೌಡ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ."
            : "Your activity is stored securely in your account's cloud history."}
        </p>

      </div>
    </main>
  );
}
