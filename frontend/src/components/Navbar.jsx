import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Menu,
    X,
    Sparkles,
    LogIn,
    LogOut,
    UserPlus,
    ShieldCheck,
    Loader2
} from "lucide-react";
import { getProfile, logoutStudent } from "../services/ProblemApi";
import { disconnectSocket } from "../services/socket";

function Navbar({ onMenuToggle, mobileOpen = false }) {
    const [student, setStudent] = useState(null);
    const [loggingOut, setLoggingOut] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const checkLogin = async () => {
            try {
                const response = await getProfile();
                setStudent(response.student || response.user || response);
            } catch {
                setStudent(null);
            }
        };

        checkLogin();
    }, []);

    const handleLogout = async () => {
        if (loggingOut) return;
        setLoggingOut(true);

        try {
            await logoutStudent();
        } catch (error) {
            console.error("Logout error:", error);
        } finally {
            disconnectSocket();
            setStudent(null);
            setLoggingOut(false);
            navigate("/login", { replace: true });
        }
    };

    const initial = student?.name?.charAt(0)?.toUpperCase() || "S";

    return (
        <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-[#080d1a]/85 backdrop-blur-xl">
            <div className="flex h-16 items-center justify-between px-4 sm:px-6">
                {/* Left: Mobile drawer trigger + Brand */}
                <div className="flex items-center gap-3 min-w-0">
                    <button
                        type="button"
                        onClick={onMenuToggle}
                        aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                        className="inline-flex md:hidden items-center justify-center rounded-xl border border-slate-800 bg-slate-900/90 p-2 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                    >
                        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>

                    <Link
                        to="/dashboard"
                        className="group flex items-center gap-3 min-w-0 focus:outline-none"
                    >
                        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-600 shadow-lg shadow-blue-500/25 ring-1 ring-white/15 transition-transform duration-200 group-hover:scale-105">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                className="h-5 w-5 text-white"
                                aria-hidden="true"
                            >
                                <path
                                    d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.5 5.5l-3 13"
                                    stroke="currentColor"
                                    strokeWidth="2.1"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>

                        <div className="min-w-0">
                            <div className="flex items-center gap-2">
                                <h1 className="truncate text-lg sm:text-xl font-bold tracking-tight text-white">
                                    Code<span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">Quest</span>
                                </h1>
                                <span className="hidden lg:inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-300">
                                    Pro
                                </span>
                            </div>
                            <p className="hidden sm:block truncate text-xs text-slate-400">
                                Smart Coding Practice &amp; Progress Tracking
                            </p>
                        </div>
                    </Link>
                </div>

                {/* Right: Quick AI link + Auth / Student Profile + Logout */}
                <div className="flex items-center gap-2 sm:gap-3">
                    <Link
                        to="/ai-chat"
                        className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-300 hover:bg-violet-500/20 hover:text-violet-200 transition-colors"
                    >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>AI Tutor</span>
                    </Link>

                    {student ? (
                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900/80 py-1.5 pl-1.5 pr-3 shadow-inner">
                                {student.imageurl ? (
                                    <img
                                        src={student.imageurl}
                                        alt={student.name || "Student"}
                                        className="h-8 w-8 rounded-lg object-cover ring-1 ring-blue-500/40"
                                    />
                                ) : (
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 text-sm font-bold text-white shadow-sm">
                                        {initial}
                                    </div>
                                )}

                                <div className="hidden sm:flex flex-col leading-tight">
                                    <span className="text-sm font-semibold text-slate-100 max-w-[140px] truncate">
                                        {student.name || "Student"}
                                    </span>
                                    <span className="flex items-center gap-1 text-[11px] text-slate-400">
                                        <ShieldCheck className="h-3 w-3 text-emerald-400" />
                                        {student.department || student.role || "Developer"}
                                    </span>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={handleLogout}
                                disabled={loggingOut}
                                aria-label="Logout"
                                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs sm:text-sm font-semibold text-rose-300 hover:bg-rose-500/20 hover:text-rose-200 transition-colors disabled:opacity-60"
                            >
                                {loggingOut ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                    <LogOut className="h-4 w-4" />
                                )}
                                <span className="hidden sm:inline">
                                    {loggingOut ? "Logging out..." : "Logout"}
                                </span>
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Link
                                to="/login"
                                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-slate-200 hover:border-slate-600 hover:bg-slate-800 hover:text-white transition-all"
                            >
                                <LogIn className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-400" />
                                <span>Login</span>
                            </Link>

                            <Link
                                to="/register"
                                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-md shadow-blue-600/20 hover:from-blue-500 hover:to-violet-500 transition-all"
                            >
                                <UserPlus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                                <span>Register</span>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}

export default Navbar;
