
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signOut,
} from "firebase/auth";
import { auth } from "../lib/firebase";
import { isInstitutionalEmail } from "../lib/validators";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import {
  GraduationCap, Mail, LockKeyhole, Eye, EyeOff,
  ArrowRight, ShieldCheck, Loader2, CheckCircle2,
} from "lucide-react";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");

    const normalizedEmail = email.trim();

    if (!isInstitutionalEmail(normalizedEmail)) {
      setError("Only verified institutional .ac.bd email addresses are allowed.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);

    try {
      const credential = await createUserWithEmailAndPassword(
        auth, normalizedEmail, password
      );

      await sendEmailVerification(credential.user);
      await signOut(auth);

      setInfo(`Verification email sent to ${normalizedEmail}. Please verify your email before signing in.`);
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      const messages = {
        "auth/email-already-in-use": "This email is already registered. Please sign in.",
        "auth/weak-password": "Please choose a stronger password.",
        "auth/invalid-email": "Please enter a valid email address.",
        "auth/too-many-requests": "Too many attempts. Try again later.",
      };

      setError(messages[err.code] || "Registration failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative mx-auto flex min-h-[75vh] max-w-5xl items-center justify-center overflow-hidden py-10">
      <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-violet-200/30 blur-3xl" />

      <div className="relative grid w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl md:grid-cols-2">

        {/* Branding */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-800 p-10 text-white md:flex">
          <div>
            <div className="flex items-center gap-3">
              <GraduationCap className="h-10 w-10" />
              <div>
                <h2 className="font-bold">Campus Workspace</h2>
                <p className="text-xs text-blue-200">YOUR ACADEMIC SPACE</p>
              </div>
            </div>

            <div className="mt-28">
              <p className="mb-4 text-sm font-medium text-blue-200">
                START YOUR JOURNEY
              </p>
              <h1 className="text-4xl font-extrabold leading-tight">
                Organize your
                <br /> ideas.
                <br />
                <span className="text-blue-200">Shape your future.</span>
              </h1>
              <p className="mt-6 text-sm leading-7 text-blue-100">
                Create your personal academic workspace and keep
                your notes, research, and ideas organized.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-blue-200">
            <ShieldCheck className="h-4 w-4" />
            Secure institutional access for .ac.bd accounts
          </div>

          <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
        </div>

        {/* Registration Form */}
        <div className="p-6 sm:p-10 lg:p-12">
          <div className="mb-7 md:hidden">
            <GraduationCap className="mb-3 h-9 w-9 text-blue-600" />
            <h2 className="font-bold text-slate-900">Campus Workspace</h2>
          </div>

          <div className="mb-7">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <LockKeyhole className="h-6 w-6" />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Create account
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Join your academic workspace today.
            </p>
          </div>

          {error && (
            <Alert variant="destructive" className="mb-5 rounded-xl">
              <AlertTitle>Registration Failed</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {info && (
            <Alert className="mb-5 rounded-xl border-emerald-200 bg-emerald-50">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <AlertTitle>Account Created!</AlertTitle>
              <AlertDescription className="mt-2 text-emerald-800">
                {info}
                <Link to="/login" className="mt-3 block font-bold text-emerald-700">
                  Continue to Sign In →
                </Link>
              </AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-semibold text-slate-700">
                Institutional Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="student@iiuc.ac.bd"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 rounded-xl bg-slate-50 pl-10"
                  required
                  disabled={submitting}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-semibold text-slate-700">
                Password
              </label>
              <div className="relative">
                <LockKeyhole className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Minimum 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 rounded-xl bg-slate-50 pl-10 pr-12"
                  required
                  disabled={submitting}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="confirm" className="text-sm font-semibold text-slate-700">
                Confirm Password
              </label>
              <div className="relative">
                <LockKeyhole className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="confirm"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="h-12 rounded-xl bg-slate-50 pl-10 pr-12"
                  required
                  disabled={submitting}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {confirmPassword && (
                <p className={`text-xs ${password === confirmPassword ? "text-emerald-600" : "text-red-500"}`}>
                  {password === confirmPassword ? "✓ Passwords match" : "Passwords do not match"}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={submitting || Boolean(info)}
              className="h-12 w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 font-semibold shadow-lg shadow-blue-600/20 hover:from-blue-700 hover:to-indigo-700"
            >
              {submitting ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating Account...</>
              ) : (
                <>Create My Account <ArrowRight className="ml-2 h-4 w-4" /></>
              )}
            </Button>
          </form>

          <div className="my-7 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs text-slate-400">ALREADY REGISTERED?</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <div className="rounded-xl border bg-slate-50 p-4 text-center">
            <p className="text-sm text-slate-600">Already have an account?</p>
            <Link to="/login" className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800">
              Sign In <ArrowRight size={15} />
            </Link>
          </div>

          <p className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            Secure .ac.bd institutional registration
          </p>
        </div>
      </div>
    </div>
  );
}
