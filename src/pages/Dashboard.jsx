
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  collection,
  getDocs,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { db } from "../lib/firebase";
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
  Clock,
  FileText,
  Plus,
  Sparkles,
  TrendingUp,
  NotebookPen,
  LayoutDashboard,
  RefreshCw,
} from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();

  const [recentNotes, setRecentNotes] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    let active = true;

    const loadSummary = async () => {
      try {
        setLoading(true);
        setError("");

        const q = query(
          collection(db, "notes"),
          where("userId", "==", user.uid),
          orderBy("createdAt", "desc")
        );

        const snap = await getDocs(q);

        if (!active) return;

        const all = snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));

        setTotalCount(all.length);
        setRecentNotes(all.slice(0, 4));
      } catch (err) {
        console.error("Dashboard loading error:", err);
        if (active) {
          setError("Unable to load your notes. Please try again.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadSummary();

    return () => {
      active = false;
    };
  }, [user]);

  const firstName = user?.displayName?.split(" ")[0] ||
    user?.email?.split("@")[0] ||
    "Student";

  const getDate = (timestamp) => {
    if (!timestamp?.toDate) return "Recently created";

    return timestamp.toDate().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="relative min-h-screen space-y-8 overflow-hidden pb-12">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />

      {/* Header */}
      <section className="relative">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
              <LayoutDashboard className="h-3.5 w-3.5" />
              PERSONAL WORKSPACE
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                {firstName}
              </span>
              <span className="ml-2 inline-block">👋</span>
            </h1>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Your academic workspace is ready. Let's get things done.
            </p>
          </div>

          <Button
            asChild
            className="h-11 rounded-xl bg-blue-600 px-5 shadow-lg shadow-blue-600/20 hover:bg-blue-700"
          >
            <Link to="/notes">
              <Plus className="mr-2 h-4 w-4" />
              Create New Note
            </Link>
          </Button>
        </div>
      </section>

      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-violet-700 p-6 text-white shadow-xl shadow-indigo-200/40 sm:p-9">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-white/5 blur-2xl" />

        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-blue-100">
              <Sparkles className="h-3.5 w-3.5" />
              YOUR SPACE TO THINK BIG
            </div>

            <h2 className="text-2xl font-bold leading-tight sm:text-3xl">
              Every great idea
              <br />
              starts with a note.
            </h2>

            <p className="mt-3 max-w-md text-sm leading-7 text-blue-100">
              Capture your thoughts, organize your research, and
              keep your academic journey moving forward.
            </p>

            <Button
              asChild
              variant="secondary"
              className="mt-6 h-11 rounded-xl bg-white px-5 font-semibold text-blue-700 hover:bg-blue-50"
            >
              <Link to="/notes">
                Explore My Notes
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="hidden h-36 w-36 items-center justify-center rounded-3xl border border-white/20 bg-white/10 backdrop-blur-sm md:flex">
            <NotebookPen className="h-20 w-20 text-white/90" strokeWidth={1.2} />
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-900">
            Your Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            A quick look at your personal workspace.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {/* Total Notes */}
          <Card className="group rounded-2xl border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-transform group-hover:scale-110">
                  <FileText className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  All time
                </span>
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                Total Personal Notes
              </p>

              <div className="mt-1 flex items-end gap-2">
                <span className="text-4xl font-extrabold tracking-tight text-slate-900">
                  {loading ? "—" : totalCount}
                </span>
                <span className="mb-1 text-xs text-slate-400">
                  notes saved
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Recent Notes */}
          <Card className="group rounded-2xl border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition-transform group-hover:scale-110">
                  <BookOpen className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                  Latest
                </span>
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                Recently Added
              </p>

              <div className="mt-1 flex items-end gap-2">
                <span className="text-4xl font-extrabold tracking-tight text-slate-900">
                  {loading ? "—" : recentNotes.length}
                </span>
                <span className="mb-1 text-xs text-slate-400">
                  recent notes shown
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Workspace Status */}
          <Card className="group rounded-2xl border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:col-span-2 lg:col-span-1">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-transform group-hover:scale-110">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Active
                </span>
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                Workspace Status
              </p>

              <div className="mt-1">
                <span className="text-3xl font-extrabold tracking-tight text-slate-900">
                  Ready
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Your personal space is ready.
              </p>
            </CardContent>
          </Card>

        </div>
      </section>

      {/* Recent Notes */}
      <section className="relative">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Recent Notes
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Pick up where you left off.
            </p>
          </div>

          <Button
            asChild
            variant="outline"
            className="rounded-xl border-slate-200 bg-white"
          >
            <Link to="/notes">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <Card className="overflow-hidden rounded-2xl border-slate-200/80 bg-white shadow-sm">
          <CardContent className="p-0">

            {loading ? (
              <div className="flex flex-col items-center justify-center py-16">
                <RefreshCw className="h-8 w-8 animate-spin text-blue-600" />
                <p className="mt-4 text-sm text-slate-500">
                  Loading your notes...
                </p>
              </div>
            ) : error ? (
              <div className="px-6 py-12 text-center">
                <p className="text-sm font-medium text-red-600">{error}</p>
                <Button
                  variant="outline"
                  className="mt-4 rounded-xl"
                  onClick={() => window.location.reload()}
                >
                  Try Again
                </Button>
              </div>
            ) : recentNotes.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <NotebookPen className="h-8 w-8" />
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  Your workspace is waiting!
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                  You haven't created any notes yet. Start capturing
                  your ideas and build your personal knowledge library.
                </p>

                <Button
                  asChild
                  className="mt-6 rounded-xl bg-blue-600 hover:bg-blue-700"
                >
                  <Link to="/notes">
                    <Plus className="mr-2 h-4 w-4" />
                    Create Your First Note
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {recentNotes.map((note) => (
                  <div
                    key={note.id}
                    className="group flex items-center gap-4 px-5 py-5 transition-colors hover:bg-blue-50/40 sm:px-6"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-100">
                      <FileText className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-semibold text-slate-800">
                        {note.title || "Untitled Note"}
                      </h3>

                      <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                        <Clock className="h-3.5 w-3.5" />
                        {getDate(note.createdAt)}
                      </div>
                    </div>

                    <Link
                      to="/notes"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-all hover:bg-blue-100 hover:text-blue-600"
                      aria-label={`View ${note.title || "note"}`}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                ))}
              </div>
            )}

          </CardContent>
        </Card>
      </section>

      {/* Bottom tip */}
      <section className="flex flex-col gap-4 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-white p-2.5 text-blue-600 shadow-sm">
            <Sparkles className="h-5 w-5" />
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900">
              A little productivity tip
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Write down ideas as they come. Small notes can become
              great research projects.
            </p>
          </div>
        </div>

        <Button
          asChild
          variant="outline"
          className="shrink-0 rounded-xl border-blue-200 bg-white text-blue-700 hover:bg-blue-100"
        >
          <Link to="/notes">
            Open Workspace
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </section>

    </div>
  );
}
