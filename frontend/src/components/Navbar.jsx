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
        <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#0d0f13]">
            <div className="flex h-15 items-center justify-between px-4 sm:px-6">
                {/* Left: Mobile drawer trigger + Brand */}
                <div className="flex items-center gap-3 min-w-0">
                    <button
                        type="button"
                        onClick={onMenuToggle}
                        aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                        className="inline-flex md:hidden items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-800 hover:text-white transition-colors duration-150"
                    >
                        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>

                    <Link
                        to="/dashboard"
                        className="group flex items-center gap-3 min-w-0 focus:outline-none"
                    >
                        <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/15 text-emerald-400 shadow-sm transition-colors duration-150 group-hover:border-emerald-400/50 group-hover:bg-emerald-500/20">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                className="h-5 w-5"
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
                                <h1 className="truncate text-lg font-semibold tracking-tight text-zinc-50">
                                    Code<span className="text-emerald-400">Quest</span>
                                </h1>
                                <span className="hidden lg:inline-flex items-center rounded-md border border-emerald-500/25 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                                    Pro
                                </span>
                            </div>
                            <p className="hidden sm:block truncate text-[11px] text-zinc-400">
                                Smart Coding Practice &amp; Progress Tracking
                            </p>
                        </div>
                    </Link>
                </div>

                {/* Right: Quick AI link + Auth / Student Profile + Logout */}
                <div className="flex items-center gap-2 sm:gap-2.5">
                    <Link
                        to="/ai-chat"
                        className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-300 hover:border-cyan-400/40 hover:bg-cyan-500/15 hover:text-cyan-200 transition-colors duration-150"
                    >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>AI Tutor</span>
                    </Link>

                    {student ? (
                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-2.5 rounded-lg border border-zinc-800 bg-[#12151b] py-1 pl-1.5 pr-3">
                                {student.imageurl ? (
                                    <img
                                        src={student.imageurl}
                                        alt={student.name || "Student"}
                                        className="h-7 w-7 rounded-md object-cover ring-1 ring-emerald-500/35"
                                    />
                                ) : (
                                    <div className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-500/15 border border-emerald-500/30 text-xs font-bold text-emerald-300">
                                        {initial}
                                    </div>
                                )}

                                <div className="hidden sm:flex flex-col leading-tight">
                                    <span className="text-xs font-semibold text-zinc-100 max-w-[140px] truncate">
                                        {student.name || "Student"}
                                    </span>
                                    <span className="flex items-center gap-1 text-[11px] text-zinc-400">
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
                                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300 transition-colors duration-150 disabled:opacity-60"
                            >
                                {loggingOut ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                ) : (
                                    <LogOut className="h-3.5 w-3.5" />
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
                                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs sm:text-sm font-medium text-zinc-200 hover:border-zinc-700 hover:bg-zinc-800 hover:text-white transition-colors duration-150"
                            >
                                <LogIn className="h-3.5 w-3.5 text-emerald-400" />
                                <span>Login</span>
                            </Link>

                            <Link
                                to="/register"
                                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs sm:text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors duration-150"
                            >
                                <UserPlus className="h-3.5 w-3.5" />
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
