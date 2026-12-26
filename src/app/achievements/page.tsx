
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged } from "firebase/auth";
import { collection, getDocs } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

type HistoryItem = {
  id: string;
  type: string;
  input: string;
  result: string;
  date: string;
};

type Achievement = {
  id: number;
  icon: string;
  title: string;
  titleKn: string;
  description: string;
  descriptionKn: string;
  requirement: number;
  progress: number;
};

export default function AchievementsPage() {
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
        console.error("Achievements loading error:", err);
        setError(
          language === "Kannada"
            ? "ಸಾಧನೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
            : "Unable to load achievements. Please refresh the page."
        );
        setHistory([]);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const kn = language === "Kannada";

  const urlScans = history.filter(
    (item) => item.type === "URL Scanner"
  ).length;

  const messageScans = history.filter(
    (item) => item.type === "Message Scam Checker"
  ).length;

  const totalScans = history.length;

  const achievements: Achievement[] = [
    {
      id: 1,
      icon: "🏆",
      title: "First Step",
      titleKn: "ಮೊದಲ ಹೆಜ್ಜೆ",
      description: "Complete your first security check.",
      descriptionKn: "ನಿಮ್ಮ ಮೊದಲ ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.",
      requirement: 1,
      progress: totalScans,
    },
    {
      id: 2,
      icon: "🔍",
      title: "Security Explorer",
      titleKn: "ಸುರಕ್ಷತಾ ಅನ್ವೇಷಕ",
      description: "Complete 5 security checks.",
      descriptionKn: "5 ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.",
      requirement: 5,
      progress: totalScans,
    },
    {
      id: 3,
      icon: "🛡️",
      title: "Cyber Guardian",
      titleKn: "ಸೈಬರ್ ರಕ್ಷಕ",
      description: "Complete 10 security checks.",
      descriptionKn: "10 ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.",
      requirement: 10,
      progress: totalScans,
    },
    {
      id: 4,
      icon: "🌐",
      title: "Link Detective",
      titleKn: "ಲಿಂಕ್ ಪತ್ತೆದಾರ",
      description: "Scan 5 website links.",
      descriptionKn: "5 ವೆಬ್‌ಸೈಟ್ ಲಿಂಕ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
      requirement: 5,
      progress: urlScans,
    },
    {
      id: 5,
      icon: "💬",
      title: "Scam Spotter",
      titleKn: "ವಂಚನೆ ಪತ್ತೆದಾರ",
      description: "Check 3 suspicious messages.",
      descriptionKn: "3 ಸಂದೇಶಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
      requirement: 3,
      progress: messageScans,
    },
  ];

  const unlockedCount = achievements.filter(
    (item) => item.progress >= item.requirement
  ).length;

  const completionPercentage =
    (unlockedCount / achievements.length) * 100;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050b1d] px-4 py-7 text-white sm:px-6 sm:py-10">
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 top-96 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
        >
          ← {kn ? "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ" : "Back to Home"}
        </Link>

        <header className="py-10 text-center sm:py-12">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl border border-yellow-400/20 bg-yellow-400/10 text-6xl shadow-lg shadow-yellow-500/10">
            🏆
          </div>

          <p className="mt-6 text-xs font-bold tracking-[0.25em] text-cyan-400 sm:text-sm">
            {kn ? "ನಿಮ್ಮ ಸಾಧನೆಗಳು" : "YOUR REWARDS"}
          </p>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {kn ? "ಬ್ಯಾಡ್ಜ್‌ಗಳು ಮತ್ತು ಸಾಧನೆಗಳು" : "Badges & Achievements"}
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-400">
            {kn
              ? "ಸೈಬರ್ ಸುರಕ್ಷತಾ ಚಟುವಟಿಕೆಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ ಬ್ಯಾಡ್ಜ್‌ಗಳನ್ನು ಗಳಿಸಿ."
              : "Complete cybersecurity activities and earn achievement badges."}
          </p>
        </header>

        {loading ? (
          <div className="rounded-2xl border border-cyan-400/15 bg-[#0d1930] px-5 py-16 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />

            <p className="mt-5 text-sm text-cyan-300">
              {kn ? "ಸಾಧನೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ..." : "Loading achievements..."}
            </p>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-400/20 bg-red-400/10 px-5 py-12 text-center">
            <span className="text-4xl">⚠️</span>
            <p className="mt-4 text-sm text-red-300">{error}</p>
          </div>
        ) : (
          <>
            <section className="rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#10243c] to-[#0b1730] p-5 shadow-xl shadow-black/20 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-5">
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                    {kn ? "ಗಳಿಸಿದ ಬ್ಯಾಡ್ಜ್‌ಗಳು" : "BADGES UNLOCKED"}
                  </p>

                  <h2 className="mt-3 text-4xl font-extrabold text-cyan-300 sm:text-5xl">
                    {unlockedCount}
                    <span className="text-2xl text-slate-500">
                      {" "}/ {achievements.length}
                    </span>
                  </h2>

                  <p className="mt-3 text-sm text-slate-400">
                    {kn
                      ? "ನಿಮ್ಮ ಸೈಬರ್ ಸುರಕ್ಷತಾ ಸಾಧನೆಗಳ ಪ್ರಗತಿ"
                      : "Your cybersecurity achievement progress"}
                  </p>
                </div>

                <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-yellow-400/20 bg-yellow-400/10 text-5xl sm:h-24 sm:w-24 sm:text-6xl">
                  🎖️
                </div>
              </div>

              <div className="mt-7">
                <div className="mb-3 flex justify-between text-xs text-slate-400">
                  <span>{kn ? "ಒಟ್ಟು ಪ್ರಗತಿ" : "Overall Progress"}</span>
                  <span>{Math.round(completionPercentage)}%</span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-700"
                    style={{ width: `${completionPercentage}%` }}
                  />
                </div>
              </div>
            </section>

            <section className="mt-10">
              <div className="mb-5">
                <p className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                  {kn ? "ನಿಮ್ಮ ಬಹುಮಾನಗಳು" : "YOUR BADGES"}
                </p>

                <h2 className="mt-2 text-2xl font-bold">
                  {kn ? "ನಿಮ್ಮ ಸಾಧನೆಗಳು" : "Your Achievements"}
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                  {kn
                    ? "ಪ್ರತಿ ಸವಾಲನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ ಹೊಸ ಬ್ಯಾಡ್ಜ್‌ಗಳನ್ನು ಅನ್ಲಾಕ್ ಮಾಡಿ."
                    : "Complete more security activities to unlock new badges."}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {achievements.map((achievement) => {
                  const unlocked =
                    achievement.progress >= achievement.requirement;

                  const progress = Math.min(
                    achievement.progress,
                    achievement.requirement
                  );

                  const percentage =
                    (progress / achievement.requirement) * 100;

                  return (
                    <article
                      key={achievement.id}
                      className={`relative overflow-hidden rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 sm:p-6 ${
                        unlocked
                          ? "border-cyan-400/30 bg-gradient-to-br from-[#102b40] to-[#0d1930] shadow-lg shadow-cyan-500/5"
                          : "border-white/10 bg-[#0d1930]/95"
                      }`}
                    >
                      {unlocked && (
                        <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-cyan-400/10 blur-2xl" />
                      )}

                      <div className="relative flex items-start justify-between gap-3">
                        <div
                          className={`flex h-16 w-16 items-center justify-center rounded-2xl text-4xl ${
                            unlocked
                              ? "border border-cyan-400/20 bg-cyan-400/10"
                              : "border border-white/5 bg-white/5 grayscale"
                          }`}
                        >
                          {unlocked ? achievement.icon : "🔒"}
                        </div>

                        <span
                          className={`rounded-full px-3 py-1.5 text-[10px] font-extrabold tracking-wider ${
                            unlocked
                              ? "border border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                              : "border border-slate-500/20 bg-slate-500/10 text-slate-400"
                          }`}
                        >
                          {unlocked
                            ? kn
                              ? "ಪಡೆದಿದೆ"
                              : "UNLOCKED"
                            : kn
                              ? "ಲಾಕ್ ಆಗಿದೆ"
                              : "LOCKED"}
                        </span>
                      </div>

                      <h3 className="relative mt-5 text-xl font-bold">
                        {kn ? achievement.titleKn : achievement.title}
                      </h3>

                      <p className="relative mt-2 min-h-12 text-sm leading-6 text-slate-400">
                        {kn
                          ? achievement.descriptionKn
                          : achievement.description}
                      </p>

                      <div className="relative mt-6">
                        <div className="mb-3 flex items-center justify-between gap-2 text-xs">
                          <span className="text-slate-400">
                            {kn ? "ಪ್ರಗತಿ" : "Progress"}
                          </span>

                          <span
                            className={
                              unlocked
                                ? "font-bold text-emerald-300"
                                : "font-semibold text-cyan-300"
                            }
                          >
                            {progress}/{achievement.requirement}
                          </span>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                          <div
                            className={`h-full rounded-full transition-all duration-700 ${
                              unlocked
                                ? "bg-gradient-to-r from-emerald-400 to-cyan-400"
                                : "bg-gradient-to-r from-cyan-400 to-blue-500"
                            }`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>

                      {unlocked && (
                        <p className="relative mt-4 text-xs font-semibold text-emerald-300">
                          ✓ {kn ? "ಅಭಿನಂದನೆಗಳು!" : "Congratulations! Achievement earned."}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          </>
        )}

        <section className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/history"
            className="inline-flex items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-6 py-3 text-sm font-bold text-cyan-300 transition hover:bg-cyan-400/20"
          >
            {kn ? "📋 ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ" : "📋 View Scan History"}
          </Link>

          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-bold text-slate-950 transition hover:brightness-110"
          >
            {kn ? "ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ" : "Go to Home"}
          </Link>
        </section>

        <footer className="mt-9 border-t border-white/5 pt-6 text-center">
          <p className="text-xs text-slate-500">
            🏆 {kn ? "ಕಲಿಯಿರಿ. ಸಾಧಿಸಿ. ಸುರಕ್ಷಿತರಾಗಿರಿ." : "Learn. Achieve. Stay Safe."}
          </p>
        </footer>
      </div>
    </main>
  );
}
