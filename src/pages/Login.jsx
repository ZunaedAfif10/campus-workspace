
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "../lib/firebase";
import { isInstitutionalEmail } from "../lib/validators";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Card,
  CardContent,
} from "../components/ui/card";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "../components/ui/alert";
import {
  ArrowRight,
  BookOpen,
  Eye,
  EyeOff,
  GraduationCap,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
  Loader2,
} from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const normalizedEmail = email.trim();

    if (!isInstitutionalEmail(normalizedEmail)) {
      setError(
        "Access is restricted to .ac.bd institutional email addresses."
      );
      return;
    }

    setSubmitting(true);

    try {
      const credential = await signInWithEmailAndPassword(
        auth,
        normalizedEmail,
        password
      );

      if (!credential.user.emailVerified) {
        await signOut(auth);
        setError(
          "Your email address is not verified yet. Please check your inbox and verify before signing in."
        );
        return;
      }

      navigate("/dashboard");
    } catch (err) {
      console.error("Login error:", err);

      const messages = {
        "auth/invalid-credential":
          "Incorrect email or password. Please try again.",
        "auth/user-not-found":
          "No account found with this email address.",
        "auth/wrong-password":
          "Incorrect password. Please try again.",
        "auth/too-many-requests":
          "Too many attempts. Please try again later.",
        "auth/network-request-failed":
          "Network error. Please check your internet connection.",
        "auth/invalid-email":
          "Please enter a valid email address.",
      };

      setError(
        messages[err.code] ||
          err.message ||
          "Unable to sign in. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-[75vh] items-center justify-center overflow-hidden py-10">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-violet-200/30 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl shadow-slate-300/40 md:grid-cols-2">

        {/* Left Branding Panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-800 p-10 text-white md:flex lg:p-12">

          <div className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full border-[40px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full border-[40px] border-white/10" />

          <div className="relative">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
                <GraduationCap className="h-6 w-6" />
              </div>

              <div>
                <h2 className="font-bold tracking-wide">
                  Campus Workspace
                </h2>
                <p className="text-xs text-blue-200">
                  YOUR ACADEMIC SPACE
                </p>
              </div>
            </div>

            <div className="mt-24">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-100">
                <Sparkles className="h-3.5 w-3.5" />
                Welcome back
              </div>

              <h1 className="text-4xl font-extrabold leading-tight lg:text-5xl">
                Your knowledge.
                <br />
                Your journey.
                <br />
                <span className="text-blue-200">
                  Your space.
                </span>
              </h1>

              <p className="mt-6 max-w-sm text-sm leading-7 text-blue-100">
                Sign in to access your personal academic workspace.
                Keep your notes, research, and ideas organized
                in one secure place.
              </p>
            </div>
          </div>

          <div className="relative mt-16 space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">
                  Private & Secure
                </p>
                <p className="text-xs text-blue-200">
                  Designed for verified institutional accounts.
                </p>
              </div>
            </div>

            <div className="h-px bg-white/15" />

            <p className="text-xs text-blue-200">
              © {new Date().getFullYear()} Campus Workspace. All rights reserved.
            </p>
          </div>
        </div>

        {/* Right Login Panel */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">

          {/* Mobile branding */}
          <div className="mb-8 flex items-center gap-3 md:hidden">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-lg">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">
                Campus Workspace
              </h2>
              <p className="text-xs text-slate-500">
                YOUR ACADEMIC SPACE
              </p>
            </div>
          </div>

          <div className="mb-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <LockKeyhole className="h-6 w-6" />
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Sign in
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Welcome back! Enter your institutional credentials
              to continue.
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <Alert
              variant="destructive"
              className="mb-6 rounded-xl border-red-200 bg-red-50"
            >
              <AlertTitle className="font-semibold">
                Sign-In Failed
              </AlertTitle>
              <AlertDescription className="mt-1 text-sm leading-6">
                {error}
              </AlertDescription>
            </Alert>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-sm font-semibold text-slate-700"
              >
                Institutional Email
              </label>

              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                <Input
                  id="email"
                  type="email"
                  placeholder="student@iiuc.ac.bd"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="username"
                  className="h-12 rounded-xl border-slate-200 bg-slate-50 pl-10 transition-all focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                  required
                  disabled={submitting}
                />
              </div>

              <p className="text-xs text-slate-400">
                Use your verified university email address.
              </p>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="text-sm font-semibold text-slate-700"
              >
                Password
              </label>

              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  className="h-12 rounded-xl border-slate-200 bg-slate-50 pl-10 pr-12 transition-all focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                  required
                  disabled={submitting}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  aria-pressed={showPassword}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={submitting}
              className="h-12 w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 font-semibold shadow-lg shadow-blue-600/20 transition-all hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl disabled:opacity-70"
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing you in...
                </>
              ) : (
                <>
                  Sign In to Workspace
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-medium text-slate-400">
              NEW TO CAMPUS WORKSPACE?
            </span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          {/* Register */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
            <p className="text-sm text-slate-600">
              Don't have an account yet?
            </p>

            <Link
              to="/register"
              className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-blue-600 transition hover:text-blue-800"
            >
              Create an Account
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Security Footer */}
          <div className="mt-7 flex items-center justify-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            Secure access for verified .ac.bd accounts
          </div>

        </div>
      </div>
    </div>
  );
}
