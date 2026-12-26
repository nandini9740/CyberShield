
"use client";

import { useEffect, useState } from "react";
import ProtectedPage from "@/components/ProtectedPage";
import { auth, db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";

type ScanResult = {
  harmless: number;
  malicious: number;
  suspicious: number;
  undetected: number;
};

export default function URLScanner() {
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [language, setLanguage] = useState("English");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("cybershield-language");
    if (savedLanguage === "Kannada" || savedLanguage === "English") {
      setLanguage(savedLanguage);
    }
  }, []);

  const kn = language === "Kannada";

  async function saveToHistory(scanUrl: string, stats: ScanResult) {
    const historyItem = {
      id: Date.now().toString(),
      type: "URL Scanner",
      input: scanUrl,
      result:
        stats.malicious > 0
          ? "Malicious"
          : stats.suspicious > 0
            ? "Suspicious"
            : "No malicious detections",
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
      console.error("Unable to save local history:", error);
    }

    const user = auth.currentUser;

    if (user) {
      try {
        await setDoc(
          doc(db, "users", user.uid, "history", historyItem.id),
          historyItem
        );
      } catch (error) {
        console.error("Unable to save URL scan to Firestore:", error);
      }
    }
  }

  async function handleScan(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setResult(null);

    const scannedUrl = url.trim();

    try {
      const parsed = new URL(scannedUrl);

      if (
        !["http:", "https:"].includes(parsed.protocol) ||
        !parsed.hostname.includes(".")
      ) {
        setMessage(
          kn
            ? "ದಯವಿಟ್ಟು ಸರಿಯಾದ HTTP ಅಥವಾ HTTPS ವೆಬ್‌ಸೈಟ್ URL ನಮೂದಿಸಿ."
            : "Please enter a valid HTTP or HTTPS website URL."
        );
        return;
      }
    } catch {
      setMessage(
        kn
          ? "ದಯವಿಟ್ಟು https:// ಸೇರಿದಂತೆ ಸರಿಯಾದ ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸ ನಮೂದಿಸಿ."
          : "Please enter a valid website address, including https://"
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/scan-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: scannedUrl }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to submit URL.");
      }

      setMessage(
        kn
          ? "URL ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ. VirusTotal ವಿಶ್ಲೇಷಣೆಗಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ..."
          : "URL submitted successfully. Waiting for VirusTotal analysis..."
      );

      await new Promise((resolve) => setTimeout(resolve, 15000));

      const resultResponse = await fetch(
        `/api/scan-url?id=${encodeURIComponent(data.analysisId)}`,
        { cache: "no-store" }
      );

      const resultData = await resultResponse.json();

      if (!resultResponse.ok) {
        throw new Error(resultData.error || "Unable to retrieve scan results.");
      }

      if (resultData.status !== "completed" || !resultData.stats) {
        setMessage(
          kn
            ? "ನಿಮ್ಮ URL ಅನ್ನು ಇನ್ನೂ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ. ದಯವಿಟ್ಟು ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
            : "Your URL is still being analyzed. Please try scanning again later."
        );
        return;
      }

      setResult(resultData.stats);
      await saveToHistory(scannedUrl, resultData.stats);

      setMessage(
        kn
          ? "VirusTotal ವಿಶ್ಲೇಷಣೆ ಯಶಸ್ವಿಯಾಗಿ ಪೂರ್ಣಗೊಂಡಿದೆ."
          : "VirusTotal analysis completed successfully."
      );
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : kn
            ? "ಏನೋ ತಪ್ಪಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
            : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  const stats = result
    ? [
        {
          name: kn ? "ದುರುದ್ದೇಶಪೂರಿತ" : "Malicious",
          count: result.malicious,
          color: "text-red-400",
          icon: "🚨",
        },
        {
          name: kn ? "ಸಂಶಯಾಸ್ಪದ" : "Suspicious",
          count: result.suspicious,
          color: "text-yellow-400",
          icon: "⚠️",
        },
        {
          name: kn ? "ಸುರಕ್ಷಿತ" : "Harmless",
          count: result.harmless,
          color: "text-green-400",
          icon: "✓",
        },
        {
          name: kn ? "ಪತ್ತೆಯಾಗಿಲ್ಲ" : "Undetected",
          count: result.undetected,
          color: "text-slate-300",
          icon: "🔎",
        },
      ]
    : [];

  return (
    <ProtectedPage>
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
              🛡️
            </div>

            <p className="mt-7 text-xs font-bold tracking-[0.25em] text-cyan-400 sm:text-sm">
              {kn ? "ಸೈಬರ್‌ಶೀಲ್ಡ್ ರಕ್ಷಣೆ" : "CYBERSHIELD PROTECTION"}
            </p>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
              {kn ? "ವೆಬ್‌ಸೈಟ್ ಸುರಕ್ಷತಾ ಪರಿಶೀಲಕ" : "URL Safety Scanner"}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              {kn
                ? "VirusTotal ಭದ್ರತಾ ವಿಶ್ಲೇಷಣೆಯ ಮೂಲಕ ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಆನ್‌ಲೈನ್ ಅಪಾಯಗಳನ್ನು ಗುರುತಿಸಿ."
                : "Check website addresses against VirusTotal security analysis and identify potential online threats."}
            </p>
          </div>

          <form
            onSubmit={handleScan}
            className="mt-10 rounded-2xl border border-cyan-400/15 bg-gradient-to-br from-[#10243d] to-[#09172b] p-5 shadow-[0_15px_60px_rgba(0,0,0,0.25)] sm:mt-12 sm:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-2xl">
                🔍
              </span>
              <div>
                <h2 className="font-bold">
                  {kn ? "ವೆಬ್‌ಸೈಟ್ URL ನಮೂದಿಸಿ" : "Enter Website URL"}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  {kn
                    ? "ಪರಿಶೀಲಿಸಲು ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ."
                    : "Enter the website address you want to check."}
                </p>
              </div>
            </div>

            <input
              type="url"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setMessage("");
                setResult(null);
              }}
              placeholder="https://example.com"
              autoComplete="url"
              required
              className="mt-7 w-full min-w-0 rounded-xl border border-white/10 bg-[#050b1d] px-4 py-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 sm:px-5"
            />

            <button
              type="submit"
              disabled={loading || !url.trim()}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-300 px-5 py-4 text-sm font-extrabold text-[#04111f] shadow-lg shadow-cyan-400/10 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-900/30 border-t-slate-900" />
                  {kn ? "URL ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ..." : "Analyzing URL..."}
                </>
              ) : (
                <>
                  {kn ? "ವೆಬ್‌ಸೈಟ್ ಪರಿಶೀಲಿಸಿ" : "Scan Website"}
                  <span>→</span>
                </>
              )}
            </button>

            {loading && (
              <p className="mt-4 text-center text-xs leading-6 text-cyan-300">
                {kn
                  ? "VirusTotal ನಿಮ್ಮ URL ಅನ್ನು ಪರಿಶೀಲಿಸುವವರೆಗೆ ದಯವಿಟ್ಟು ಕಾಯಿರಿ."
                  : "Please wait while VirusTotal processes your URL."}
              </p>
            )}

            {message && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 break-words rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm leading-6 text-cyan-200"
              >
                {message}
              </div>
            )}

            {result && (
              <section className="mt-8 border-t border-white/10 pt-7">
                <h2 className="text-xl font-bold">
                  {kn
                    ? "ಭದ್ರತಾ ವಿಶ್ಲೇಷಣೆಯ ಫಲಿತಾಂಶಗಳು"
                    : "Security Analysis Results"}
                </h2>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {stats.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-xl border border-white/10 bg-[#071326] p-4 text-center"
                    >
                      <div className="text-xl">{item.icon}</div>
                      <p className={`mt-2 text-3xl font-extrabold ${item.color}`}>
                        {item.count}
                      </p>
                      <p className="mt-2 break-words text-xs text-slate-400">
                        {item.name}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-xl border border-white/10 bg-[#071326] p-4 text-sm leading-7 text-slate-300">
                  {result.malicious > 0
                    ? kn
                      ? "ಎಚ್ಚರಿಕೆ: ಭದ್ರತಾ ವ್ಯವಸ್ಥೆಗಳು ಈ URL ಅನ್ನು ಅಪಾಯಕಾರಿಯೆಂದು ಗುರುತಿಸಿವೆ. ಈ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಭೇಟಿ ನೀಡಬೇಡಿ."
                      : "Warning: Security engines have flagged this URL as malicious. Avoid visiting it."
                    : result.suspicious > 0
                      ? kn
                        ? "ಜಾಗ್ರತೆ: ಕೆಲವು ಭದ್ರತಾ ವ್ಯವಸ್ಥೆಗಳು ಈ URL ಅನ್ನು ಸಂಶಯಾಸ್ಪದವೆಂದು ಪರಿಗಣಿಸಿವೆ. ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."
                        : "Caution: Some security engines consider this URL suspicious. Avoid sharing personal information."
                      : kn
                        ? "ಈ ವಿಶ್ಲೇಷಣೆಯಲ್ಲಿ ಯಾವುದೇ ಅಪಾಯಕಾರಿ ಅಂಶಗಳು ಪತ್ತೆಯಾಗಿಲ್ಲ. ಆದರೂ ಈ ವೆಬ್‌ಸೈಟ್ ಸಂಪೂರ್ಣ ಸುರಕ್ಷಿತವಾಗಿದೆ ಎಂಬ ಖಾತರಿ ಇಲ್ಲ."
                        : "No malicious detections were reported in this analysis. This does not guarantee that the website is completely safe."}
                </div>
              </section>
            )}

            <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-6 text-slate-500">
              {kn
                ? "VirusTotal ಮೂಲಕ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ. ಫಲಿತಾಂಶಗಳು ಲಭ್ಯವಿರುವ ಭದ್ರತಾ ವ್ಯವಸ್ಥೆಗಳ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿವೆ. ಯಾವುದೇ ಅಪಾಯ ಪತ್ತೆಯಾಗದಿರುವುದು ಸಂಪೂರ್ಣ ಸುರಕ್ಷತೆಯ ಖಾತರಿಯಲ್ಲ."
                : "Powered by VirusTotal. Detection results depend on available security engines. No detection does not guarantee safety."}
            </p>
          </form>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {[
              ["🔍", kn ? "URL ವಿಶ್ಲೇಷಣೆ" : "URL Analysis"],
              ["🔒", kn ? "ಅಪಾಯ ಪತ್ತೆ" : "Threat Detection"],
              ["⚠️", kn ? "ಭದ್ರತಾ ಎಚ್ಚರಿಕೆಗಳು" : "Security Alerts"],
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
    </ProtectedPage>
  );
}
