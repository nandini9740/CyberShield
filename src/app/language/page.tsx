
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
    <main className="flex min-h-screen items-center justify-center bg-[#07111f] px-6 text-white">
      <section className="w-full max-w-xl rounded-2xl border border-white/10 bg-[#102238] p-8 text-center">
        <div className="text-6xl">🌐</div>

        <h1 className="mt-5 text-3xl font-bold">
          Choose Your Language
        </h1>

        <p className="mt-3 text-slate-400">
          ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ
        </p>

        <div className="mt-8 space-y-4">
          <button
            onClick={() => setLanguage("English")}
            className={`w-full rounded-xl border p-5 text-lg font-semibold ${
              language === "English"
                ? "border-cyan-400 bg-cyan-400/10 text-cyan-300"
                : "border-white/10"
            }`}
          >
            🇬🇧 English
          </button>

          <button
            onClick={() => setLanguage("Kannada")}
            className={`w-full rounded-xl border p-5 text-lg font-semibold ${
              language === "Kannada"
                ? "border-cyan-400 bg-cyan-400/10 text-cyan-300"
                : "border-white/10"
            }`}
          >
            ಕನ್ನಡ (Kannada)
          </button>
        </div>

        <button
          onClick={continueToApp}
          className="mt-8 w-full rounded-xl bg-cyan-400 px-6 py-4 font-bold text-slate-950"
        >
          Continue →
        </button>
      </section>
    </main>
  );
}
