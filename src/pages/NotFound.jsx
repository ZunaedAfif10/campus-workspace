
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import {
  Home,
  ArrowLeft,
  SearchX,
  GraduationCap,
} from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[75vh] items-center justify-center overflow-hidden px-4 py-12">

      {/* Background */}
      <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-violet-200/30 blur-3xl" />

      <div className="relative w-full max-w-xl text-center">

        {/* Icon */}
        <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-xl shadow-blue-200">
          <SearchX className="h-10 w-10" />
        </div>

        {/* 404 */}
        <h1 className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-8xl font-black tracking-tighter text-transparent sm:text-9xl">
          404
        </h1>

        <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Oops! Page not found.
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-500 sm:text-base">
          Looks like this page has gone missing. The address
          may be incorrect, or the page may have been moved.
          Let's get you back to your workspace.
        </p>

        {/* Buttons */}
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            asChild
            className="h-12 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 shadow-lg shadow-blue-600/20 hover:from-blue-700 hover:to-indigo-700"
          >
            <Link to="/">
              <Home className="mr-2 h-4 w-4" />
              Return Home
            </Link>
          </Button>

          <Button
            variant="outline"
            className="h-12 rounded-xl border-slate-200 bg-white px-7"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </Button>
        </div>

        {/* Footer */}
        <div className="mt-14 flex items-center justify-center gap-2 text-xs font-medium text-slate-400">
          <GraduationCap className="h-4 w-4 text-blue-500" />
          Campus Workspace · Your Academic Space
        </div>

      </div>
    </div>
  );
}
