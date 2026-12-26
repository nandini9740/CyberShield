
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

    // Save in localStorage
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

    // Save in Firestore for signed-in users
    const user = auth.currentUser;

    if (user) {
      try {
        await setDoc(
          doc(db, "users", user.uid, "history", historyItem.id),
          historyItem
        );

        console.log("URL scan saved to Firestore successfully.");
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
        },
        {
          name: kn ? "ಸಂಶಯಾಸ್ಪದ" : "Suspicious",
          count: result.suspicious,
          color: "text-yellow-400",
        },
        {
          name: kn ? "ಸುರಕ್ಷಿತ" : "Harmless",
          count: result.harmless,
          color: "text-green-400",
        },
        {
          name: kn ? "ಪತ್ತೆಯಾಗಿಲ್ಲ" : "Undetected",
          count: result.undetected,
          color: "text-slate-300",
        },
      ]
    : [];

  return (
    <ProtectedPage>
      <main className="min-h-screen bg-[#07111f] px-6 py-12 text-white">
        <div className="mx-auto max-w-3xl">
          <a href="/" className="text-cyan-400 hover:underline">
            {kn ? "← ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ" : "← Back to Home"}
          </a>

          <div className="mt-16 text-center">
            <div className="text-6xl">🛡️</div>

            <p className="mt-6 text-sm font-bold tracking-widest text-cyan-400">
              {kn ? "ಸೈಬರ್‌ಶೀಲ್ಡ್ ರಕ್ಷಣೆ" : "CYBERSHIELD PROTECTION"}
            </p>

            <h1 className="mt-4 text-4xl font-bold md:text-5xl">
              {kn ? "ವೆಬ್‌ಸೈಟ್ ಸುರಕ್ಷತಾ ಪರಿಶೀಲಕ" : "URL Safety Scanner"}
            </h1>

            <p className="mt-5 leading-7 text-slate-400">
              {kn
                ? "VirusTotal ಭದ್ರತಾ ವಿಶ್ಲೇಷಣೆಯ ಮೂಲಕ ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಆನ್‌ಲೈನ್ ಅಪಾಯಗಳನ್ನು ಗುರುತಿಸಿ."
                : "Check website addresses against VirusTotal security analysis and identify potential online threats."}
            </p>
          </div>

          <form
            onSubmit={handleScan}
            className="mt-12 rounded-2xl border border-white/10 bg-[#102238] p-7 shadow-xl"
          >
            <label className="mb-3 block font-semibold">
              {kn ? "ವೆಬ್‌ಸೈಟ್ URL ನಮೂದಿಸಿ" : "Enter website URL"}
            </label>

            <input
              type="text"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setMessage("");
                setResult(null);
              }}
              placeholder="https://example.com"
              className="w-full rounded-xl border border-white/15 bg-[#07111f] px-5 py-4 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            />

            <button
              type="submit"
              disabled={loading}
              className="mt-5 w-full rounded-xl bg-cyan-400 px-6 py-4 font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? kn
                  ? "URL ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ..."
                  : "Analyzing URL..."
                : kn
                  ? "ವೆಬ್‌ಸೈಟ್ ಪರಿಶೀಲಿಸಿ →"
                  : "Scan Website →"}
            </button>

            {loading && (
              <p className="mt-4 text-center text-sm text-cyan-300">
                {kn
                  ? "VirusTotal ನಿಮ್ಮ URL ಅನ್ನು ಪರಿಶೀಲಿಸುವವರೆಗೆ ದಯವಿಟ್ಟು ಕಾಯಿರಿ."
                  : "Please wait while VirusTotal processes your URL."}
              </p>
            )}

            {message && (
              <div
                role="status"
                className="mt-5 rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm leading-6 text-cyan-200"
              >
                {message}
              </div>
            )}

            {result && (
              <div className="mt-6">
                <h2 className="mb-4 text-xl font-bold">
                  {kn
                    ? "ಭದ್ರತಾ ವಿಶ್ಲೇಷಣೆಯ ಫಲಿತಾಂಶಗಳು"
                    : "Security Analysis Results"}
                </h2>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {stats.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-xl border border-white/10 bg-[#07111f] p-4 text-center"
                    >
                      <p className={`text-2xl font-bold ${item.color}`}>
                        {item.count}
                      </p>
                      <p className="mt-2 text-xs text-slate-400">
                        {item.name}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-5 rounded-xl border border-white/10 bg-[#07111f] p-4 text-sm text-slate-300">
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
                </p>
              </div>
            )}

            <p className="mt-5 text-xs leading-5 text-slate-500">
              {kn
                ? "VirusTotal ಮೂಲಕ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ. ಫಲಿತಾಂಶಗಳು ಲಭ್ಯವಿರುವ ಭದ್ರತಾ ವ್ಯವಸ್ಥೆಗಳ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿವೆ. ಯಾವುದೇ ಅಪಾಯ ಪತ್ತೆಯಾಗದಿರುವುದು ಸಂಪೂರ್ಣ ಸುರಕ್ಷತೆಯ ಖಾತರಿಯಲ್ಲ."
                : "Powered by VirusTotal. Detection results depend on available security engines. No detection does not guarantee safety."}
            </p>
          </form>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ["🔍", kn ? "URL ವಿಶ್ಲೇಷಣೆ" : "URL Analysis"],
              ["🔒", kn ? "ಅಪಾಯ ಪತ್ತೆ" : "Threat Detection"],
              ["⚠️", kn ? "ಭದ್ರತಾ ಎಚ್ಚರಿಕೆಗಳು" : "Security Alerts"],
            ].map(([icon, title]) => (
              <div
                key={title}
                className="rounded-xl border border-white/10 bg-[#102238] p-5 text-center"
              >
                <div className="text-3xl">{icon}</div>
                <p className="mt-3 text-sm font-semibold">{title}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </ProtectedPage>
  );
}
