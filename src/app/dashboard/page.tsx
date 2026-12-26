
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged } from "firebase/auth";
import ReactMarkdown from "react-markdown";
import { collection, getDocs } from "firebase/firestore";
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

    if (savedLanguage === "Kannada" || savedLanguage === "English") {
      setLanguage(savedLanguage);
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setLoading(true);
      setError("");

      try {
        if (user) {
          const historyRef = collection(db, "users", user.uid, "history");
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
              const parsed = JSON.parse(savedHistory);
              setHistory(Array.isArray(parsed) ? parsed : []);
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
      color: "text-cyan-300",
      border: "border-cyan-400/20",
      background: "bg-cyan-400/10",
    },
    {
      title: kannada ? "URL ಸ್ಕ್ಯಾನ್‌ಗಳು" : "URL Scans",
      value: urlScans.length,
      icon: "🔗",
      color: "text-blue-300",
      border: "border-blue-400/20",
      background: "bg-blue-400/10",
    },
    {
      title: kannada ? "ಸಂದೇಶ ಪರಿಶೀಲನೆಗಳು" : "Message Checks",
      value: messageChecks.length,
      icon: "💬",
      color: "text-purple-300",
      border: "border-purple-400/20",
      background: "bg-purple-400/10",
    },
    {
      title: kannada ? "ಅಪಾಯಕಾರಿ URL ಗಳು" : "Malicious URLs",
      value: malicious,
      icon: "🚨",
      color: "text-red-300",
      border: "border-red-400/20",
      background: "bg-red-400/10",
    },
  ];

  const resultStats = [
    {
      label: kannada ? "ಸುರಕ್ಷಿತ" : "No malicious detections",
      value: safe,
      color: "bg-emerald-400",
      textColor: "text-emerald-300",
    },
    {
      label: kannada ? "ಅನುಮಾನಾಸ್ಪದ" : "Suspicious",
      value: suspicious,
      color: "bg-amber-400",
      textColor: "text-amber-300",
    },
    {
      label: kannada ? "ಅಪಾಯಕಾರಿ" : "Malicious",
      value: malicious,
      color: "bg-red-400",
      textColor: "text-red-300",
    },
  ];

  const quickLinks = [
    {
      href: "/scan-url",
      icon: "🔗",
      title: kannada ? "ಲಿಂಕ್ ಸುರಕ್ಷತಾ ಸ್ಕ್ಯಾನರ್" : "Link Safety Scanner",
      description: kannada
        ? "ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ"
        : "Check suspicious website links",
    },
    {
      href: "/message-checker",
      icon: "💬",
      title: kannada ? "ಸಂದೇಶ ವಂಚನೆ ಪರಿಶೀಲಕ" : "Message Scam Checker",
      description: kannada
        ? "ಸಂದೇಶಗಳಲ್ಲಿನ ವಂಚನೆಗಳನ್ನು ಗುರುತಿಸಿ"
        : "Identify suspicious messages",
    },
    {
      href: "/history",
      icon: "📋",
      title: kannada ? "ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ" : "View Scan History",
      description: kannada
        ? "ಹಿಂದಿನ ಪರಿಶೀಲನೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ"
        : "Review your previous activities",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050b1d] px-4 py-7 text-white sm:px-6 sm:py-10">
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 top-96 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <header className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-[0.3em] text-cyan-400">
              CYBERSHIELD
            </p>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {kannada ? "ಭದ್ರತಾ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್" : "Security Dashboard"}
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
              {kannada
                ? "ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆಯ ಚಟುವಟಿಕೆಗಳ ಅವಲೋಕನ."
                : "An overview of your digital safety activities."}
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex w-fit shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-5 py-3 text-sm font-bold text-cyan-300 transition hover:bg-cyan-400/20"
          >
            {kannada ? "← ಮುಖಪುಟ" : "← Home"}
          </Link>
        </header>

        {loading ? (
          <div className="rounded-2xl border border-cyan-400/15 bg-[#0d1930] px-5 py-16 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />
            <p className="mt-5 text-sm text-cyan-300">
              {kannada
                ? "ಚಟುವಟಿಕೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ..."
                : "Loading your activity..."}
            </p>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-400/20 bg-red-400/10 px-5 py-12 text-center">
            <span className="text-4xl">⚠️</span>
            <p className="mt-4 text-sm text-red-300">{error}</p>
          </div>
        ) : (
          <>
            <section>
              <div className="mb-4">
                <p className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                  {kannada ? "ಚಟುವಟಿಕೆಗಳ ಅವಲೋಕನ" : "ACTIVITY OVERVIEW"}
                </p>
                <h2 className="mt-2 text-xl font-bold">
                  {kannada ? "ನಿಮ್ಮ ಭದ್ರತಾ ಅಂಕಿಅಂಶಗಳು" : "Your Security Statistics"}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                  <div
                    key={stat.title}
                    className={`rounded-2xl border ${stat.border} bg-[#0d1930]/95 p-5 shadow-lg shadow-black/10 transition hover:-translate-y-1`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm leading-5 text-slate-400">
                        {stat.title}
                      </p>

                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${stat.background} text-xl`}
                      >
                        {stat.icon}
                      </span>
                    </div>

                    <h3 className={`mt-5 text-4xl font-extrabold ${stat.color}`}>
                      {stat.value}
                    </h3>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#0d1930]/95 p-5 shadow-lg shadow-black/10 sm:p-6">
                <div className="mb-7">
                  <p className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                    {kannada ? "ಸ್ಕ್ಯಾನ್ ವಿಶ್ಲೇಷಣೆ" : "SCAN ANALYTICS"}
                  </p>

                  <h2 className="mt-2 text-xl font-bold">
                    {kannada ? "URL ಸ್ಕ್ಯಾನ್ ಫಲಿತಾಂಶಗಳು" : "URL Scan Results"}
                  </h2>

                  <p className="mt-2 text-sm text-slate-400">
                    {kannada
                      ? `ಒಟ್ಟು ${urlScans.length} ಸ್ಕ್ಯಾನ್‌ಗಳು`
                      : `${urlScans.length} total URL scans`}
                  </p>
                </div>

                {urlScans.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-white/10 bg-[#07111f] px-4 py-10 text-center">
                    <span className="text-3xl">🔍</span>
                    <p className="mt-3 text-sm text-slate-400">
                      {kannada
                        ? "ಇನ್ನೂ URL ಸ್ಕ್ಯಾನ್‌ಗಳಿಲ್ಲ."
                        : "No URL scans yet."}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {resultStats.map((item) => (
                      <div key={item.label}>
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm">
                          <span className="text-slate-300">{item.label}</span>
                          <span className={`font-bold ${item.textColor}`}>
                            {item.value} (
                            {Math.round((item.value / urlScans.length) * 100)}%)
                          </span>
                        </div>

                        <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800">
                          <div
                            className={`h-full rounded-full ${item.color} transition-all duration-700`}
                            style={{
                              width: `${(item.value / urlScans.length) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0d1930]/95 p-5 shadow-lg shadow-black/10 sm:p-6">
                <p className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                  {kannada ? "ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು" : "QUICK LINKS"}
                </p>

                <h2 className="mt-2 text-xl font-bold">
                  {kannada ? "ತ್ವರಿತ ಪ್ರವೇಶ" : "Quick Access"}
                </h2>

                <div className="mt-6 space-y-3">
                  {quickLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group flex min-w-0 items-center gap-4 rounded-xl border border-white/5 bg-[#07111f] p-4 transition hover:border-cyan-400/30 hover:bg-[#12243d]"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-2xl">
                        {item.icon}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block break-words text-sm font-bold text-slate-100">
                          {item.title}
                        </span>
                        <span className="mt-1 block break-words text-xs leading-5 text-slate-400">
                          {item.description}
                        </span>
                      </span>

                      <span className="shrink-0 text-cyan-400 transition group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            <section className="mt-8 rounded-2xl border border-white/10 bg-[#0d1930]/95 p-5 shadow-lg shadow-black/10 sm:p-6">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                    {kannada ? "ಇತ್ತೀಚಿನ ದಾಖಲೆಗಳು" : "LATEST RECORDS"}
                  </p>

                  <h2 className="mt-2 text-xl font-bold">
                    {kannada ? "ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆಗಳು" : "Recent Security Activity"}
                  </h2>
                </div>

                <Link
                  href="/history"
                  className="rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-400/20 sm:text-sm"
                >
                  {kannada ? "ಎಲ್ಲವನ್ನೂ ವೀಕ್ಷಿಸಿ →" : "View All →"}
                </Link>
              </div>

              {history.length === 0 ? (
                <div className="rounded-xl border border-dashed border-white/10 bg-[#07111f] px-4 py-12 text-center">
                  <span className="text-4xl">🔍</span>

                  <p className="mt-4 text-sm font-semibold text-slate-300">
                    {kannada
                      ? "ಇನ್ನೂ ಯಾವುದೇ ಚಟುವಟಿಕೆಗಳಿಲ್ಲ."
                      : "No security activity yet."}
                  </p>

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    {kannada
                      ? "ನಿಮ್ಮ ಮೊದಲ URL ಅಥವಾ ಸಂದೇಶವನ್ನು ಪರಿಶೀಲಿಸಿ."
                      : "Start by scanning a URL or checking a message."}
                  </p>

                  <Link
                    href="/scan-url"
                    className="mt-5 inline-flex rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
                  >
                    {kannada ? "URL ಸ್ಕ್ಯಾನ್ ಮಾಡಿ" : "Scan a URL"}
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {history.slice(0, 5).map((item) => (
                    <article
                      key={item.id}
                      className="min-w-0 rounded-xl border border-white/5 bg-[#07111f] p-4 sm:p-5"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-xl">
                          {item.type === "URL Scanner"
                            ? "🔗"
                            : item.type === "AI Chatbot"
                              ? "🤖"
                              : "💬"}
                        </span>

                        <div className="min-w-0 flex-1">
                          <h3 className="break-words text-sm font-bold text-slate-100">
                            {item.type}
                          </h3>

                          <p className="mt-2 break-all text-sm leading-6 text-slate-400">
                            {item.input}
                          </p>

                          <p className="mt-2 text-xs text-slate-500">
                            {item.date && !Number.isNaN(new Date(item.date).getTime())
                              ? new Date(item.date).toLocaleString()
                              : ""}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 min-w-0 border-t border-white/10 pt-4">
                        <p className="mb-2 text-xs font-bold tracking-wider text-cyan-400">
                          {kannada ? "ಫಲಿತಾಂಶ" : "RESULT"}
                        </p>

                        <div className="min-w-0 break-words text-sm leading-7 text-slate-300 [&_a]:break-all [&_a]:text-cyan-300 [&_blockquote]:border-l-2 [&_blockquote]:border-cyan-400 [&_blockquote]:pl-3 [&_li]:ml-4 [&_li]:list-disc [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-2 [&_strong]:font-bold [&_strong]:text-white [&_ul]:list-disc [&_ul]:pl-5">
                          <ReactMarkdown>{item.result}</ReactMarkdown>
                        </div>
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
              : "Your activity is stored in your account's history."}
          </p>

          <p className="mt-1 text-xs text-slate-600">
            CYBERSHIELD · Stay Safe. Stay Aware.
          </p>
        </footer>
      </div>
    </main>
  );
}
