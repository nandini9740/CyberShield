
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LanguagePage() {
  const [language, setLanguage] = useState("English");
  const router = useRouter();

  function continueToApp() {
    localStorage.setItem("cybershield-language", language);
    router.push("/");
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050b1d] px-4 py-8 text-white sm:px-6">
      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />

      <section className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-cyan-400/20 bg-[#0d1930]/95 p-5 text-center shadow-2xl shadow-black/40 sm:p-9">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-cyan-400/20 bg-cyan-400/10 text-5xl shadow-lg shadow-cyan-500/10">
          🌐
        </div>

        <p className="mt-7 text-xs font-bold tracking-[0.25em] text-cyan-400">
          CYBERSHIELD
        </p>

        <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Choose Your Language
        </h1>

        <p className="mt-3 text-sm text-slate-400">
          Select your preferred language to continue.
        </p>

        <p className="mt-2 text-base text-slate-300">
          ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ
        </p>

        <div className="mt-8 space-y-4">
          <button
            type="button"
            onClick={() => setLanguage("English")}
            aria-pressed={language === "English"}
            className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition duration-200 sm:p-5 ${
              language === "English"
                ? "border-cyan-400 bg-cyan-400/10 shadow-lg shadow-cyan-500/5"
                : "border-white/10 bg-[#070f21] hover:border-cyan-400/40"
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="text-3xl">🇬🇧</span>
              <div>
                <p className="text-base font-bold text-white">English</p>
                <p className="mt-1 text-xs text-slate-400">
                  Continue in English
                </p>
              </div>
            </div>

            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full border text-xs ${
                language === "English"
                  ? "border-cyan-400 bg-cyan-400 text-slate-950"
                  : "border-slate-600 text-transparent"
              }`}
            >
              ✓
            </span>
          </button>

          <button
            type="button"
            onClick={() => setLanguage("Kannada")}
            aria-pressed={language === "Kannada"}
            className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition duration-200 sm:p-5 ${
              language === "Kannada"
                ? "border-cyan-400 bg-cyan-400/10 shadow-lg shadow-cyan-500/5"
                : "border-white/10 bg-[#070f21] hover:border-cyan-400/40"
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="text-3xl">🇮🇳</span>
              <div>
                <p className="text-base font-bold text-white">
                  ಕನ್ನಡ (Kannada)
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  ಕನ್ನಡದಲ್ಲಿ ಮುಂದುವರಿಯಿರಿ
                </p>
              </div>
            </div>

            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full border text-xs ${
                language === "Kannada"
                  ? "border-cyan-400 bg-cyan-400 text-slate-950"
                  : "border-slate-600 text-transparent"
              }`}
            >
              ✓
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={continueToApp}
          className="mt-8 w-full rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-4 font-bold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:brightness-110 active:scale-[0.99]"
        >
          Continue →
        </button>

        <p className="mt-6 text-xs text-slate-500">
          🛡️ Learn. Protect. Stay Safe.
        </p>
      </section>
    </main>
  );
}
