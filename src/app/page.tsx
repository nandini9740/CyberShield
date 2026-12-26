
"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState("English");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("cybershield-language");
    if (savedLanguage === "Kannada" || savedLanguage === "English") {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const isKannada = language === "Kannada";

  const t = {
    tagline: isKannada ? "ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಸಂಗಾತಿ" : "YOUR DIGITAL SAFETY COMPANION",
    home: isKannada ? "ಮುಖಪುಟ" : "Home",
    protection: isKannada ? "ರಕ್ಷಣೆ" : "Protection",
    learn: isKannada ? "ಕಲಿಯಿರಿ" : "Learn",
    emergency: isKannada ? "ತುರ್ತು ಸಹಾಯ" : "Emergency Help",
    loading: isKannada ? "ಲೋಡ್ ಆಗುತ್ತಿದೆ..." : "Loading...",
    welcome: isKannada ? "ಸ್ವಾಗತ" : "Welcome",
    logout: isKannada ? "ಲಾಗ್ ಔಟ್" : "Logout",
    signIn: isKannada ? "ಲಾಗಿನ್" : "Sign In",
    stayAlert: isKannada ? "ಜಾಗರೂಕರಾಗಿರಿ. ಸುರಕ್ಷಿತರಾಗಿರಿ." : "Stay Alert. Stay Protected.",
    hero1: isKannada ? "ನಿಮ್ಮ ಸುರಕ್ಷತೆ." : "Your Safety.",
    hero2: isKannada ? "ನಮ್ಮ ಆದ್ಯತೆ." : "Our Priority.",
    heroDescription: isKannada
      ? "ಡಿಜಿಟಲ್ ಜಗತ್ತಿನಲ್ಲಿ ಆತ್ಮವಿಶ್ವಾಸದಿಂದ ಸಂಚರಿಸಿ. ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳನ್ನು ಗುರುತಿಸಿ, ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಸೈಬರ್ ಬೆದರಿಕೆಗಳಿಂದ ನಿಮ್ಮನ್ನು ರಕ್ಷಿಸಿಕೊಳ್ಳಿ."
      : "Navigate the digital world with confidence. Identify online scams, check suspicious messages and learn how to protect yourself from cyber threats.",
    explore: isKannada ? "ರಕ್ಷಣೆಯನ್ನು ಅನ್ವೇಷಿಸಿ →" : "Explore Protection →",
    startLearning: isKannada ? "ಕಲಿಯಲು ಪ್ರಾರಂಭಿಸಿ" : "Start Learning",
    simple: isKannada ? "✓ ಸುಲಭವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಬಹುದು" : "✓ Simple to understand",
    ai: isKannada ? "✓ AI ಆಧಾರಿತ ಮಾರ್ಗದರ್ಶನ" : "✓ AI-powered guidance",
    languages: isKannada ? "✓ ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡ" : "✓ English & Kannada",
    defence: isKannada ? "ನಿಮ್ಮ ಡಿಜಿಟಲ್ ರಕ್ಷಣೆ" : "YOUR DIGITAL DEFENCE",
    protectionTitle: isKannada ? "ವಂಚಕರಿಗಿಂತ ಒಂದು ಹೆಜ್ಜೆ ಮುಂದೆ ಇರಿ" : "Stay One Step Ahead of Scammers",
    protectionDescription: isKannada
      ? "ಡಿಜಿಟಲ್ ಬೆದರಿಕೆಗಳನ್ನು ಗುರುತಿಸಲು ಮತ್ತು ಸುರಕ್ಷಿತ ನಿರ್ಧಾರಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಲು ಈ ಸಾಧನಗಳನ್ನು ಬಳಸಿ."
      : "Explore tools designed to help you identify digital threats and make safer online decisions.",
    featureLink: isKannada ? "ವೈಶಿಷ್ಟ್ಯವನ್ನು ಅನ್ವೇಷಿಸಿ →" : "Explore feature →",
    topics: isKannada ? "ಬೆದರಿಕೆಗಳನ್ನು ತಿಳಿಯಿರಿ" : "KNOW THE THREATS",
    topicsTitle: isKannada ? "ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳನ್ನು ಗುರುತಿಸಲು ಕಲಿಯಿರಿ" : "Learn to Recognize Online Scams",
    knowledge: isKannada ? "ಜ್ಞಾನವೇ ನಿಮ್ಮ ಅತ್ಯುತ್ತಮ ರಕ್ಷಣೆ." : "Knowledge is your best protection.",
    quizLabel: isKannada ? "ನಿಮ್ಮನ್ನು ಪರೀಕ್ಷಿಸಿಕೊಳ್ಳಿ" : "CHALLENGE YOURSELF",
    quizTitle: isKannada ? "ನೀವು ಎಷ್ಟು ಸೈಬರ್ ಜ್ಞಾನ ಹೊಂದಿದ್ದೀರಿ?" : "How Cyber Smart Are You?",
    quizDescription: isKannada
      ? "ಪ್ರಾಯೋಗಿಕ ಪ್ರಶ್ನೆಗಳ ಮೂಲಕ ನಿಮ್ಮ ಸೈಬರ್ ಸುರಕ್ಷತಾ ಜ್ಞಾನವನ್ನು ಪರೀಕ್ಷಿಸಿ. ವಂಚನೆಗಳನ್ನು ಗುರುತಿಸಲು ಮತ್ತು ಉತ್ತಮ ಡಿಜಿಟಲ್ ನಿರ್ಧಾರಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಲು ಕಲಿಯಿರಿ."
      : "Test your cyber safety knowledge with practical questions and everyday online situations. Learn to identify scams and make smarter digital decisions.",
    takeQuiz: isKannada ? "ಸೈಬರ್ ಸುರಕ್ಷತಾ ರಸಪ್ರಶ್ನೆ ಪ್ರಾರಂಭಿಸಿ →" : "Take the Cyber Safety Quiz →",
    needHelp: isKannada ? "ಸಹಾಯ ಬೇಕೇ?" : "NEED HELP?",
    scamTitle: isKannada ? "ನೀವು ವಂಚನೆಗೆ ಒಳಗಾಗಿದ್ದೀರಾ?" : "Think You've Been Scammed?",
    scamDescription: isKannada
      ? "ಭಾರತದಲ್ಲಿ ಆನ್‌ಲೈನ್ ಹಣಕಾಸು ವಂಚನೆ ನಡೆದಿರುವ ಅನುಮಾನವಿದ್ದರೆ ತಕ್ಷಣ ವರದಿ ಮಾಡಿ. ತ್ವರಿತ ಕ್ರಮವು ಹೆಚ್ಚಿನ ನಷ್ಟವನ್ನು ತಡೆಯಲು ಸಹಾಯ ಮಾಡಬಹುದು."
      : "If you suspect an online financial fraud in India, report it immediately. Quick action may help limit further loss.",
    report: isKannada ? "ಸೈಬರ್ ಅಪರಾಧ ವರದಿ ಮಾಡಿ →" : "Report Cyber Crime →",
    helpline: isKannada ? "ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ" : "Cyber Crime Helpline",
    helplineDescription: isKannada
      ? "ಭಾರತದಲ್ಲಿ ಹಣಕಾಸು ಸೈಬರ್ ವಂಚನೆಯನ್ನು ವರದಿ ಮಾಡಲು 1930ಕ್ಕೆ ಕರೆ ಮಾಡಿ."
      : "Call 1930 to report financial cyber fraud in India.",
    call: isKannada ? "1930ಕ್ಕೆ ಕರೆ ಮಾಡಿ" : "Call 1930",
    footer: isKannada ? "ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಸಂಗಾತಿ" : "Your Digital Safety Companion",
  };

  const features = [
    {
      icon: "🔗",
      title: isKannada ? "ಲಿಂಕ್ ಸುರಕ್ಷತಾ ಪರಿಶೀಲಕ" : "Link Safety Scanner",
      description: isKannada ? "ಅನುಮಾನಾಸ್ಪದ ವೆಬ್‌ಸೈಟ್ ಲಿಂಕ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಆನ್‌ಲೈನ್ ಬೆದರಿಕೆಗಳನ್ನು ಗುರುತಿಸಿ." : "Check suspicious website links and identify known online threats.",
      tag: isKannada ? "URL ರಕ್ಷಣೆ" : "URL PROTECTION",
      href: "/scan-url",
    },
    {
      icon: "💬",
      title: isKannada ? "ಸಂದೇಶ ವಂಚನೆ ಪರಿಶೀಲಕ" : "Message Scam Checker",
      description: isKannada ? "ಅನುಮಾನಾಸ್ಪದ SMS, WhatsApp ಸಂದೇಶಗಳು ಮತ್ತು ಇಮೇಲ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ." : "Understand suspicious SMS, WhatsApp messages and emails.",
      tag: isKannada ? "AI ಸಂದೇಶ ವಿಶ್ಲೇಷಣೆ" : "AI MESSAGE ANALYSIS",
      href: "/message-checker",
    },
    {
      icon: "🤖",
      title: isKannada ? "ಸೈಬರ್ ಸುರಕ್ಷತಾ ಚಾಟ್‌ಬಾಟ್" : "Cyber Safety Chatbot",
      description: isKannada ? "ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳು, UPI ವಂಚನೆ ಮತ್ತು ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆ ಕುರಿತು AI ಜೊತೆ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ." : "Ask AI questions about online scams, UPI fraud and digital safety.",
      tag: isKannada ? "AI ಸೈಬರ್ ಸಹಾಯಕ" : "AI CYBER ASSISTANT",
      href: "/chatbot",
    },
    {
      icon: "📋",
      title: isKannada ? "ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ" : "Scan History",
      description: isKannada
        ? "ನೀವು ಪರಿಶೀಲಿಸಿದ ಲಿಂಕ್‌ಗಳು ಮತ್ತು ಸಂದೇಶಗಳ ಹಿಂದಿನ ಫಲಿತಾಂಶಗಳನ್ನು ವೀಕ್ಷಿಸಿ."
        : "View your previous URL scans and message scam checker results.",
      tag: isKannada ? "ಹಿಂದಿನ ದಾಖಲೆಗಳು" : "YOUR SCAN RECORDS",
      href: "/history",
    },
    {
      icon: "📚",
      title: isKannada ? "ಸೈಬರ್ ಕಲಿಕಾ ಕೇಂದ್ರ" : "Cyber Learning Centre",
      description: isKannada ? "ಫಿಶಿಂಗ್, UPI ವಂಚನೆ ಮತ್ತು ಆನ್‌ಲೈನ್ ಮೋಸಗಳನ್ನು ಗುರುತಿಸಲು ಕಲಿಯಿರಿ." : "Learn how to recognize phishing, UPI fraud and online scams.",
      tag: isKannada ? "ಕಲಿಯಿರಿ ಮತ್ತು ರಕ್ಷಿಸಿಕೊಳ್ಳಿ" : "LEARN & PROTECT",
      href: "/learn",
    },
    {
      icon: "🧠",
      title: isKannada ? "ಸೈಬರ್ ಸುರಕ್ಷತಾ ರಸಪ್ರಶ್ನೆ" : "Cyber Safety Quiz",
      description: isKannada ? "ನೈಜ ಜೀವನದ ಸನ್ನಿವೇಶಗಳ ಮೂಲಕ ನಿಮ್ಮ ಜ್ಞಾನವನ್ನು ಪರೀಕ್ಷಿಸಿ." : "Test your knowledge with interactive real-life scenarios.",
      tag: isKannada ? "ನಿಮ್ಮ ಜ್ಞಾನ ಪರೀಕ್ಷಿಸಿ" : "TEST YOUR KNOWLEDGE",
      href: "/quiz",
    },
    {
  icon: "📊",
  title: "Security Dashboard",
  description: "View your security statistics, scan results and recent activities.",
  tag: "SECURITY OVERVIEW",
  href: "/dashboard",
},

{
  icon: "🏆",
  title: "Badges & Achievements",
  description: "Earn rewards and unlock badges by completing cybersecurity activities.",
  tag: "YOUR REWARDS",
  href: "/achievements",
},

  ];

  const topics = [
    {
      icon: "💳",
      title: isKannada ? "UPI ಮತ್ತು ಪಾವತಿ ವಂಚನೆ" : "UPI & Payment Fraud",
      description: isKannada ? "ನಕಲಿ ಪಾವತಿ ವಿನಂತಿಗಳು ಮತ್ತು QR ವಂಚನೆಗಳನ್ನು ಗುರುತಿಸಿ." : "Recognize fake payment requests and QR scams.",
    },
    {
      icon: "🎣",
      title: isKannada ? "ಫಿಶಿಂಗ್ ದಾಳಿಗಳು" : "Phishing Attacks",
      description: isKannada ? "ನಕಲಿ ಲಿಂಕ್‌ಗಳು, ಇಮೇಲ್‌ಗಳು ಮತ್ತು ಸಂದೇಶಗಳನ್ನು ಗುರುತಿಸಿ." : "Identify fraudulent links, emails and messages.",
    },
    {
      icon: "🛍️",
      title: isKannada ? "ಆನ್‌ಲೈನ್ ಶಾಪಿಂಗ್ ವಂಚನೆಗಳು" : "Online Shopping Scams",
      description: isKannada ? "ನಕಲಿ ಶಾಪಿಂಗ್ ವೆಬ್‌ಸೈಟ್‌ಗಳ ಬಗ್ಗೆ ಎಚ್ಚರಿಕೆಯಿಂದಿರಿ." : "Stay alert to fake shopping websites.",
    },
    {
      icon: "💼",
      title: isKannada ? "ಉದ್ಯೋಗ ಮತ್ತು ಹೂಡಿಕೆ ವಂಚನೆಗಳು" : "Job & Investment Scams",
      description: isKannada ? "ನಕಲಿ ಉದ್ಯೋಗ ಕೊಡುಗೆಗಳು ಮತ್ತು ಹೂಡಿಕೆ ಮೋಸಗಳಿಂದ ದೂರವಿರಿ." : "Avoid fake job offers and investment traps.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#07111f] text-white">
      <header className="border-b border-white/10 bg-[#07111f]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/15 text-2xl">🛡️</div>
            <div>
              <h1 className="text-xl font-bold tracking-wide">CyberShield</h1>
              <p className="text-xs text-cyan-300">{t.tagline}</p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#home" className="hover:text-cyan-300">{t.home}</a>
            <a href="#protection" className="hover:text-cyan-300">{t.protection}</a>
            <a href="#learning" className="hover:text-cyan-300">{t.learn}</a>
            <a href="#help" className="hover:text-cyan-300">{t.emergency}</a>
          </nav>

          <div className="flex items-center gap-3">
            <a href="/language" className="rounded-lg border border-white/15 px-3 py-2 text-xs sm:text-sm">
              {isKannada ? "ಭಾಷೆ" : "Language"}
            </a>

            {loading ? (
              <span className="text-sm text-slate-400">{t.loading}</span>
            ) : user ? (
              <div className="flex items-center gap-3">
                <span className="hidden text-sm text-cyan-300 sm:block">
                  {t.welcome}, {user.email}
                </span>
                <button onClick={handleLogout} className="rounded-xl bg-red-500 px-5 py-3 text-sm font-bold text-white hover:bg-red-400">
                  {t.logout}
                </button>
              </div>
            ) : (
              <a href="/login" className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-300">
                {t.signIn}
              </a>
            )}
          </div>
        </div>
      </header>

      <section id="home" className="relative overflow-hidden">
        <div className="absolute -right-40 -top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
              <span>✦</span> {t.stayAlert}
            </div>

            <h2 className="text-5xl font-extrabold leading-tight tracking-tight md:text-6xl">
              {t.hero1}
              <br />
              <span className="text-cyan-400">{t.hero2}</span>
            </h2>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              {t.heroDescription}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#protection" className="rounded-xl bg-cyan-400 px-6 py-4 font-bold text-slate-950 transition hover:bg-cyan-300">
                {t.explore}
              </a>
              <a href="#learning" className="rounded-xl border border-white/20 px-6 py-4 font-semibold hover:bg-white/5">
                {t.startLearning}
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-7 text-sm text-slate-400">
              <span>{t.simple}</span>
              <span>{t.ai}</span>
              <span>{t.languages}</span>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative flex h-80 w-80 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/5 shadow-[0_0_100px_rgba(34,211,238,0.12)] md:h-96 md:w-96">
              <div className="absolute inset-7 rounded-full border border-dashed border-cyan-400/30" />
              <div className="absolute inset-14 rounded-full border border-cyan-400/20" />
              <div className="text-center">
                <div className="text-8xl">🛡️</div>
                <p className="mt-5 text-xl font-bold text-cyan-300">CyberShield</p>
                <p className="mt-1 text-sm text-slate-400">{isKannada ? "ಕ್ಲಿಕ್ ಮಾಡುವ ಮೊದಲು ಯೋಚಿಸಿ" : "Think Before You Click"}</p>
              </div>
              <div className="absolute right-2 top-12 rounded-xl border border-white/10 bg-[#14253a] px-4 py-3 text-sm shadow-xl">
                🔒 {isKannada ? "ಆನ್‌ಲೈನ್ ಸುರಕ್ಷತೆ" : "Online Safety"}
              </div>
              <div className="absolute bottom-12 left-0 rounded-xl border border-white/10 bg-[#14253a] px-4 py-3 text-sm shadow-xl">
                ✨ {isKannada ? "ಸ್ಮಾರ್ಟ್ ರಕ್ಷಣೆ" : "Smart Protection"}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="protection" className="bg-[#0b1929] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold tracking-[0.25em] text-cyan-400">{t.defence}</p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">{t.protectionTitle}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">{t.protectionDescription}</p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <a key={feature.title} href={feature.href} className="group rounded-2xl border border-white/10 bg-[#102238] p-7 transition hover:-translate-y-2 hover:border-cyan-400/50">
                <div className="text-4xl">{feature.icon}</div>
                <p className="mt-7 text-xs font-bold tracking-wider text-cyan-400">{feature.tag}</p>
                <h3 className="mt-3 text-xl font-bold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{feature.description}</p>
                <p className="mt-6 text-sm font-semibold text-cyan-300">{t.featureLink}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="learning" className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold tracking-[0.25em] text-cyan-400">{t.topics}</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-bold md:text-4xl">{t.topicsTitle}</h2>
            <span className="text-sm text-slate-400">{t.knowledge}</span>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((topic) => (
              <div key={topic.title} className="rounded-2xl border border-white/10 bg-[#102238] p-6">
                <div className="text-4xl">{topic.icon}</div>
                <h3 className="mt-5 font-bold">{topic.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{topic.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="quiz" className="bg-[#0b1929] px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl border border-cyan-400/20 bg-[#102238] p-10 text-center md:p-16">
          <div className="text-6xl">🧠</div>
          <p className="mt-6 text-sm font-bold tracking-[0.25em] text-cyan-400">{t.quizLabel}</p>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">{t.quizTitle}</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">{t.quizDescription}</p>
          <a href="/quiz" className="mt-8 inline-block rounded-xl bg-cyan-400 px-8 py-4 font-bold text-slate-950 transition hover:bg-cyan-300">
            {t.takeQuiz}
          </a>
        </div>
      </section>

      <section id="help" className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl border border-red-400/20 bg-red-500/5 p-8 md:p-12">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div>
                <p className="text-sm font-bold tracking-[0.25em] text-red-400">{t.needHelp}</p>
                <h2 className="mt-4 text-3xl font-bold md:text-4xl">{t.scamTitle}</h2>
                <p className="mt-5 leading-7 text-slate-300">{t.scamDescription}</p>
                <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer" className="mt-7 inline-block rounded-xl bg-red-500 px-7 py-4 font-bold text-white transition hover:bg-red-400">
                  {t.report}
                </a>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#102238] p-7">
                <div className="text-4xl">📞</div>
                <h3 className="mt-4 text-xl font-bold">{t.helpline}</h3>
                <p className="mt-2 text-4xl font-extrabold text-cyan-300">1930</p>
                <p className="mt-3 text-sm leading-6 text-slate-400">{t.helplineDescription}</p>
                <a href="tel:1930" className="mt-5 inline-block rounded-lg border border-cyan-400/40 px-5 py-3 text-sm font-semibold text-cyan-300 hover:bg-cyan-400/10">
                  {t.call}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#050c16] px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-xl font-bold text-white">🛡️ CyberShield</h2>
            <p className="mt-2 text-sm text-slate-400">{t.footer}</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-400">
            <a href="/scan-url" className="hover:text-cyan-300">{isKannada ? "ಲಿಂಕ್ ಪರಿಶೀಲಕ" : "Link Scanner"}</a>
            <a href="/message-checker" className="hover:text-cyan-300">{isKannada ? "ಸಂದೇಶ ಪರಿಶೀಲಕ" : "Message Checker"}</a>
            <a href="/learn" className="hover:text-cyan-300">{t.learn}</a>
            <a href="/quiz" className="hover:text-cyan-300">{isKannada ? "ರಸಪ್ರಶ್ನೆ" : "Quiz"}</a>
            <a href="/chatbot" className="hover:text-cyan-300">{isKannada ? "ಸೈಬರ್ ಚಾಟ್‌ಬಾಟ್" : "Cyber Safety Chatbot"}</a>
            <a href="/history" className="hover:text-cyan-300">{isKannada ? "ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ" : "Scan History"}</a>
          </div>

          <p className="text-xs text-slate-500">© 2026 CyberShield. {t.stayAlert}</p>
        </div>
      </footer>
    </main>
  );
}
