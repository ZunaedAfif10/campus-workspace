
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import PageHeading from "../components/PageHeading";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import {
  ArrowRight,
  BookOpen,
  ShieldCheck,
  Cloud,
  GraduationCap,
  Sparkles,
  LockKeyhole,
  NotebookPen,
} from "lucide-react";

export default function Home() {
  const { isAuthorized } = useAuth();

  const features = [
    {
      icon: NotebookPen,
      title: "Personal Workspace",
      description:
        "Keep your course materials, research ideas, and important notes organized in one place.",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: ShieldCheck,
      title: "Private & Secure",
      description:
        "Your notes belong to you. Enjoy a private workspace designed for verified university accounts.",
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      icon: Cloud,
      title: "Cloud Powered",
      description:
        "Access your notes whenever you need them with reliable cloud-backed storage.",
      color: "text-violet-600",
      bg: "bg-violet-50",
    },
  ];

  return (
    <div className="relative min-h-screen space-y-20 overflow-hidden pb-12">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="pointer-events-none absolute left-0 top-96 h-80 w-80 rounded-full bg-violet-200/20 blur-3xl" />

      {/* Hero */}
      <section className="relative pt-10 md:pt-16">
        <div className="mx-auto max-w-4xl text-center">

          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-medium text-blue-700 shadow-sm backdrop-blur">
            <Sparkles className="h-4 w-4" />
            Your academic journey, organized
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-7xl">
            Your Ideas.
            <br />
            Your Research.
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
              Your Workspace.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Welcome to your Department Campus Workspace — a private,
            beautifully organized space to manage course notes, research,
            and academic ideas. Built exclusively for verified institutional
            email accounts.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            {isAuthorized ? (
              <>
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-xl bg-blue-600 px-8 shadow-lg shadow-blue-600/20 hover:bg-blue-700"
                >
                  <Link to="/dashboard">
                    Go to Dashboard
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-xl border-slate-300 bg-white px-8"
                >
                  <Link to="/notes">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Explore My Notes
                  </Link>
                </Button>
              </>
            ) : (
              <>
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-xl bg-blue-600 px-8 shadow-lg shadow-blue-600/20 hover:bg-blue-700"
                >
                  <Link to="/register">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-xl border-slate-300 bg-white px-8"
                >
                  <Link to="/login">
                    Sign In
                  </Link>
                </Button>
              </>
            )}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-5 text-sm text-slate-500">
            <span className="flex items-center gap-2">
              <LockKeyhole className="h-4 w-4 text-emerald-600" />
              Private workspace
            </span>
            <span className="hidden h-4 w-px bg-slate-300 sm:block" />
            <span className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-blue-600" />
              Built for academia
            </span>
          </div>
        </div>
      </section>

      {/* Workspace Preview */}
      <section className="relative mx-auto max-w-5xl px-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-3 shadow-2xl shadow-slate-300/40 backdrop-blur sm:rounded-3xl sm:p-5">

          <div className="flex items-center justify-between border-b border-slate-100 px-3 pb-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-400" />
              <div className="h-3 w-3 rounded-full bg-yellow-400" />
              <div className="h-3 w-3 rounded-full bg-green-400" />
            </div>
            <span className="text-xs font-medium tracking-wide text-slate-400">
              CAMPUS WORKSPACE
            </span>
            <BookOpen className="h-4 w-4 text-slate-400" />
          </div>

          <div className="grid gap-4 p-3 sm:grid-cols-[1fr_1.5fr] sm:p-6">

            <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white">
              <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                <GraduationCap className="h-6 w-6" />
              </div>

              <p className="text-sm text-blue-100">YOUR ACADEMIC SPACE</p>
              <h3 className="mt-2 text-2xl font-bold">
                Think. Learn. Create.
              </h3>
              <p className="mt-3 text-sm leading-6 text-blue-100">
                Everything important, organized in one private place.
              </p>

              <div className="mt-8 h-1.5 overflow-hidden rounded-full bg-white/20">
                <div className="h-full w-2/3 rounded-full bg-white" />
              </div>
              <p className="mt-2 text-xs text-blue-100">
                Your journey starts here
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    YOUR COLLECTION
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">
                    Organized thoughts.
                  </h3>
                </div>
                <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
                  <NotebookPen className="h-5 w-5" />
                </div>
              </div>

              {[
                { title: "Course Notes", sub: "Keep learning organized", color: "bg-blue-100 text-blue-600" },
                { title: "Research Ideas", sub: "Capture your next big idea", color: "bg-violet-100 text-violet-600" },
                { title: "Study Materials", sub: "Everything within reach", color: "bg-emerald-100 text-emerald-600" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3 transition hover:border-blue-200 hover:bg-blue-50/50"
                >
                  <div className={`rounded-lg p-2 ${item.color}`}>
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-500">{item.sub}</p>
                  </div>
                  <ArrowRight className="ml-auto h-4 w-4 text-slate-400" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative mx-auto max-w-6xl px-2">
        <div className="mb-10 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Everything you need
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            A smarter way to stay organized.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-500">
            Less time managing information. More time focusing on what matters.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Card
                key={feature.title}
                className="group rounded-2xl border-slate-200/80 bg-white/80 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50"
              >
                <CardHeader>
                  <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl ${feature.bg} ${feature.color} transition-transform duration-300 group-hover:scale-110`}>
                    <Icon className="h-6 w-6" />
                  </div>

                  <CardTitle className="text-lg font-bold text-slate-900">
                    {feature.title}
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <p className="text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      {!isAuthorized && (
        <section className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-violet-700 px-6 py-12 text-center shadow-xl shadow-indigo-200/50 sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full border-[35px] border-white/10" />

          <div className="relative">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white">
              <Sparkles className="h-7 w-7" />
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to organize your ideas?
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-100">
              Create your account with your institutional email and
              start building your personal academic workspace.
            </p>

            <Button
              asChild
              size="lg"
              className="mt-8 h-12 rounded-xl bg-white px-8 font-semibold text-blue-700 shadow-lg hover:bg-blue-50"
            >
              <Link to="/register">
                Create Your Account
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <p className="mt-5 text-xs text-blue-200">
              Exclusive access for verified .ac.bd email accounts
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
