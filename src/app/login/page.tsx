"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInAnonymously,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [resetMode, setResetMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }

      localStorage.removeItem("cybershield-mode");
      router.replace("/");
    } catch (err: unknown) {
      const code =
        typeof err === "object" && err !== null && "code" in err
          ? String(err.code)
          : "";

      const messages: Record<string, string> = {
        "auth/email-already-in-use": "This email is already registered. Please sign in.",
        "auth/invalid-email": "Please enter a valid email address.",
        "auth/invalid-credential": "Incorrect email or password. Please try again.",
        "auth/user-not-found": "No account found with this email address.",
        "auth/wrong-password": "Incorrect password. Please try again.",
        "auth/weak-password": "Password must contain at least 6 characters.",
        "auth/too-many-requests": "Too many attempts. Please try again later.",
        "auth/network-request-failed": "Network error. Please check your internet connection.",
      };

      setError(
        messages[code] ||
          (err instanceof Error ? err.message : "Something went wrong.")
      );
    } finally {
      setLoading(false);
    }
  }

  async function handlePasswordReset() {
    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Please enter your registered email address first.");
      return;
    }

    setLoading(true);

    try {
      await sendPasswordResetEmail(auth, email.trim());
      setSuccess(
        "Password reset email sent! Please check your inbox and follow the instructions."
      );
    } catch (err: unknown) {
      const code =
        typeof err === "object" && err !== null && "code" in err
          ? String(err.code)
          : "";

      const messages: Record<string, string> = {
        "auth/invalid-email": "Please enter a valid email address.",
        "auth/user-not-found": "No account found with this email address.",
        "auth/too-many-requests": "Too many attempts. Please try again later.",
        "auth/network-request-failed": "Network error. Please check your internet connection.",
      };

      setError(
        messages[code] ||
          (err instanceof Error ? err.message : "Unable to send reset email.")
      );
    } finally {
      setLoading(false);
    }
  }

  async function continueAsGuest() {
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await signInAnonymously(auth);

      localStorage.setItem("cybershield-mode", "guest");
      router.replace("/");
    } catch (err: unknown) {
      const code =
        typeof err === "object" && err !== null && "code" in err
          ? String(err.code)
          : "";

      const messages: Record<string, string> = {
        "auth/operation-not-allowed":
          "Guest sign-in is not enabled yet. Please enable Anonymous Authentication in Firebase.",
        "auth/network-request-failed":
          "Network error. Please check your internet connection.",
        "auth/too-many-requests":
          "Too many attempts. Please try again later.",
      };

      setError(
        messages[code] ||
          (err instanceof Error ? err.message : "Unable to continue as guest.")
      );
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#070f21] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050b1d] px-4 py-7 text-white sm:px-6 sm:py-10">
      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />

      <section className="relative my-auto w-full max-w-md overflow-hidden rounded-3xl border border-cyan-400/20 bg-[#0d1930]/95 shadow-2xl shadow-black/40">
        <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500" />

        <div className="p-5 sm:p-8">
          <header className="text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-cyan-400/20 bg-cyan-400/10 text-5xl shadow-lg shadow-cyan-500/10">
              🛡️
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight">
              Cyber<span className="text-cyan-400">Shield</span>
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Your Digital Safety Companion
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1.5 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Secure Authentication
            </div>
          </header>

          <div className="mt-8">
            <h2 className="text-center text-2xl font-bold">
              {resetMode
                ? "Reset Your Password"
                : isRegister
                  ? "Create Your Account"
                  : "Welcome Back"}
            </h2>

            <p className="mt-2 text-center text-sm text-slate-400">
              {resetMode
                ? "We'll send you an email to reset your password."
                : isRegister
                  ? "Join CyberShield and protect your digital world."
                  : "Sign in to continue your cyber safety journey."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-200"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className={inputClass}
              />
            </div>

            {!resetMode && (
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-slate-200"
                >
                  Password
                </label>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    autoComplete={
                      isRegister ? "new-password" : "current-password"
                    }
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className={`${inputClass} pr-20`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>
            )}

            {!isRegister && !resetMode && (
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => {
                    setResetMode(true);
                    setError("");
                    setSuccess("");
                  }}
                  className="text-sm font-semibold text-cyan-300 transition hover:text-cyan-200 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-sm leading-6 text-red-300"
              >
                ⚠️ {error}
              </div>
            )}

            {success && (
              <div
                role="status"
                className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-3 text-sm leading-6 text-emerald-300"
              >
                ✓ {success}
              </div>
            )}

            {resetMode ? (
              <button
                type="button"
                onClick={handlePasswordReset}
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-3.5 font-bold text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Reset Email"}
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-3.5 font-bold text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading
                  ? "Please wait..."
                  : isRegister
                    ? "Create Account →"
                    : "Sign In →"}
              </button>
            )}
          </form>

          {resetMode ? (
            <p className="mt-6 text-center text-sm text-slate-400">
              Remember your password?{" "}
              <button
                type="button"
                onClick={() => {
                  setResetMode(false);
                  setError("");
                  setSuccess("");
                }}
                className="font-semibold text-cyan-300 hover:underline"
              >
                Back to Sign In
              </button>
            </p>
          ) : (
            <p className="mt-6 text-center text-sm text-slate-400">
              {isRegister
                ? "Already have an account?"
                : "New to CyberShield?"}{" "}
              <button
                type="button"
                onClick={() => {
                  setIsRegister(!isRegister);
                  setError("");
                  setSuccess("");
                  setPassword("");
                  setShowPassword(false);
                }}
                className="font-semibold text-cyan-300 hover:underline"
              >
                {isRegister ? "Sign In" : "Create Account"}
              </button>
            </p>
          )}

          {!resetMode && (
            <>
              <div className="my-6 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-xs font-semibold tracking-widest text-slate-500">
                  OR
                </span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              <button
                type="button"
                onClick={continueAsGuest}
                disabled={loading}
                className="w-full rounded-xl border border-cyan-400/30 bg-cyan-400/5 px-4 py-3.5 font-semibold text-cyan-300 transition hover:bg-cyan-400/10 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Please wait..." : "Continue as Guest →"}
              </button>
            </>
          )}

          <div className="mt-7 border-t border-white/5 pt-5 text-center">
            <p className="text-xs leading-5 text-slate-500">
              🔒 Your account is securely managed through Firebase
              Authentication.
            </p>

            <Link
              href="/"
              className="mt-4 inline-block text-xs font-semibold text-slate-400 transition hover:text-cyan-300"
            >
              ← Back to CyberShield Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}