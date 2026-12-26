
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

      if (user) {
        try {
          const historyRef = collection(
            db,
            "users",
            user.uid,
            "history"
          );

          const snapshot = await getDocs(historyRef);

          const cloudHistory: HistoryItem[] = snapshot.docs.map(
            (document) => ({
              id: document.id,
              ...(document.data() as Omit<HistoryItem, "id">),
            })
          );

          cloudHistory.sort(
            (a, b) =>
              new Date(b.date).getTime() -
              new Date(a.date).getTime()
          );

          setHistory(cloudHistory);
        } catch (err) {
          console.error("Unable to load Firestore history:", err);
          setError(
            "Unable to load cloud history. Please refresh and try again."
          );
        }
      } else {
        // Guest users use browser storage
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

      setLoading(false);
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

  async function deleteItem(id: string) {
    try {
      const user = auth.currentUser;

      if (user) {
        await deleteDoc(
          doc(db, "users", user.uid, "history", id)
        );
      }

      const updated = history.filter((item) => item.id !== id);

      setHistory(updated);
      localStorage.setItem(
        "cybershield-history",
        JSON.stringify(updated)
      );
    } catch (error) {
      console.error("Unable to delete history item:", error);
      alert(
        kannada
          ? "ಇತಿಹಾಸವನ್ನು ಅಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ."
          : "Unable to delete this history record. Please try again."
      );
    }
  }

  async function clearHistory() {
    const confirmed = window.confirm(
      kannada
        ? "ನಿಮ್ಮ ಎಲ್ಲಾ ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸವನ್ನು ಅಳಿಸಲು ಖಚಿತವೇ?"
        : "Are you sure you want to delete all scan history?"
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
    } catch (error) {
      console.error("Unable to clear history:", error);
      alert(
        kannada
          ? "ಇತಿಹಾಸವನ್ನು ಅಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ."
          : "Unable to clear history. Please try again."
      );
    }
  }

  return (
    <main className="min-h-screen bg-[#07111f] text-white px-5 py-10">
      <div className="max-w-5xl mx-auto">

        <Link href="/" className="text-cyan-400 hover:text-cyan-300">
          ← {kannada ? "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ" : "Back to Home"}
        </Link>

        <div className="flex flex-wrap justify-between items-center gap-4 mt-8 mb-8">
          <div>
            <h1 className="text-3xl font-bold">
              {kannada ? "ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ" : "Scan History"}
            </h1>

            <p className="text-gray-400 mt-2">
              {kannada
                ? "ನಿಮ್ಮ ಹಿಂದಿನ ಸ್ಕ್ಯಾನ್ ಫಲಿತಾಂಶಗಳನ್ನು ಇಲ್ಲಿ ನೋಡಿ."
                : "View your previous security scan results."}
            </p>
          </div>

          {history.length > 0 && (
            <button
              onClick={clearHistory}
              className="bg-red-500/15 text-red-400 border border-red-500/30 px-4 py-2 rounded-lg hover:bg-red-500/25"
            >
              {kannada ? "ಎಲ್ಲವನ್ನೂ ಅಳಿಸಿ" : "Clear All"}
            </button>
          )}
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">

          <div className="bg-[#102238] border border-cyan-400/20 rounded-2xl p-6">
            <div className="text-3xl">📊</div>
            <p className="text-gray-400 mt-3 text-sm">
              {kannada ? "ಒಟ್ಟು ಸ್ಕ್ಯಾನ್‌ಗಳು" : "Total Scans"}
            </p>
            <h2 className="text-3xl font-bold text-cyan-400 mt-2">
              {history.length}
            </h2>
          </div>

          <div className="bg-[#102238] border border-blue-400/20 rounded-2xl p-6">
            <div className="text-3xl">🔗</div>
            <p className="text-gray-400 mt-3 text-sm">
              {kannada ? "URL ಪರಿಶೀಲನೆಗಳು" : "URL Scans"}
            </p>
            <h2 className="text-3xl font-bold text-blue-400 mt-2">
              {urlScans}
            </h2>
          </div>

          <div className="bg-[#102238] border border-purple-400/20 rounded-2xl p-6">
            <div className="text-3xl">💬</div>
            <p className="text-gray-400 mt-3 text-sm">
              {kannada ? "ಸಂದೇಶ ಪರಿಶೀಲನೆಗಳು" : "Message Checks"}
            </p>
            <h2 className="text-3xl font-bold text-purple-400 mt-2">
              {messageScans}
            </h2>
          </div>

        </div>

        {/* History Records */}
        <h2 className="text-xl font-bold mb-5">
          {kannada ? "ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆ" : "Recent Activity"}
        </h2>

        <div className="space-y-4">

          {loading ? (
            <div className="bg-[#111f32] rounded-2xl p-10 text-center text-cyan-300">
              {kannada ? "ಇತಿಹಾಸ ಲೋಡ್ ಆಗುತ್ತಿದೆ..." : "Loading history..."}
            </div>
          ) : error ? (
            <div className="bg-[#111f32] border border-red-500/30 rounded-2xl p-8 text-center text-red-400">
              {error}
            </div>
          ) : history.length === 0 ? (
            <div className="bg-[#111f32] border border-gray-700 rounded-2xl p-10 text-center">
              <div className="text-5xl mb-4">📋</div>

              <h2 className="text-xl font-semibold">
                {kannada ? "ಇತಿಹಾಸ ಲಭ್ಯವಿಲ್ಲ" : "No Scan History Yet"}
              </h2>

              <p className="text-gray-400 mt-2">
                {kannada
                  ? "ನೀವು URL ಅಥವಾ ಸಂದೇಶವನ್ನು ಪರಿಶೀಲಿಸಿದಾಗ ಫಲಿತಾಂಶಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ."
                  : "Your URL scans, message checks and chatbot conversations will appear here."}
              </p>

              <Link
                href="/scan-url"
                className="inline-block mt-6 bg-cyan-500 text-[#07111f] font-semibold px-6 py-3 rounded-lg hover:bg-cyan-400"
              >
                {kannada ? "URL ಪರಿಶೀಲಿಸಿ" : "Scan a URL"}
              </Link>
            </div>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                className="bg-[#111f32] border border-gray-700 rounded-xl p-5"
              >
                <div className="flex justify-between items-start gap-3">

                  <div className="min-w-0">
                    <span className="text-cyan-400 text-sm font-semibold">
                      {item.type}
                    </span>

                    <p className="font-medium mt-2 break-all">
                      {item.input}
                    </p>

                    <p className="text-gray-400 text-sm mt-2">
                      {item.date}
                    </p>

                    <p className="mt-3 text-sm break-words">
                      <span className="text-gray-400">
                        {kannada ? "ಫಲಿತಾಂಶ: " : "Result: "}
                      </span>
                      {item.result}
                    </p>
                  </div>

                  <button
                    onClick={() => deleteItem(item.id)}
                    className="text-red-400 hover:text-red-300 text-sm shrink-0"
                  >
                    {kannada ? "ಅಳಿಸಿ" : "Delete"}
                  </button>

                </div>
              </div>
            ))
          )}

        </div>
      </div>
    </main>
  );
}
