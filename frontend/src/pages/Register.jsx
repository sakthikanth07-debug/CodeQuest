import { useState } from "react";
import { Link } from "react-router-dom";
import {
    User,
    Mail,
    Building2,
    Calendar,
    Lock,
    Eye,
    EyeOff,
    Loader2,
    AlertCircle,
    CheckCircle2,
    Terminal,
    ArrowRight,
    ShieldCheck
} from "lucide-react";
import { registerStudent } from "../services/ProblemApi";
import { Button } from "@/components/ui/button";

function Register() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        department: "",
        age: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage("");
        setSuccessMessage("");

        const numericAge = Number(form.age);
        if (Number.isNaN(numericAge) || numericAge < 18 || numericAge > 50) {
            setErrorMessage("Age must be between 18 and 50.");
            return;
        }

        if (form.password.length < 6) {
            setErrorMessage("Password should be at least 6 characters long.");
            return;
        }

        const studentData = {
            ...form,
            age: numericAge
        };

        setLoading(true);
        try {
            const response = await registerStudent(studentData);
            setSuccessMessage(
                response.message || "Student registered successfully!"
            );

            setForm({
                name: "",
                email: "",
                department: "",
                age: "",
                password: ""
            });
        } catch (error) {
            console.error("Error in registration", error);
            setErrorMessage(error.message || "Unable to register student.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#060913] bg-grid-pattern p-4 sm:p-6 lg:p-10 text-slate-100">
            {/* Ambient gradient orbs */}
            <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-32 left-0 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" aria-hidden="true" />

            <div className="relative z-10 w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-950/80 shadow-2xl shadow-black/60 backdrop-blur-xl">
                {/* Top Header Banner */}
                <div className="border-b border-slate-800/80 bg-gradient-to-r from-slate-900/90 via-[#0d1428] to-indigo-950/60 px-6 py-6 sm:px-10">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-600 shadow-lg shadow-blue-500/25 ring-1 ring-white/15">
                                <Terminal className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                                    CodeQuest Registration
                                </h1>
                                <p className="text-xs sm:text-sm text-slate-400">
                                    Register a new student by entering the required details.
                                </p>
                            </div>
                        </div>

                        <div className="inline-flex items-center gap-1.5 self-start rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 sm:self-auto">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            <span>Student Account</span>
                        </div>
                    </div>
                </div>

                {/* Form Content */}
                <div className="p-6 sm:p-10">
                    <div className="mb-6">
                        <h2 className="text-lg font-bold text-white">
                            Create Student Account
                        </h2>
                        <p className="mt-1 text-sm text-slate-400">
                            Start practicing DSA problems, earning points, and tracking your growth.
                        </p>
                    </div>

                    {errorMessage && (
                        <div
                            role="alert"
                            className="mb-6 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
                        >
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                            <span>{errorMessage}</span>
                        </div>
                    )}

                    {successMessage && (
                        <div
                            role="status"
                            className="mb-6 flex flex-col gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300 sm:flex-row sm:items-center sm:justify-between"
                        >
                            <div className="flex items-start gap-2.5">
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                                <span>{successMessage}</span>
                            </div>
                            <Link
                                to="/login"
                                className="inline-flex items-center gap-1 font-semibold text-emerald-200 underline underline-offset-4 hover:text-white"
                            >
                                Sign in now
                                <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="reg-name"
                                    className="block text-sm font-medium text-slate-300 mb-2"
                                >
                                    Student Name
                                </label>
                                <div className="relative">
                                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                                    <input
                                        id="reg-name"
                                        onChange={handleChange}
                                        value={form.name}
                                        name="name"
                                        type="text"
                                        placeholder="Enter your name"
                                        required
                                        className="w-full rounded-xl border border-slate-800 bg-slate-900/90 py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="reg-email"
                                    className="block text-sm font-medium text-slate-300 mb-2"
                                >
                                    Email Address
                                </label>
                                <div className="relative">
                                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                                    <input
                                        id="reg-email"
                                        onChange={handleChange}
                                        value={form.email}
                                        name="email"
                                        type="email"
                                        placeholder="Enter your email"
                                        required
                                        autoComplete="email"
                                        className="w-full rounded-xl border border-slate-800 bg-slate-900/90 py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="reg-department"
                                    className="block text-sm font-medium text-slate-300 mb-2"
                                >
                                    Department
                                </label>
                                <div className="relative">
                                    <Building2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                                    <input
                                        id="reg-department"
                                        onChange={handleChange}
                                        value={form.department}
                                        name="department"
                                        type="text"
                                        placeholder="Enter your department (e.g. CSE)"
                                        required
                                        className="w-full rounded-xl border border-slate-800 bg-slate-900/90 py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="reg-age"
                                    className="block text-sm font-medium text-slate-300 mb-2"
                                >
                                    Age
                                </label>
                                <div className="relative">
                                    <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                                    <input
                                        id="reg-age"
                                        onChange={handleChange}
                                        value={form.age}
                                        name="age"
                                        type="number"
                                        placeholder="Enter your age (18 - 50)"
                                        min="18"
                                        max="50"
                                        required
                                        className="w-full rounded-xl border border-slate-800 bg-slate-900/90 py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25"
                                    />
                                </div>
                            </div>

                            <div className="md:col-span-2">
                                <label
                                    htmlFor="reg-password"
                                    className="block text-sm font-medium text-slate-300 mb-2"
                                >
                                    Password
                                </label>
                                <div className="relative">
                                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                                    <input
                                        id="reg-password"
                                        onChange={handleChange}
                                        value={form.password}
                                        name="password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Create a strong password"
                                        required
                                        autoComplete="new-password"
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
                        </div>

                        <div className="mt-8 flex flex-col gap-4 border-t border-slate-800/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
                            <Button
                                variant="default"
                                type="submit"
                                disabled={loading}
                                className="h-12 w-full sm:w-auto px-8 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:from-blue-500 hover:via-indigo-500 hover:to-violet-500 transition-all disabled:opacity-60"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Creating account...
                                    </span>
                                ) : (
                                    <span className="flex items-center justify-center gap-2">
                                        Register
                                        <ArrowRight className="h-4 w-4" />
                                    </span>
                                )}
                            </Button>

                            <p className="text-center text-sm text-slate-400 sm:text-right">
                                Already have an account?{" "}
                                <Link
                                    to="/login"
                                    className="font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                                >
                                    Sign in
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Register;
