
import { Sparkles } from "lucide-react";

export default function PageHeading({ title, subtitle }) {
  return (
    <div className="relative mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white px-6 py-7 shadow-sm sm:px-8">
      <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-blue-100/50 blur-3xl" />

      <div className="relative">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
          <Sparkles size={14} />
          CAMPUS WORKSPACE
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            {subtitle}
          </p>
        )}

        <div className="mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-blue-600 to-violet-600" />
      </div>
    </div>
  );
}
