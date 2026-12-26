
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { auth } from "@/lib/firebase";

function CyberShieldLogo({ size = 44 }: { size?: number }) {
  const gradientId = `shieldGradient-${size}`;

  return (
    <div
      className="cyber-logo flex shrink-0 items-center justify-center rounded-2xl"
      style={{ width: size, height: size }}
    >
      <svg
        width={size * 0.68}
        height={size * 0.68}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M50 5L88 20V45C88 69 72 87 50 96C28 87 12 69 12 45V20L50 5Z"
          fill="#071329"
          stroke="#67E8F9"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M50 17L77 28V45C77 63 66 77 50 85C34 77 23 63 23 45V28L50 17Z"
          fill={`url(#${gradientId})`}
        />
        <path
          d="M34 51L45 62L68 38"
          stroke="white"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient
            id={gradientId}
            x1="23"
            y1="17"
            x2="77"
            y2="85"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#22D3EE" />
            <stop offset="1" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

const translations = {
  en: {
    tagline: "Your Digital Safety Companion",
    home: "Home",
    features: "Features",
    learn: "Learn",
    about: "About",
    login: "Sign In",
    logout: "Logout",
    welcome: "Welcome back",
    heroSmall: "STAY SAFE. STAY SMART.",
    heroTitle: "Your Digital World,",
    heroHighlight: "Protected.",
    heroDescription:
      "Explore a safer internet with AI-powered scam detection, cybersecurity learning, and intelligent digital safety tools.",
    explore: "Explore Features",
    startLearning: "Start Learning",
    protection: "Your Complete Cyber Protection Toolkit",
    protectionDescription:
      "Everything you need to identify online threats, understand cyber risks, and stay protected.",
    learningTitle: "Learn. Identify. Protect.",
    learningDescription:
      "Build your cybersecurity knowledge with simple lessons about common online threats.",
    quizTitle: "Test Your Cyber Safety Knowledge",
    quizDescription:
      "Challenge yourself with our cybersecurity quiz and see how well you can identify online threats.",
    takeQuiz: "Take the Quiz",
    emergencyTitle: "Need Help With an Online Scam?",
    emergencyDescription:
      "If you are facing cyber fraud in India, report it immediately through the official cybercrime helpline or website.",
    emergencyCall: "Call 1930",
    emergencyVisit: "Visit Cyber Crime Portal",
    footer: "Stay alert. Stay protected. Stay CyberSmart.",
    featuresList: [
      {
        title: "Link Safety Scanner",
        description:
          "Scan suspicious website links and check for potential security threats using VirusTotal.",
        icon: "🔍",
        href: "/scan-url",
        color: "cyan",
      },
      {
        title: "Message Scam Checker",
        description:
          "Use AI to analyse suspicious messages and understand whether they could be scams.",
        icon: "💬",
        href: "/message-checker",
        color: "purple",
      },
      {
        title: "Cyber Safety Chatbot",
        description:
          "Ask cybersecurity questions and receive helpful guidance from your AI assistant.",
        icon: "🤖",
        href: "/chatbot",
        color: "blue",
      },
      {
        title: "Scan History",
        description:
          "Review your previous scans and message checks in one convenient place.",
        icon: "📋",
        href: "/history",
        color: "pink",
      },
      {
        title: "Learning Centre",
        description:
          "Learn about phishing, UPI fraud, shopping scams, and online safety.",
        icon: "📚",
        href: "/learn",
        color: "green",
      },
      {
        title: "Cyber Safety Quiz",
        description:
          "Test your knowledge and improve your ability to recognise cyber threats.",
        icon: "🧠",
        href: "/quiz",
        color: "orange",
      },
      {
        title: "Dashboard",
        description:
          "View your cyber safety activity and explore your protection progress.",
        icon: "📊",
        href: "/dashboard",
        color: "cyan",
      },
      {
        title: "Achievements",
        description:
          "Explore your learning milestones and celebrate your cyber safety progress.",
        icon: "🏆",
        href: "/achievements",
        color: "purple",
      },
    ],
    topics: [
      {
        title: "Phishing Attacks",
        description:
          "Recognise fake emails, suspicious links, and messages designed to steal your information.",
        icon: "🎣",
      },
      {
        title: "UPI & Payment Fraud",
        description:
          "Understand payment scams, fake QR codes, and fraudulent money requests.",
        icon: "💳",
      },
      {
        title: "Online Shopping Scams",
        description:
          "Identify fake shopping websites, misleading offers, and payment traps.",
        icon: "🛍️",
      },
      {
        title: "Job & Investment Scams",
        description:
          "Learn to identify fake job offers, fraudulent investments, and unrealistic promises.",
        icon: "💼",
      },
    ],
  },
  kn: {
    tagline: "ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಸಂಗಾತಿ",
    home: "ಮುಖಪುಟ",
    features: "ವೈಶಿಷ್ಟ್ಯಗಳು",
    learn: "ಕಲಿಯಿರಿ",
    about: "ನಮ್ಮ ಬಗ್ಗೆ",
    login: "ಲಾಗಿನ್",
    logout: "ಲಾಗ್ ಔಟ್",
    welcome: "ಮತ್ತೆ ಸ್ವಾಗತ",
    heroSmall: "ಸುರಕ್ಷಿತವಾಗಿರಿ. ಜಾಗರೂಕರಾಗಿರಿ.",
    heroTitle: "ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಜಗತ್ತು,",
    heroHighlight: "ಸುರಕ್ಷಿತವಾಗಿರಲಿ.",
    heroDescription:
      "AI ಆಧಾರಿತ ವಂಚನೆ ಪತ್ತೆ, ಸೈಬರ್ ಸುರಕ್ಷತಾ ಕಲಿಕೆ ಮತ್ತು ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಸಾಧನಗಳ ಮೂಲಕ ಸುರಕ್ಷಿತ ಇಂಟರ್ನೆಟ್ ಬಳಸಿ.",
    explore: "ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ನೋಡಿ",
    startLearning: "ಕಲಿಯಲು ಪ್ರಾರಂಭಿಸಿ",
    protection: "ನಿಮ್ಮ ಸಂಪೂರ್ಣ ಸೈಬರ್ ಸುರಕ್ಷತಾ ಸಾಧನಗಳು",
    protectionDescription:
      "ಆನ್‌ಲೈನ್ ಅಪಾಯಗಳನ್ನು ಗುರುತಿಸಲು ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿರಲು ಅಗತ್ಯವಿರುವ ಸಾಧನಗಳು.",
    learningTitle: "ಕಲಿಯಿರಿ. ಗುರುತಿಸಿ. ರಕ್ಷಿಸಿಕೊಳ್ಳಿ.",
    learningDescription:
      "ಸಾಮಾನ್ಯ ಆನ್‌ಲೈನ್ ಅಪಾಯಗಳ ಬಗ್ಗೆ ಸರಳ ಪಾಠಗಳ ಮೂಲಕ ಸೈಬರ್ ಸುರಕ್ಷತೆಯನ್ನು ಕಲಿಯಿರಿ.",
    quizTitle: "ನಿಮ್ಮ ಸೈಬರ್ ಸುರಕ್ಷತಾ ಜ್ಞಾನ ಪರೀಕ್ಷಿಸಿ",
    quizDescription:
      "ಸೈಬರ್ ಸುರಕ್ಷತಾ ರಸಪ್ರಶ್ನೆಯಲ್ಲಿ ಭಾಗವಹಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಜ್ಞಾನವನ್ನು ಪರೀಕ್ಷಿಸಿ.",
    takeQuiz: "ರಸಪ್ರಶ್ನೆ ಪ್ರಾರಂಭಿಸಿ",
    emergencyTitle: "ಆನ್‌ಲೈನ್ ವಂಚನೆ ಎದುರಿಸುತ್ತಿದ್ದೀರಾ?",
    emergencyDescription:
      "ಭಾರತದಲ್ಲಿ ಸೈಬರ್ ವಂಚನೆ ಎದುರಾದರೆ ತಕ್ಷಣ ಅಧಿಕೃತ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿಗೆ ಅಥವಾ ವೆಬ್‌ಸೈಟ್‌ಗೆ ವರದಿ ಮಾಡಿ.",
    emergencyCall: "1930 ಕರೆ ಮಾಡಿ",
    emergencyVisit: "ಸೈಬರ್ ಅಪರಾಧ ಪೋರ್ಟಲ್",
    footer: "ಜಾಗರೂಕರಾಗಿರಿ. ಸುರಕ್ಷಿತರಾಗಿರಿ.",
    featuresList: [
      {
        title: "ಲಿಂಕ್ ಸುರಕ್ಷತಾ ಸ್ಕ್ಯಾನರ್",
        description: "ಅನುಮಾನಾಸ್ಪದ ವೆಬ್‌ಸೈಟ್ ಲಿಂಕ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
        icon: "🔍",
        href: "/scan-url",
        color: "cyan",
      },
      {
        title: "ಸಂದೇಶ ವಂಚನೆ ಪರಿಶೀಲಕ",
        description: "AI ಬಳಸಿ ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ.",
        icon: "💬",
        href: "/message-checker",
        color: "purple",
      },
      {
        title: "ಸೈಬರ್ ಸುರಕ್ಷತಾ ಚಾಟ್‌ಬಾಟ್",
        description: "ಸೈಬರ್ ಸುರಕ್ಷತಾ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರ ಪಡೆಯಿರಿ.",
        icon: "🤖",
        href: "/chatbot",
        color: "blue",
      },
      {
        title: "ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ",
        description: "ನಿಮ್ಮ ಹಿಂದಿನ ಸ್ಕ್ಯಾನ್‌ಗಳನ್ನು ವೀಕ್ಷಿಸಿ.",
        icon: "📋",
        href: "/history",
        color: "pink",
      },
      {
        title: "ಕಲಿಕಾ ಕೇಂದ್ರ",
        description: "ಫಿಶಿಂಗ್, UPI ಮತ್ತು ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳ ಬಗ್ಗೆ ಕಲಿಯಿರಿ.",
        icon: "📚",
        href: "/learn",
        color: "green",
      },
      {
        title: "ಸೈಬರ್ ಸುರಕ್ಷತಾ ರಸಪ್ರಶ್ನೆ",
        description: "ನಿಮ್ಮ ಸೈಬರ್ ಸುರಕ್ಷತಾ ಜ್ಞಾನ ಪರೀಕ್ಷಿಸಿ.",
        icon: "🧠",
        href: "/quiz",
        color: "orange",
      },
      {
        title: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
        description: "ನಿಮ್ಮ ಸುರಕ್ಷತಾ ಚಟುವಟಿಕೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ.",
        icon: "📊",
        href: "/dashboard",
        color: "cyan",
      },
      {
        title: "ಸಾಧನೆಗಳು",
        description: "ನಿಮ್ಮ ಕಲಿಕೆಯ ಸಾಧನೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ.",
        icon: "🏆",
        href: "/achievements",
        color: "purple",
      },
    ],
    topics: [
      {
        title: "ಫಿಶಿಂಗ್ ದಾಳಿಗಳು",
        description: "ನಕಲಿ ಇಮೇಲ್ ಮತ್ತು ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್‌ಗಳನ್ನು ಗುರುತಿಸಿ.",
        icon: "🎣",
      },
      {
        title: "UPI ಮತ್ತು ಪಾವತಿ ವಂಚನೆ",
        description: "ನಕಲಿ QR ಕೋಡ್ ಮತ್ತು ಪಾವತಿ ವಂಚನೆಗಳನ್ನು ತಿಳಿಯಿರಿ.",
        icon: "💳",
      },
      {
        title: "ಆನ್‌ಲೈನ್ ಶಾಪಿಂಗ್ ವಂಚನೆ",
        description: "ನಕಲಿ ಶಾಪಿಂಗ್ ವೆಬ್‌ಸೈಟ್‌ಗಳನ್ನು ಗುರುತಿಸಿ.",
        icon: "🛍️",
      },
      {
        title: "ಉದ್ಯೋಗ ಮತ್ತು ಹೂಡಿಕೆ ವಂಚನೆ",
        description: "ನಕಲಿ ಉದ್ಯೋಗ ಮತ್ತು ಹೂಡಿಕೆ ಆಮಿಷಗಳನ್ನು ಗುರುತಿಸಿ.",
        icon: "💼",
      },
    ],
  },
};

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState<"en" | "kn">("en");
  const [loggingOut, setLoggingOut] = useState(false);

  const t = translations[language];

  useEffect(() => {
    const savedLanguage = localStorage.getItem("cybershield-language");

    if (savedLanguage === "kn" || savedLanguage === "en") {
      setLanguage(savedLanguage);
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const changeLanguage = (nextLanguage: "en" | "kn") => {
    setLanguage(nextLanguage);
    localStorage.setItem("cybershield-language", nextLanguage);
  };

  const handleLogout = async () => {
    const confirmed = window.confirm(
      language === "en"
        ? "Are you sure you want to log out?"
        : "ನೀವು ಲಾಗ್ ಔಟ್ ಮಾಡಲು ಖಚಿತವಾಗಿದ್ದೀರಾ?"
    );

    if (!confirmed) return;

    try {
      setLoggingOut(true);
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
      alert("Unable to log out. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden text-slate-100">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-cyan-300/10 bg-[#030611]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <CyberShieldLogo size={44} />
            <div className="min-w-0">
              <h1 className="text-lg font-extrabold tracking-wide text-white sm:text-xl">
                Cyber<span className="text-cyan-300">Shield</span>
              </h1>
              <p className="text-[10px] tracking-wider text-slate-400 sm:text-xs">
                {t.tagline}
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
            <Link href="/" className="transition hover:text-cyan-300">
              {t.home}
            </Link>
            <a href="#features" className="transition hover:text-cyan-300">
              {t.features}
            </a>
            <a href="#learn" className="transition hover:text-cyan-300">
              {t.learn}
            </a>
            <a href="#about" className="transition hover:text-cyan-300">
              {t.about}
            </a>
          </nav>

          <div className="flex flex-wrap items-center justify-end gap-2">
            <select
              aria-label="Select language"
              value={language}
              onChange={(event) =>
                changeLanguage(event.target.value as "en" | "kn")
              }
              className="rounded-lg border border-cyan-300/20 bg-[#101b32] px-2 py-2 text-xs text-white outline-none sm:px-3 sm:text-sm"
            >
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ</option>
            </select>

            {!loading &&
              (user ? (
                <button
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="rounded-lg border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/20 disabled:opacity-50 sm:px-4 sm:text-sm"
                >
                  {loggingOut ? "..." : t.logout}
                </button>
              ) : (
                <Link
                  href="/login"
                  className="rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:brightness-110 sm:text-sm"
                >
                  {t.login}
                </Link>
              ))}
          </div>
        </div>

        <div className="flex justify-center gap-5 border-t border-white/5 px-3 py-2 text-xs text-slate-400 md:hidden">
          <Link href="/">{t.home}</Link>
          <a href="#features">{t.features}</a>
          <a href="#learn">{t.learn}</a>
          <a href="#about">{t.about}</a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-600/15 blur-[100px]" />
        <div className="pointer-events-none absolute right-0 top-20 h-64 w-64 rounded-full bg-cyan-400/10 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/5 px-4 py-2 text-xs font-bold tracking-[0.2em] text-cyan-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300" />
              {t.heroSmall}
            </div>

            <h2 className="max-w-2xl text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {t.heroTitle}
              <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                {t.heroHighlight}
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              {t.heroDescription}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#features"
                className="rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-1 hover:brightness-110"
              >
                {t.explore} →
              </a>
              <a
                href="#learn"
                className="rounded-xl border border-cyan-300/30 bg-white/5 px-6 py-3.5 text-sm font-bold text-cyan-200 transition hover:border-violet-400 hover:bg-violet-500/10"
              >
                {t.startLearning}
              </a>
            </div>

            {user && (
              <p className="mt-7 text-sm text-slate-400">
                {t.welcome},{" "}
                <span className="font-semibold text-cyan-300">
                  {user.displayName || user.email}
                </span>
                !
              </p>
            )}
          </div>

          <div className="relative flex min-h-[300px] items-center justify-center sm:min-h-[400px]">
            <div className="absolute h-64 w-64 rounded-full border border-cyan-300/10 sm:h-80 sm:w-80" />
            <div className="absolute h-52 w-52 rounded-full border border-violet-400/20 sm:h-64 sm:w-64" />
            <div className="absolute h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl sm:h-56 sm:w-56" />

            <div className="cyber-glow relative flex flex-col items-center rounded-[2rem] border border-cyan-300/20 bg-gradient-to-br from-[#111d36] to-[#080d1c] px-10 py-10 sm:px-16 sm:py-14">
              <CyberShieldLogo size={125} />
              <h3 className="mt-6 text-2xl font-black tracking-wider text-white">
                Cyber<span className="text-cyan-300">Shield</span>
              </h3>
              <p className="mt-2 text-xs tracking-[0.25em] text-slate-400">
                UNLOCK YOUR DIGITAL SAFETY
              </p>
            </div>

            <div className="absolute left-2 top-10 rounded-xl border border-cyan-300/20 bg-[#0b1226]/90 px-3 py-2 text-xs text-cyan-200 shadow-lg sm:left-0">
              <span className="mr-2">✦</span> AI Protection
            </div>
            <div className="absolute bottom-8 right-0 rounded-xl border border-violet-300/20 bg-[#0b1226]/90 px-3 py-2 text-xs text-violet-200 shadow-lg">
              <span className="mr-2">✦</span> Smart Security
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-xs font-bold tracking-[0.25em] text-cyan-300">
              YOUR DIGITAL DEFENCE
            </p>
            <h2 className="text-3xl font-black text-white sm:text-4xl">
              {t.protection}
            </h2>
            <p className="mt-4 leading-7 text-slate-400">
              {t.protectionDescription}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.featuresList.map((feature) => (
              <Link
                key={feature.href}
                href={feature.href}
                className="cyber-card group rounded-2xl p-6 transition duration-300 hover:-translate-y-2 hover:border-cyan-300/50 hover:shadow-[0_15px_40px_rgba(34,211,238,0.10)]"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/15 bg-gradient-to-br from-cyan-400/15 to-violet-500/20 text-3xl transition group-hover:scale-110">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-white transition group-hover:text-cyan-300">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {feature.description}
                </p>
                <div className="mt-5 text-sm font-semibold text-cyan-300">
                  Explore feature →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING */}
      <section
        id="learn"
        className="scroll-mt-24 border-y border-violet-300/10 bg-gradient-to-b from-violet-500/[0.06] to-cyan-500/[0.03] px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-xs font-bold tracking-[0.25em] text-violet-300">
              CYBER AWARENESS
            </p>
            <h2 className="text-3xl font-black text-white sm:text-4xl">
              {t.learningTitle}
            </h2>
            <p className="mt-4 leading-7 text-slate-400">
              {t.learningDescription}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.topics.map((topic) => (
              <div
                key={topic.title}
                className="rounded-2xl border border-violet-300/15 bg-[#0b1226]/90 p-6 transition hover:-translate-y-1 hover:border-violet-300/40"
              >
                <div className="mb-5 text-4xl">{topic.icon}</div>
                <h3 className="text-lg font-bold text-white">{topic.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {topic.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/learn"
              className="inline-flex rounded-xl border border-violet-300/30 bg-violet-500/10 px-6 py-3 font-semibold text-violet-200 transition hover:bg-violet-500/20"
            >
              Explore Learning Centre →
            </Link>
          </div>
        </div>
      </section>

      {/* QUIZ */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="cyber-glow relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-cyan-300/20 bg-gradient-to-r from-[#0b1b30] via-[#11152e] to-[#20123d] px-6 py-12 sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="relative flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-bold tracking-[0.25em] text-cyan-300">
                CHALLENGE YOURSELF
              </p>
              <h2 className="text-3xl font-black text-white sm:text-4xl">
                {t.quizTitle}
              </h2>
              <p className="mt-4 leading-7 text-slate-300">
                {t.quizDescription}
              </p>
            </div>
            <Link
              href="/quiz"
              className="shrink-0 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-7 py-4 font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-1"
            >
              {t.takeQuiz} →
            </Link>
          </div>
        </div>
      </section>

      {/* EMERGENCY HELP */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-rose-400/20 bg-gradient-to-br from-[#29101e] to-[#160d20] p-7 sm:p-12">
          <div className="flex flex-col items-start gap-7 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-rose-300/20 bg-rose-400/10 px-3 py-2 text-xs font-bold text-rose-300">
                <span>⚠️</span> CYBER EMERGENCY SUPPORT
              </div>
              <h2 className="text-2xl font-black text-white sm:text-3xl">
                {t.emergencyTitle}
              </h2>
              <p className="mt-4 leading-7 text-slate-300">
                {t.emergencyDescription}
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto">
              <a
                href="tel:1930"
                className="rounded-xl bg-rose-500 px-6 py-3 text-center font-bold text-white transition hover:bg-rose-400"
              >
                {t.emergencyCall}
              </a>
              <a
                href="https://cybercrime.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-rose-300/30 bg-white/5 px-6 py-3 text-center font-semibold text-rose-200 transition hover:bg-rose-400/10"
              >
                {t.emergencyVisit} ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="scroll-mt-24 border-t border-cyan-300/10 px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-4xl text-center">
          <CyberShieldLogo size={54} />
          <h2 className="mt-5 text-2xl font-black text-white">
            About <span className="text-cyan-300">CyberShield</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-400">
            CyberShield is a cybersecurity awareness platform designed to
            help people recognise online threats, understand digital risks,
            and make safer decisions while using the internet.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-cyan-300/10 bg-[#02040c] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <CyberShieldLogo size={38} />
            <div>
              <h2 className="font-bold text-white">
                Cyber<span className="text-cyan-300">Shield</span>
              </h2>
              <p className="text-xs text-slate-500">{t.tagline}</p>
            </div>
          </div>

          <p className="text-sm text-slate-500">{t.footer}</p>

          <p className="text-xs text-slate-600">
            © 2026 CyberShield
          </p>
        </div>
      </footer>
    </main>
  );
}
