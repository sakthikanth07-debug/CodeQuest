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
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#090a0d] bg-grid-pattern p-4 sm:p-6 lg:p-10 text-zinc-100">
            <div className="relative z-10 w-full max-w-4xl overflow-hidden rounded-xl cq-surface">
                {/* Top Header Banner */}
                <div className="border-b border-white/[0.08] bg-[#0d0f13] px-6 py-5 sm:px-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/15 text-emerald-400">
                                <Terminal className="h-5 w-5" />
                            </div>
                            <div>
                                <h1 className="text-xl font-semibold tracking-tight text-white">
                                    CodeQuest Registration
                                </h1>
                                <p className="text-xs sm:text-sm text-zinc-400">
                                    Register a new student by entering the required details.
                                </p>
                            </div>
                        </div>

                        <div className="inline-flex items-center gap-1.5 self-start rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300 sm:self-auto">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            <span>Student Account</span>
                        </div>
                    </div>
                </div>

                {/* Form Content */}
                <div className="p-6 sm:p-8">
                    <div className="mb-6">
                        <h2 className="text-base font-semibold text-white">
                            Create Student Account
                        </h2>
                        <p className="mt-1 text-sm text-zinc-400">
                            Start practicing DSA problems, earning points, and tracking your growth.
                        </p>
                    </div>

                    {errorMessage && (
                        <div
                            role="alert"
                            className="mb-6 flex items-start gap-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-sm text-rose-300"
                        >
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                            <span>{errorMessage}</span>
                        </div>
                    )}

                    {successMessage && (
                        <div
                            role="status"
                            className="mb-6 flex flex-col gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-sm text-emerald-300 sm:flex-row sm:items-center sm:justify-between"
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
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="reg-name"
                                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                                >
                                    Student Name
                                </label>
                                <div className="relative">
                                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                                    <input
                                        id="reg-name"
                                        onChange={handleChange}
                                        value={form.name}
                                        name="name"
                                        type="text"
                                        placeholder="Enter your name"
                                        required
                                        className="w-full rounded-lg border border-zinc-800 bg-[#090a0d] py-2.5 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition-colors duration-150 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="reg-email"
                                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                                >
                                    Email Address
                                </label>
                                <div className="relative">
                                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                                    <input
                                        id="reg-email"
                                        onChange={handleChange}
                                        value={form.email}
                                        name="email"
                                        type="email"
                                        placeholder="Enter your email"
                                        required
                                        autoComplete="email"
                                        className="w-full rounded-lg border border-zinc-800 bg-[#090a0d] py-2.5 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition-colors duration-150 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="reg-department"
                                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                                >
                                    Department
                                </label>
                                <div className="relative">
                                    <Building2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                                    <input
                                        id="reg-department"
                                        onChange={handleChange}
                                        value={form.department}
                                        name="department"
                                        type="text"
                                        placeholder="Enter your department (e.g. CSE)"
                                        required
                                        className="w-full rounded-lg border border-zinc-800 bg-[#090a0d] py-2.5 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition-colors duration-150 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="reg-age"
                                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                                >
                                    Age
                                </label>
                                <div className="relative">
                                    <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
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
                                        className="w-full rounded-lg border border-zinc-800 bg-[#090a0d] py-2.5 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition-colors duration-150 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                                    />
                                </div>
                            </div>

                            <div className="md:col-span-2">
                                <label
                                    htmlFor="reg-password"
                                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                                >
                                    Password
                                </label>
                                <div className="relative">
                                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                                    <input
                                        id="reg-password"
                                        onChange={handleChange}
                                        value={form.password}
                                        name="password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Create a strong password"
                                        required
                                        autoComplete="new-password"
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
                        </div>

                        <div className="mt-7 flex flex-col gap-4 border-t border-white/[0.07] pt-5 sm:flex-row sm:items-center sm:justify-between">
                            <Button
                                variant="default"
                                type="submit"
                                disabled={loading}
                                className="h-11 w-full sm:w-auto px-7 rounded-lg bg-emerald-500 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors duration-150 disabled:opacity-60"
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

                            <p className="text-center text-xs text-zinc-400 sm:text-right">
                                Already have an account?{" "}
                                <Link
                                    to="/login"
                                    className="font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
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
