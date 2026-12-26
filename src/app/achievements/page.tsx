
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
              setHistory(JSON.parse(savedHistory));
            } catch {
              setHistory([]);
            }
          } else {
            setHistory([]);
          }
        }
      } catch (err) {
        console.error("Achievements loading error:", err);
        setError("Unable to load achievements. Please refresh the page.");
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

  return (
    <main className="min-h-screen bg-[#07111f] px-5 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-cyan-400 hover:underline">
          {kn ? "← ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ" : "← Back to Home"}
        </Link>

        <div className="mt-12 text-center">
          <div className="text-6xl">🏆</div>

          <p className="mt-5 text-sm font-bold tracking-widest text-cyan-400">
            {kn ? "ನಿಮ್ಮ ಸಾಧನೆಗಳು" : "YOUR REWARDS"}
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            {kn ? "ಬ್ಯಾಡ್ಜ್‌ಗಳು ಮತ್ತು ಸಾಧನೆಗಳು" : "Badges & Achievements"}
          </h1>

          <p className="mt-4 text-slate-400">
            {kn
              ? "ಸೈಬರ್ ಸುರಕ್ಷತಾ ಚಟುವಟಿಕೆಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ ಬ್ಯಾಡ್ಜ್‌ಗಳನ್ನು ಗಳಿಸಿ."
              : "Complete cybersecurity activities and earn achievement badges."}
          </p>
        </div>

        {loading ? (
          <p className="mt-12 text-center text-cyan-400">
            {kn ? "ಸಾಧನೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ..." : "Loading achievements..."}
          </p>
        ) : error ? (
          <p className="mt-12 text-center text-red-400">{error}</p>
        ) : (
          <>
            <div className="mt-10 rounded-2xl border border-cyan-400/20 bg-[#102238] p-7">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-400">
                    {kn ? "ಗಳಿಸಿದ ಬ್ಯಾಡ್ಜ್‌ಗಳು" : "BADGES UNLOCKED"}
                  </p>

                  <h2 className="mt-2 text-4xl font-bold text-cyan-300">
                    {unlockedCount} / {achievements.length}
                  </h2>
                </div>

                <div className="text-5xl">🎖️</div>
              </div>

              <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-700">
                <div
                  className="h-full rounded-full bg-cyan-400 transition-all"
                  style={{
                    width: `${(unlockedCount / achievements.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            <h2 className="mt-12 text-2xl font-bold">
              {kn ? "ನಿಮ್ಮ ಬ್ಯಾಡ್ಜ್‌ಗಳು" : "Your Achievements"}
            </h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {achievements.map((achievement) => {
                const unlocked =
                  achievement.progress >= achievement.requirement;

                const progress = Math.min(
                  achievement.progress,
                  achievement.requirement
                );

                return (
                  <div
                    key={achievement.id}
                    className={`rounded-2xl border p-6 ${
                      unlocked
                        ? "border-cyan-400/40 bg-[#102c40]"
                        : "border-white/10 bg-[#102238]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-5xl">
                        {unlocked ? achievement.icon : "🔒"}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          unlocked
                            ? "bg-green-400/15 text-green-300"
                            : "bg-slate-700 text-slate-300"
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

                    <h3 className="mt-5 text-xl font-bold">
                      {kn ? achievement.titleKn : achievement.title}
                    </h3>

                    <p className="mt-2 min-h-12 text-sm text-slate-400">
                      {kn
                        ? achievement.descriptionKn
                        : achievement.description}
                    </p>

                    <div className="mt-5">
                      <div className="mb-2 flex justify-between text-xs text-slate-400">
                        <span>{kn ? "ಪ್ರಗತಿ" : "Progress"}</span>
                        <span>
                          {progress}/{achievement.requirement}
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-slate-700">
                        <div
                          className="h-full rounded-full bg-cyan-400"
                          style={{
                            width: `${
                              (progress / achievement.requirement) * 100
                            }%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Link
            href="/history"
            className="rounded-xl border border-cyan-400 px-6 py-3 font-semibold text-cyan-300 hover:bg-cyan-400/10"
          >
            {kn ? "ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ" : "View Scan History"}
          </Link>

          <Link
            href="/"
            className="rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 hover:bg-cyan-300"
          >
            {kn ? "ಮುಖಪುಟ" : "Go to Home"}
          </Link>
        </div>
      </div>
    </main>
  );
}
