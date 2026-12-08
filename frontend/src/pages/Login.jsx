import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    Loader2,
    AlertCircle,
    CheckCircle2,
    Terminal,
    Sparkles,
    Trophy,
    Code2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { loginStudent } from "../services/ProblemApi";
import { connectSocket } from "../services/socket";
function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        setErrorMessage("");
        setSuccessMessage("");
        setLoading(true);

        try {
            const response = await loginStudent({
                email: email,
                password: password,
            });

            setSuccessMessage(response.message || "Login successful");

            // Connect to Socket.io after successful login
            connectSocket();

            // Navigate to dashboard
            navigate("/dashboard", { replace: true });
        } catch (error) {
            console.error("Login error:", error);
            setErrorMessage(error.message || "Unable to log in.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#060913] bg-grid-pattern p-4 sm:p-6 lg:p-10 text-slate-100">
            {/* Ambient gradient orbs */}
            <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" aria-hidden="true" />

            <div className="relative z-10 grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-950/75 shadow-2xl shadow-black/60 backdrop-blur-xl lg:grid-cols-12">
                {/* Left Brand & Developer Showcase Panel */}
                <div className="hidden lg:flex lg:col-span-5 flex-col justify-between border-r border-slate-800/80 bg-gradient-to-br from-slate-900 via-[#0b1224] to-indigo-950/60 p-8">
                    <div>
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-600 shadow-lg shadow-blue-500/25 ring-1 ring-white/15">
                                <Terminal className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <span className="text-xl font-bold tracking-tight text-white">
                                    Code<span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">Quest</span>
                                </span>
                                <p className="text-[11px] text-slate-400">
                                    Smart Coding Practice &amp; Progress Tracking
                                </p>
                            </div>
                        </div>

                        <h1 className="mt-10 text-3xl font-bold leading-tight tracking-tight text-white">
                            Level up your coding skills, one problem at a time.
                        </h1>

                        <p className="mt-3 text-sm leading-relaxed text-slate-400">
                            Track your daily streaks, solve curated DSA challenges, climb the student leaderboard, and get instant explanations from CodeQuest AI.
                        </p>
                    </div>

                    {/* Decorative code snippet card */}
                    <div className="my-8 rounded-2xl border border-slate-800/90 bg-[#060913]/90 p-4 font-mono text-xs shadow-inner">
                        <div className="mb-3 flex items-center gap-1.5">
                            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                            <span className="ml-2 text-[11px] text-slate-500">solve.js</span>
                        </div>
                        <p className="text-violet-400">
                            const <span className="text-blue-300">quest</span> = <span className="text-emerald-400">&quot;consistent_practice&quot;</span>;
                        </p>
                        <p className="mt-1 text-slate-400">
                            <span className="text-blue-400">while</span> (learning) &#123;
                        </p>
                        <p className="pl-4 text-slate-300">
                            streak.<span className="text-amber-300">increment</span>();
                        </p>
                        <p className="text-slate-400">&#125;</p>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5 text-center">
                        <div className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-2.5">
                            <Code2 className="mx-auto h-4 w-4 text-blue-400" />
                            <p className="mt-1 text-xs font-semibold text-slate-200">DSA</p>
                        </div>
                        <div className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-2.5">
                            <Trophy className="mx-auto h-4 w-4 text-amber-400" />
                            <p className="mt-1 text-xs font-semibold text-slate-200">Ranks</p>
                        </div>
                        <div className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-2.5">
                            <Sparkles className="mx-auto h-4 w-4 text-violet-400" />
                            <p className="mt-1 text-xs font-semibold text-slate-200">AI Tutor</p>
                        </div>
                    </div>
                </div>

                {/* Right Login Form Panel */}
                <div className="lg:col-span-7 flex flex-col justify-center p-6 sm:p-10 md:p-12">
                    {/* Mobile Brand Header */}
                    <div className="mb-8 flex items-center justify-center gap-2.5 lg:hidden">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-md shadow-blue-500/20">
                            <Terminal className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <span className="text-xl font-bold text-white">
                                Code<span className="text-blue-400">Quest</span>
                            </span>
                            <p className="text-[11px] text-slate-400">
                                Smart Coding Practice &amp; Progress Tracking
                            </p>
                        </div>
                    </div>

                    <div className="mx-auto w-full max-w-md">
                        <div className="mb-8">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
                                Welcome back
                            </span>
                            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white">
                                Student Login
                            </h2>
                            <p className="mt-2 text-sm text-slate-400">
                                Welcome back! Sign in to continue your coding journey.
                            </p>
                        </div>

                        {errorMessage && (
                            <div
                                role="alert"
                                className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
                            >
                                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                                <span>{errorMessage}</span>
                            </div>
                        )}

                        {successMessage && (
                            <div
                                role="status"
                                className="mb-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
                            >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                                <span>{successMessage}</span>
                            </div>
                        )}

                        <form onSubmit={handleLogin} className="space-y-5">
                            <div>
                                <label
                                    htmlFor="login-email"
                                    className="block text-sm font-medium text-slate-300 mb-2"
                                >
                                    Email Address
                                </label>
                                <div className="relative">
                                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                                    <input
                                        id="login-email"
                                        type="email"
                                        placeholder="Enter Email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        autoComplete="email"
                                        className="w-full rounded-xl border border-slate-800 bg-slate-900/90 py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="login-password"
                                    className="block text-sm font-medium text-slate-300 mb-2"
                                >
                                    Password
                                </label>
                                <div className="relative">
                                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                                    <input
                                        id="login-password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        autoComplete="current-password"
                                        className="w-full rounded-xl border border-slate-800 bg-slate-900/90 py-3 pl-10 pr-11 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-4 w-4" />
                                        ) : (
                                            <Eye className="h-4 w-4" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <Button
                                type="submit"
                                disabled={loading}
                                className="h-12 w-full rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-base font-semibold text-white shadow-lg shadow-blue-600/25 hover:from-blue-500 hover:via-indigo-500 hover:to-violet-500 transition-all duration-200 disabled:opacity-60"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Signing in...
                                    </span>
                                ) : (
                                    <span className="flex items-center justify-center gap-2">
                                        Login
                                        <ArrowRight className="h-4 w-4" />
                                    </span>
                                )}
                            </Button>
                        </form>

                        <div className="mt-7 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-sm sm:flex-row">
                            <p className="text-slate-400">
                                New to CodeQuest?{" "}
                                <Link
                                    to="/register"
                                    className="font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                                >
                                    Create an account
                                </Link>
                            </p>

                            <Link
                                to="/dashboard"
                                className="text-xs font-medium text-slate-500 hover:text-slate-300 transition-colors"
                            >
                                Go to Dashboard →
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
