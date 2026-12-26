
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
} from "firebase/firestore";

type HistoryItem = {
  id: string;
  type: string;
  input: string;
  result: string;
  date: string;
};

export default function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [language, setLanguage] = useState("English");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const selectedLanguage =
      localStorage.getItem("cybershield-language") || "English";

    setLanguage(selectedLanguage);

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

          const cloudHistory: HistoryItem[] = snapshot.docs.map(
            (document) => {
              const data = document.data();

              return {
                id: document.id,
                type: data.type || "",
                input: data.input || "",
                result: data.result || "",
                date: data.date || "",
              };
            }
          );

          cloudHistory.sort(
            (a, b) =>
              new Date(b.date).getTime() -
              new Date(a.date).getTime()
          );

          setHistory(cloudHistory);
        } else {
          try {
            const savedHistory = localStorage.getItem(
              "cybershield-history"
            );

            if (savedHistory) {
              const parsed = JSON.parse(savedHistory);
              setHistory(Array.isArray(parsed) ? parsed : []);
            } else {
              setHistory([]);
            }
          } catch {
            setHistory([]);
          }
        }
      } catch (err) {
        console.error("Unable to load history:", err);
        setError(
          kannada
            ? "ಇತಿಹಾಸವನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
            : "Unable to load history. Please refresh and try again."
        );
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const kannada = language === "Kannada";

  const urlScans = history.filter(
    (item) => item.type === "URL Scanner"
  ).length;

  const messageScans = history.filter(
    (item) => item.type === "Message Scam Checker"
  ).length;

  const chatbotChats = history.filter(
    (item) => item.type === "AI Chatbot"
  ).length;

  const statistics = [
    {
      title: kannada ? "ಒಟ್ಟು ಚಟುವಟಿಕೆಗಳು" : "Total Activities",
      value: history.length,
      icon: "📊",
      color: "text-cyan-300",
      border: "border-cyan-400/20",
      background: "bg-cyan-400/10",
    },
    {
      title: kannada ? "URL ಪರಿಶೀಲನೆಗಳು" : "URL Scans",
      value: urlScans,
      icon: "🔗",
      color: "text-blue-300",
      border: "border-blue-400/20",
      background: "bg-blue-400/10",
    },
    {
      title: kannada ? "ಸಂದೇಶ ಪರಿಶೀಲನೆಗಳು" : "Message Checks",
      value: messageScans,
      icon: "💬",
      color: "text-purple-300",
      border: "border-purple-400/20",
      background: "bg-purple-400/10",
    },
  ];

  async function deleteItem(id: string) {
    const confirmed = window.confirm(
      kannada
        ? "ಈ ದಾಖಲೆ ಅಳಿಸಲು ಖಚಿತವೇ?"
        : "Are you sure you want to delete this record?"
    );

    if (!confirmed) return;

    try {
      const user = auth.currentUser;

      if (user) {
        await deleteDoc(
          doc(db, "users", user.uid, "history", id)
        );
      }

      const updated = history.filter((item) => item.id !== id);

      setHistory(updated);

      if (!user) {
        localStorage.setItem(
          "cybershield-history",
          JSON.stringify(updated)
        );
      }
    } catch (err) {
      console.error("Unable to delete history item:", err);

      window.alert(
        kannada
          ? "ಇತಿಹಾಸವನ್ನು ಅಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ."
          : "Unable to delete this history record. Please try again."
      );
    }
  }

  async function clearHistory() {
    const confirmed = window.confirm(
      kannada
        ? "ನಿಮ್ಮ ಎಲ್ಲಾ ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸವನ್ನು ಅಳಿಸಲು ಖಚಿತವೇ? ಈ ಕ್ರಿಯೆಯನ್ನು ಹಿಂತಿರುಗಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ."
        : "Are you sure you want to delete all scan history? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      const user = auth.currentUser;

      if (user) {
        const historyRef = collection(
          db,
          "users",
          user.uid,
          "history"
        );

        const snapshot = await getDocs(historyRef);

        await Promise.all(
          snapshot.docs.map((document) =>
            deleteDoc(document.ref)
          )
        );
      }

      setHistory([]);
      localStorage.removeItem("cybershield-history");
    } catch (err) {
      console.error("Unable to clear history:", err);

      window.alert(
        kannada
          ? "ಇತಿಹಾಸವನ್ನು ಅಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
          : "Unable to clear history. Please try again."
      );
    }
  }

  function getActivityIcon(type: string) {
    if (type === "URL Scanner") return "🔗";
    if (type === "AI Chatbot") return "🤖";
    if (type === "Message Scam Checker") return "💬";
    return "🛡️";
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050b1d] px-4 py-7 text-white sm:px-6 sm:py-10">
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 top-96 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
        >
          ← {kannada ? "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ" : "Back to Home"}
        </Link>

        <header className="mt-8 mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-[0.3em] text-cyan-400">
              CYBERSHIELD
            </p>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {kannada ? "ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ" : "Scan History"}
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
              {kannada
                ? "ನಿಮ್ಮ ಹಿಂದಿನ ಸ್ಕ್ಯಾನ್ ಮತ್ತು ಭದ್ರತಾ ಚಟುವಟಿಕೆಗಳ ಫಲಿತಾಂಶಗಳನ್ನು ಇಲ್ಲಿ ನೋಡಿ."
                : "View and manage your previous security scans and activities."}
            </p>
          </div>

          {history.length > 0 && !loading && (
            <button
              type="button"
              onClick={clearHistory}
              className="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-xl border border-red-400/30 bg-red-400/10 px-5 py-3 text-sm font-bold text-red-300 transition hover:bg-red-400/20"
            >
              <span>🗑️</span>
              {kannada ? "ಎಲ್ಲವನ್ನೂ ಅಳಿಸಿ" : "Clear All"}
            </button>
          )}
        </header>

        {loading ? (
          <div className="rounded-2xl border border-cyan-400/15 bg-[#0d1930] px-5 py-16 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />

            <p className="mt-5 text-sm text-cyan-300">
              {kannada
                ? "ಇತಿಹಾಸ ಲೋಡ್ ಆಗುತ್ತಿದೆ..."
                : "Loading your history..."}
            </p>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-400/20 bg-red-400/10 px-5 py-12 text-center">
            <span className="text-4xl">⚠️</span>
            <p className="mt-4 text-sm leading-6 text-red-300">
              {error}
            </p>
          </div>
        ) : (
          <>
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {statistics.map((stat) => (
                <div
                  key={stat.title}
                  className={`rounded-2xl border ${stat.border} bg-[#0d1930]/95 p-5 shadow-lg shadow-black/10 transition hover:-translate-y-1`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm text-slate-400">
                      {stat.title}
                    </p>

                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${stat.background} text-2xl`}
                    >
                      {stat.icon}
                    </span>
                  </div>

                  <h2 className={`mt-5 text-4xl font-extrabold ${stat.color}`}>
                    {stat.value}
                  </h2>
                </div>
              ))}
            </section>

            {chatbotChats > 0 && (
              <div className="mt-4 rounded-xl border border-purple-400/20 bg-purple-400/10 px-5 py-4">
                <p className="text-sm text-purple-200">
                  🤖 {kannada ? "ಚಾಟ್‌ಬಾಟ್ ಸಂಭಾಷಣೆಗಳು" : "Chatbot Conversations"}:{" "}
                  <strong>{chatbotChats}</strong>
                </p>
              </div>
            )}

            <section className="mt-9">
              <div className="mb-5">
                <p className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                  {kannada ? "ಹಿಂದಿನ ದಾಖಲೆಗಳು" : "YOUR RECORDS"}
                </p>

                <h2 className="mt-2 text-xl font-bold">
                  {kannada ? "ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆ" : "Recent Activity"}
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  {kannada
                    ? `ಒಟ್ಟು ${history.length} ದಾಖಲೆಗಳು`
                    : `${history.length} saved records`}
                </p>
              </div>

              {history.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/10 bg-[#0d1930] px-5 py-12 text-center sm:py-16">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-cyan-400/10 text-4xl">
                    📋
                  </div>

                  <h3 className="mt-5 text-xl font-bold">
                    {kannada ? "ಇತಿಹಾಸ ಲಭ್ಯವಿಲ್ಲ" : "No Scan History Yet"}
                  </h3>

                  <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-400">
                    {kannada
                      ? "ನೀವು URL ಅಥವಾ ಸಂದೇಶವನ್ನು ಪರಿಶೀಲಿಸಿದಾಗ ಫಲಿತಾಂಶಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ."
                      : "Your URL scans, message checks and chatbot conversations will appear here."}
                  </p>

                  <Link
                    href="/scan-url"
                    className="mt-6 inline-flex rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-bold text-slate-950 transition hover:brightness-110"
                  >
                    {kannada ? "URL ಪರಿಶೀಲಿಸಿ" : "Scan a URL"}
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {history.map((item) => (
                    <article
                      key={item.id}
                      className="min-w-0 rounded-2xl border border-white/10 bg-[#0d1930]/95 p-4 shadow-lg shadow-black/10 sm:p-5"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/10 text-xl">
                          {getActivityIcon(item.type)}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="break-words text-sm font-bold text-cyan-300">
                              {item.type}
                            </span>
                          </div>

                          <p className="mt-2 break-all text-sm leading-6 text-slate-200">
                            {item.input}
                          </p>

                          <p className="mt-2 text-xs text-slate-500">
                            {item.date}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => deleteItem(item.id)}
                          aria-label={kannada ? "ದಾಖಲೆ ಅಳಿಸಿ" : "Delete record"}
                          className="flex shrink-0 items-center gap-1 rounded-lg border border-red-400/20 bg-red-400/10 px-3 py-2 text-xs font-semibold text-red-300 transition hover:bg-red-400/20"
                        >
                          <span>🗑️</span>
                          <span className="hidden sm:inline">
                            {kannada ? "ಅಳಿಸಿ" : "Delete"}
                          </span>
                        </button>
                      </div>

                      <div className="mt-4 min-w-0 border-t border-white/10 pt-4">
                        <p className="mb-2 text-xs font-bold tracking-wider text-cyan-400">
                          {kannada ? "ಫಲಿತಾಂಶ" : "RESULT"}
                        </p>

                        <p className="break-words text-sm leading-7 text-slate-300">
                          {item.result}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        <footer className="mt-9 border-t border-white/5 pt-6 text-center">
          <p className="text-xs leading-6 text-slate-500">
            🔒{" "}
            {kannada
              ? "ನಿಮ್ಮ ಚಟುವಟಿಕೆಗಳು ನಿಮ್ಮ ಖಾತೆಯ ಇತಿಹಾಸದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ."
              : "Your security activity is saved in your account history."}
          </p>

          <p className="mt-1 text-xs text-slate-600">
            CYBERSHIELD · Stay Safe. Stay Aware.
          </p>
        </footer>
      </div>
    </main>
  );
}
