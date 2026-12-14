
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Loader2, GraduationCap } from "lucide-react";

export default function ProtectedRoute({ children }) {
  const { isAuthorized, loading } = useAuth();

  // Authentication loading screen
  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-lg shadow-blue-200">
          <GraduationCap size={32} />
        </div>

        <Loader2 className="h-6 w-6 animate-spin text-blue-600" />

        <p className="mt-4 text-sm font-medium text-slate-600">
          Verifying your access...
        </p>

        <p className="mt-1 text-xs text-slate-400">
          Campus Workspace
        </p>
      </div>
    );
  }

  if (!isAuthorized) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
