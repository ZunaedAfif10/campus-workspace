
import { useState } from "react";
import { NavLink, Outlet, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Button } from "./ui/button";
import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  Home,
  LogIn,
  UserPlus,
  LogOut,
  Menu,
  X,
  ShieldCheck,
} from "lucide-react";

export default function Layout() {
  const { user, isAuthorized, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
      setMobileOpen(false);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-all ${
      isActive
        ? "bg-blue-50 text-blue-700"
        : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
    }`;

  const navLinks = (
    <>
      <NavLink to="/" end className={linkClass} onClick={() => setMobileOpen(false)}>
        <Home size={17} /> Home
      </NavLink>

      {isAuthorized ? (
        <>
          <NavLink to="/dashboard" className={linkClass} onClick={() => setMobileOpen(false)}>
            <LayoutDashboard size={17} /> Dashboard
          </NavLink>
          <NavLink to="/notes" className={linkClass} onClick={() => setMobileOpen(false)}>
            <BookOpen size={17} /> My Notes
          </NavLink>
        </>
      ) : (
        <>
          <NavLink to="/login" className={linkClass} onClick={() => setMobileOpen(false)}>
            <LogIn size={17} /> Login
          </NavLink>
          <NavLink to="/register" className={linkClass} onClick={() => setMobileOpen(false)}>
            <UserPlus size={17} /> Register
          </NavLink>
        </>
      )}
    </>
  );

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-lg shadow-blue-200">
              <GraduationCap size={23} />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                Campus Workspace
              </h1>
              <p className="text-[10px] font-semibold tracking-widest text-slate-400">
                YOUR ACADEMIC SPACE
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks}
          </nav>

          {/* User Actions */}
          <div className="hidden items-center gap-3 md:flex">
            {isAuthorized ? (
              <>
                <div className="flex max-w-[180px] items-center gap-2 rounded-xl bg-slate-50 px-3 py-2">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                    {user?.email?.[0]?.toUpperCase() || "U"}
                  </div>
                  <span className="truncate text-xs font-medium text-slate-600">
                    {user?.email}
                  </span>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="rounded-xl border-slate-200 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                >
                  <LogOut size={15} className="mr-2" />
                  Sign Out
                </Button>
              </>
            ) : (
              <Button asChild className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md shadow-blue-200 hover:from-blue-700 hover:to-indigo-700">
                <Link to="/register">
                  Get Started
                </Link>
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="border-t border-slate-100 bg-white px-4 py-4 shadow-lg md:hidden">
            <nav className="flex flex-col gap-2">
              {navLinks}

              {isAuthorized && (
                <>
                  <div className="my-2 border-t border-slate-100" />
                  <p className="truncate px-3 text-xs text-slate-500">
                    {user?.email}
                  </p>
                  <Button
                    variant="outline"
                    onClick={handleLogout}
                    className="w-full justify-center rounded-xl text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={16} className="mr-2" />
                    Sign Out
                  </Button>
                </>
              )}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-center sm:flex-row sm:px-6 lg:px-8">

          <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
            <GraduationCap size={19} className="text-blue-600" />
            Campus Workspace
          </div>

          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Campus Workspace. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs font-medium text-emerald-600">
            <ShieldCheck size={15} />
            Secure Academic Workspace
          </div>
        </div>
      </footer>
    </div>
  );
}
