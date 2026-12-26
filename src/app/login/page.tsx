
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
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

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }

      localStorage.removeItem("cybershield-mode");
      router.push("/");
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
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
      const message =
        err instanceof Error ? err.message : "Unable to send reset email.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  function continueAsGuest() {
    localStorage.setItem("cybershield-mode", "guest");
    router.push("/");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#07111f] px-6 py-12 text-white">
      <section className="w-full max-w-md rounded-2xl border border-white/10 bg-[#102238] p-8 shadow-xl">
        <div className="text-center">
          <div className="text-6xl">🛡️</div>
          <h1 className="mt-5 text-3xl font-bold">
            Welcome to CyberShield
          </h1>
          <p className="mt-3 text-slate-400">
            Your Digital Safety Companion
          </p>
        </div>

        <h2 className="mt-9 text-center text-xl font-bold">
          {resetMode
            ? "Reset Your Password"
            : isRegister
              ? "Create Your Account"
              : "Sign In"}
        </h2>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-xl border border-white/10 bg-[#07111f] p-4 outline-none focus:border-cyan-400"
            />
          </div>

          {!resetMode && (
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-white/10 bg-[#07111f] p-4 outline-none focus:border-cyan-400"
              />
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
                className="text-sm font-semibold text-cyan-300 hover:underline"
              >
                Forgot Password?
              </button>
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-500/10 p-3 text-sm text-red-300"
            >
              {error}
            </p>
          )}

          {success && (
            <p
              role="status"
              className="rounded-lg bg-green-500/10 p-3 text-sm text-green-300"
            >
              {success}
            </p>
          )}

          {resetMode ? (
            <button
              type="button"
              onClick={handlePasswordReset}
              disabled={loading}
              className="w-full rounded-xl bg-cyan-400 p-4 font-bold text-slate-950 disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Reset Email"}
            </button>
          ) : (
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-cyan-400 p-4 font-bold text-slate-950 disabled:opacity-50"
            >
              {loading
                ? "Please wait..."
                : isRegister
                  ? "Create Account"
                  : "Sign In"}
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
              <span className="text-sm text-slate-500">OR</span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            <button
              onClick={continueAsGuest}
              className="w-full rounded-xl border border-cyan-400 p-4 font-semibold text-cyan-300 hover:bg-cyan-400/10"
            >
              Continue as Guest →
            </button>
          </>
        )}

        <p className="mt-6 text-center text-xs text-slate-500">
          Your account is securely managed through Firebase Authentication.
        </p>
      </section>
    </main>
  );
}
