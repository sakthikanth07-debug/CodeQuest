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
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#090a0d] bg-grid-pattern p-4 sm:p-6 lg:p-10 text-zinc-100">
            <div className="relative z-10 grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-xl cq-surface lg:grid-cols-12">
                {/* Left Brand & Developer Showcase Panel */}
                <div className="hidden lg:flex lg:col-span-5 flex-col justify-between border-r border-white/[0.08] bg-[#0d0f13] p-8">
                    <div>
                        <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/15 text-emerald-400">
                                <Terminal className="h-5 w-5" />
                            </div>
                            <div>
                                <span className="text-lg font-semibold tracking-tight text-zinc-50">
                                    Code<span className="text-emerald-400">Quest</span>
                                </span>
                                <p className="text-[11px] text-zinc-400">
                                    Smart Coding Practice &amp; Progress Tracking
                                </p>
                            </div>
                        </div>

                        <h1 className="mt-10 text-2xl font-semibold leading-snug tracking-tight text-zinc-50">
                            Level up your coding skills, one problem at a time.
                        </h1>

                        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                            Track your daily streaks, solve curated DSA challenges, climb the student leaderboard, and get instant explanations from CodeQuest AI.
                        </p>
                    </div>

                    {/* Decorative code snippet card */}
                    <div className="my-8 rounded-lg border border-white/[0.07] bg-[#090a0d] p-4 font-mono text-xs">
                        <div className="mb-3 flex items-center gap-1.5">
                            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                            <span className="ml-2 text-[11px] text-zinc-500">solve.js</span>
                        </div>
                        <p className="text-cyan-400">
                            const <span className="text-zinc-200">quest</span> = <span className="text-emerald-400">&quot;consistent_practice&quot;</span>;
                        </p>
                        <p className="mt-1 text-zinc-400">
                            <span className="text-emerald-400">while</span> (learning) &#123;
                        </p>
                        <p className="pl-4 text-zinc-300">
                            streak.<span className="text-lime-400">increment</span>();
                        </p>
                        <p className="text-zinc-400">&#125;</p>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5 text-center">
                        <div className="rounded-lg border border-white/[0.06] bg-[#12151b] p-2.5">
                            <Code2 className="mx-auto h-4 w-4 text-emerald-400" />
                            <p className="mt-1 text-xs font-medium text-zinc-300">DSA</p>
                        </div>
                        <div className="rounded-lg border border-white/[0.06] bg-[#12151b] p-2.5">
                            <Trophy className="mx-auto h-4 w-4 text-lime-400" />
                            <p className="mt-1 text-xs font-medium text-zinc-300">Ranks</p>
                        </div>
                        <div className="rounded-lg border border-white/[0.06] bg-[#12151b] p-2.5">
                            <Sparkles className="mx-auto h-4 w-4 text-cyan-400" />
                            <p className="mt-1 text-xs font-medium text-zinc-300">AI Tutor</p>
                        </div>
                    </div>
                </div>

                {/* Right Login Form Panel */}
                <div className="lg:col-span-7 flex flex-col justify-center bg-[#12151b] p-6 sm:p-10 md:p-12">
                    {/* Mobile Brand Header */}
                    <div className="mb-8 flex items-center justify-center gap-2.5 lg:hidden">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/15 text-emerald-400">
                            <Terminal className="h-5 w-5" />
                        </div>
                        <div>
                            <span className="text-lg font-semibold text-zinc-50">
                                Code<span className="text-emerald-400">Quest</span>
                            </span>
                            <p className="text-[11px] text-zinc-400">
                                Smart Coding Practice &amp; Progress Tracking
                            </p>
                        </div>
                    </div>

                    <div className="mx-auto w-full max-w-md">
                        <div className="mb-7">
                            <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                                Welcome back
                            </span>
                            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white">
                                Student Login
                            </h2>
                            <p className="mt-1.5 text-sm text-zinc-400">
                                Welcome back! Sign in to continue your coding journey.
                            </p>
                        </div>

                        {errorMessage && (
                            <div
                                role="alert"
                                className="mb-5 flex items-start gap-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-sm text-rose-300"
                            >
                                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                                <span>{errorMessage}</span>
                            </div>
                        )}

                        {successMessage && (
                            <div
                                role="status"
                                className="mb-5 flex items-start gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-sm text-emerald-300"
                            >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                                <span>{successMessage}</span>
                            </div>
                        )}

                        <form onSubmit={handleLogin} className="space-y-4">
                            <div>
                                <label
                                    htmlFor="login-email"
                                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                                >
                                    Email Address
                                </label>
                                <div className="relative">
                                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                                    <input
                                        id="login-email"
                                        type="email"
                                        placeholder="Enter Email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        autoComplete="email"
                                        className="w-full rounded-lg border border-zinc-800 bg-[#090a0d] py-2.5 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition-colors duration-150 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="login-password"
                                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                                >
                                    Password
                                </label>
                                <div className="relative">
                                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                                    <input
                                        id="login-password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        autoComplete="current-password"
                                        className="w-full rounded-lg border border-zinc-800 bg-[#090a0d] py-2.5 pl-10 pr-11 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition-colors duration-150 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 transition-colors"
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
                                className="h-11 w-full rounded-lg bg-emerald-500 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors duration-150 disabled:opacity-60"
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

                        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-5 text-xs sm:flex-row">
                            <p className="text-zinc-400">
                                New to CodeQuest?{" "}
                                <Link
                                    to="/register"
                                    className="font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                                >
                                    Create an account
                                </Link>
                            </p>

                            <Link
                                to="/dashboard"
                                className="font-medium text-zinc-500 hover:text-zinc-300 transition-colors"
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
