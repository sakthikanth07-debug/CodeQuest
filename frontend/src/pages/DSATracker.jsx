import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    Target,
    RefreshCw,
    ExternalLink,
    CheckCircle2,
    Circle,
    Search,
    Link2,
    Unlink,
    AlertCircle,
    Loader2,
    History,
    Flame,
    ShieldCheck,
    X,
    Check
} from "lucide-react";
import {
    getDSAProblems,
    getDSAStats,
    connectLeetCode,
    disconnectLeetCode,
    syncDSAProgress,
    importHistoricalDSA,
    verifyProblemManual
} from "../services/dsaApi";

const AUTO_SYNC_INTERVAL_MS = 2 * 60 * 1000;

function DSATracker() {
    const [problems, setProblems] = useState([]);
    const [categories, setCategories] = useState([]);
    const [stats, setStats] = useState(null);
    const [authenticated, setAuthenticated] = useState(true);
    const [loading, setLoading] = useState(true);

    const [usernameInput, setUsernameInput] = useState("");
    const [showReconnectForm, setShowReconnectForm] = useState(false);
    const [connecting, setConnecting] = useState(false);
    const [syncing, setSyncing] = useState(false);
    const [disconnecting, setDisconnecting] = useState(false);
    const [verifyingId, setVerifyingId] = useState(null);

    const [showImportModal, setShowImportModal] = useState(false);
    const [historyInput, setHistoryInput] = useState("");
    const [importing, setImporting] = useState(false);

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedDifficulty, setSelectedDifficulty] = useState("All");
    const [selectedStatus, setSelectedStatus] = useState("All");

    const [syncFeedback, setSyncFeedback] = useState({ type: "", text: "" });
    const [historicalGapWarning, setHistoricalGapWarning] = useState(false);

    const applyTrackerSnapshot = useCallback(async ({ autoSyncIfDue = false } = {}) => {
        const problemsPromise = getDSAProblems();
        const statsPromise = getDSAStats().catch((err) => {
            if (err.status === 401) {
                setAuthenticated(false);
                return null;
            }
            throw err;
        });

        const [problemsRes, statsRes] = await Promise.all([
            problemsPromise,
            statsPromise
        ]);

        setProblems(problemsRes.problems || []);
        setCategories(problemsRes.categories || []);

        if (statsRes?.stats) {
            setAuthenticated(true);
            setStats(statsRes.stats);

            const acc = statsRes.stats.account;
            if (autoSyncIfDue && acc?.connected) {
                const lastSync = acc.lastSyncedAt
                    ? new Date(acc.lastSyncedAt).getTime()
                    : 0;
                const isStale = Date.now() - lastSync > AUTO_SYNC_INTERVAL_MS;

                if (isStale) {
                    setSyncing(true);
                    try {
                        const syncRes = await syncDSAProgress();
                        const refreshedProblems = await getDSAProblems();
                        setProblems(refreshedProblems.problems || []);
                        if (syncRes.stats) setStats(syncRes.stats);
                        setHistoricalGapWarning(
                            Boolean(syncRes.sync?.historicalGapDetected)
                        );
                        if (syncRes.sync?.newlySolvedCount > 0) {
                            setSyncFeedback({
                                type: "success",
                                text: syncRes.message
                            });
                        }
                    } catch (syncErr) {
                        setSyncFeedback({
                            type: "error",
                            text: syncErr.message || "Automatic LeetCode sync failed."
                        });
                    } finally {
                        setSyncing(false);
                    }
                }
            }
        }
    }, []);

    const loadTrackerData = useCallback(async ({ autoSyncIfDue = false } = {}) => {
        setLoading(true);
        try {
            await applyTrackerSnapshot({ autoSyncIfDue });
        } catch (error) {
            setSyncFeedback({
                type: "error",
                text: error.message || "Unable to load DSA Tracker data."
            });
        } finally {
            setLoading(false);
        }
    }, [applyTrackerSnapshot]);

    useEffect(() => {
        let active = true;
        const init = async () => {
            try {
                await applyTrackerSnapshot({ autoSyncIfDue: true });
            } catch (error) {
                if (active) {
                    setSyncFeedback({
                        type: "error",
                        text: error.message || "Unable to load DSA Tracker data."
                    });
                }
            } finally {
                if (active) setLoading(false);
            }
        };
        init();
        return () => {
            active = false;
        };
    }, [applyTrackerSnapshot]);

    const handleConnect = async (e) => {
        e.preventDefault();
        if (!usernameInput.trim() || connecting) return;

        setConnecting(true);
        setSyncFeedback({ type: "", text: "" });

        try {
            const res = await connectLeetCode(usernameInput.trim());
            setUsernameInput("");
            setShowReconnectForm(false);
            setHistoricalGapWarning(Boolean(res.sync?.historicalGapDetected));
            setSyncFeedback({ type: "success", text: res.message });
            await loadTrackerData({ autoSyncIfDue: false });
        } catch (error) {
            setSyncFeedback({
                type: "error",
                text: error.message || "Unable to connect LeetCode account."
            });
        } finally {
            setConnecting(false);
        }
    };

    const handleSyncNow = async () => {
        if (syncing) return;
        setSyncing(true);
        setSyncFeedback({ type: "", text: "" });

        try {
            const res = await syncDSAProgress();
            setHistoricalGapWarning(Boolean(res.sync?.historicalGapDetected));
            setSyncFeedback({ type: "success", text: res.message });
            await loadTrackerData({ autoSyncIfDue: false });
        } catch (error) {
            setSyncFeedback({
                type: "error",
                text: error.message || "Sync failed."
            });
        } finally {
            setSyncing(false);
        }
    };

    const handleDisconnect = async () => {
        if (disconnecting) return;
        setDisconnecting(true);
        setSyncFeedback({ type: "", text: "" });

        try {
            const res = await disconnectLeetCode();
            setHistoricalGapWarning(false);
            setShowReconnectForm(false);
            setSyncFeedback({ type: "success", text: res.message });
            await loadTrackerData({ autoSyncIfDue: false });
        } catch (error) {
            setSyncFeedback({
                type: "error",
                text: error.message || "Unable to disconnect account."
            });
        } finally {
            setDisconnecting(false);
        }
    };

    const handleImportHistory = async (e) => {
        e.preventDefault();
        if (!historyInput.trim() || importing) return;

        setImporting(true);
        setSyncFeedback({ type: "", text: "" });

        try {
            const res = await importHistoricalDSA(historyInput);
            setHistoryInput("");
            setShowImportModal(false);
            const unmatchedNote =
                res.unmatchedSlugs?.length > 0
                    ? ` (${res.unmatchedSlugs.length} input(s) were outside the curated 200 list.)`
                    : "";
            setSyncFeedback({
                type: "success",
                text: `${res.message}${unmatchedNote}`
            });
            await loadTrackerData({ autoSyncIfDue: false });
        } catch (error) {
            setSyncFeedback({
                type: "error",
                text: error.message || "Unable to import historical problems."
            });
        } finally {
            setImporting(false);
        }
    };

    const handleManualVerify = async (problem) => {
        if (!authenticated || verifyingId) return;
        const action = problem.status === "solved" ? "unverify" : "verify";
        setVerifyingId(problem._id);

        try {
            const res = await verifyProblemManual({
                problemId: problem._id,
                action
            });
            setSyncFeedback({ type: "success", text: res.message });
            await loadTrackerData({ autoSyncIfDue: false });
        } catch (error) {
            setSyncFeedback({
                type: "error",
                text: error.message || "Unable to update verification status."
            });
        } finally {
            setVerifyingId(null);
        }
    };

    const filteredProblems = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        return problems.filter((p) => {
            const matchCat =
                selectedCategory === "All" || p.category === selectedCategory;
            const matchDiff =
                selectedDifficulty === "All" || p.difficulty === selectedDifficulty;
            const matchStatus =
                selectedStatus === "All" || p.status === selectedStatus;
            const matchSearch =
                !query ||
                p.title.toLowerCase().includes(query) ||
                p.slug.toLowerCase().includes(query);
            return matchCat && matchDiff && matchStatus && matchSearch;
        });
    }, [problems, searchQuery, selectedCategory, selectedDifficulty, selectedStatus]);

    const totalCount = stats?.totalProblems ?? problems.length;
    const solvedCount = stats?.solvedCount ?? 0;
    const unsolvedCount = stats?.unsolvedCount ?? Math.max(0, totalCount - solvedCount);
    const completionPct = stats?.completionPercentage ?? 0;
    const easyCompleted = stats?.difficultyBreakdown?.Easy?.solved ?? 0;
    const easyTotal =
        stats?.difficultyBreakdown?.Easy?.total ??
        problems.filter((p) => p.difficulty === "Easy").length;
    const mediumCompleted = stats?.difficultyBreakdown?.Medium?.solved ?? 0;
    const mediumTotal =
        stats?.difficultyBreakdown?.Medium?.total ??
        problems.filter((p) => p.difficulty === "Medium").length;
    const hardCompleted = stats?.difficultyBreakdown?.Hard?.solved ?? 0;
    const hardTotal =
        stats?.difficultyBreakdown?.Hard?.total ??
        problems.filter((p) => p.difficulty === "Hard").length;
    const account = stats?.account;

    const categoryCards = useMemo(() => {
        if (stats?.categoryBreakdown?.length) {
            return stats.categoryBreakdown;
        }
        return categories.map((category) => {
            const total = problems.filter((p) => p.category === category).length;
            return { category, solved: 0, total, percentage: 0 };
        });
    }, [stats, categories, problems]);

    const difficultyStyle = (diff) => {
        if (diff === "Easy") {
            return "border-emerald-500/25 bg-emerald-500/10 text-emerald-300";
        }
        if (diff === "Medium") {
            return "border-amber-500/25 bg-amber-500/10 text-amber-300";
        }
        return "border-rose-500/25 bg-rose-500/10 text-rose-300";
    };

    const verificationLabel = (source) => {
        if (source === "leetcode_recent_ac") return "LeetCode Sync";
        if (source === "historical_import") return "Imported";
        if (source === "manual_verified") return "Manual";
        return null;
    };

    const formatTimestamp = (ts) => {
        if (!ts) return "Never";
        const d = new Date(ts);
        if (Number.isNaN(d.getTime())) return "Never";
        return d.toLocaleString();
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="inline-flex items-center gap-2 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                        <Target className="h-3.5 w-3.5" />
                        <span>Curated 200-Problem Roadmap</span>
                    </div>
                    <h1 className="mt-2.5 text-2xl font-semibold tracking-tight text-zinc-50">
                        LeetCode DSA Tracker
                    </h1>
                    <p className="mt-1 text-sm text-zinc-400">
                        Connect your public LeetCode profile, practice curated DSA problems, and verify accepted submissions.
                    </p>
                </div>

                {authenticated && (
                    <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                        <div className="inline-flex items-center gap-1.5 rounded-lg border border-lime-500/25 bg-lime-500/10 px-3 py-1.5 text-xs font-semibold text-lime-300">
                            <Flame className="h-3.5 w-3.5 text-lime-400" />
                            <span>{stats?.streak?.currentStreak ?? 0}-Day Verified Streak</span>
                        </div>
                        <button
                            type="button"
                            onClick={() => setShowImportModal(true)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#12151b] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-cyan-500/40 hover:text-white transition-colors"
                        >
                            <History className="h-3.5 w-3.5 text-cyan-400" />
                            Import History
                        </button>
                    </div>
                )}
            </div>

            {!authenticated && (
                <div className="flex flex-col gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
                        <span>
                            Sign in to connect your LeetCode account, sync accepted submissions, and save your personal progress.
                        </span>
                    </div>
                    <Link
                        to="/login"
                        className="font-semibold text-amber-300 underline underline-offset-4 hover:text-white shrink-0"
                    >
                        Sign in →
                    </Link>
                </div>
            )}

            {/* Synchronization Feedback */}
            {syncFeedback.text && (
                <div
                    role={syncFeedback.type === "error" ? "alert" : "status"}
                    className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-sm ${
                        syncFeedback.type === "error"
                            ? "border-rose-500/30 bg-rose-500/10 text-rose-300"
                            : "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                    }`}
                >
                    <div className="flex items-center gap-2.5">
                        {syncFeedback.type === "error" ? (
                            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                        ) : (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                        )}
                        <span>{syncFeedback.text}</span>
                    </div>
                    <button
                        type="button"
                        onClick={() => setSyncFeedback({ type: "", text: "" })}
                        aria-label="Dismiss message"
                        className="text-zinc-400 hover:text-white"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>
            )}

            {historicalGapWarning && (
                <div className="flex flex-col gap-2 rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-4 py-3 text-xs sm:text-sm text-cyan-200 sm:flex-row sm:items-center sm:justify-between">
                    <span>
                        LeetCode&apos;s public API only exposes your latest ~20 accepted submissions. Use <strong>Import History</strong> to bring in older solved problems from your LeetCode account.
                    </span>
                    <button
                        type="button"
                        onClick={() => setShowImportModal(true)}
                        className="shrink-0 rounded-md border border-cyan-400/30 bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 transition-colors"
                    >
                        Import Older Solves
                    </button>
                </div>
            )}

            {/* A. Overview Section */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl cq-surface p-5">
                    <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                        Total Progress
                    </p>
                    <div className="mt-2.5 flex items-baseline justify-between">
                        <span className="text-2xl font-semibold text-emerald-400 tabular-nums">
                            {solvedCount} <span className="text-sm font-normal text-zinc-500">/ {totalCount}</span>
                        </span>
                        <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-300 tabular-nums">
                            {completionPct}%
                        </span>
                    </div>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                        <div
                            style={{ width: `${completionPct}%` }}
                            className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                        />
                    </div>
                    <p className="mt-2 text-xs text-zinc-400 tabular-nums">
                        {unsolvedCount} unsolved remaining
                    </p>
                </div>

                <div className="rounded-xl cq-surface p-5">
                    <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                        Easy Completed
                    </p>
                    <p className="mt-2.5 text-2xl font-semibold text-emerald-400 tabular-nums">
                        {easyCompleted} <span className="text-sm font-normal text-zinc-500">/ {easyTotal}</span>
                    </p>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                        <div
                            style={{
                                width: `${easyTotal ? Math.round((easyCompleted / easyTotal) * 100) : 0}%`
                            }}
                            className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                        />
                    </div>
                    <p className="mt-2 text-xs text-zinc-400">Foundational patterns</p>
                </div>

                <div className="rounded-xl cq-surface p-5">
                    <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                        Medium Completed
                    </p>
                    <p className="mt-2.5 text-2xl font-semibold text-amber-400 tabular-nums">
                        {mediumCompleted} <span className="text-sm font-normal text-zinc-500">/ {mediumTotal}</span>
                    </p>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                        <div
                            style={{
                                width: `${mediumTotal ? Math.round((mediumCompleted / mediumTotal) * 100) : 0}%`
                            }}
                            className="h-full rounded-full bg-amber-400 transition-all duration-300"
                        />
                    </div>
                    <p className="mt-2 text-xs text-zinc-400">Interview progression</p>
                </div>

                <div className="rounded-xl cq-surface p-5">
                    <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                        Hard Completed
                    </p>
                    <p className="mt-2.5 text-2xl font-semibold text-rose-400 tabular-nums">
                        {hardCompleted} <span className="text-sm font-normal text-zinc-500">/ {hardTotal}</span>
                    </p>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                        <div
                            style={{
                                width: `${hardTotal ? Math.round((hardCompleted / hardTotal) * 100) : 0}%`
                            }}
                            className="h-full rounded-full bg-rose-400 transition-all duration-300"
                        />
                    </div>
                    <p className="mt-2 text-xs text-zinc-400">
                        {hardTotal > 0 ? "Advanced mastery" : "Beginner-focused set (Easy + Medium)"}
                    </p>
                </div>
            </section>

            {/* B. LeetCode Connection Section */}
            <section className="rounded-xl cq-surface p-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <div className="flex items-center gap-2.5">
                            <h2 className="text-base font-semibold text-zinc-50 flex items-center gap-2">
                                <Link2 className="h-4 w-4 text-emerald-400" />
                                LeetCode Account Connection
                            </h2>
                            <span
                                className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${
                                    account?.connected
                                        ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                                        : "border-zinc-700 bg-zinc-900 text-zinc-400"
                                }`}
                            >
                                {account?.connected ? "Connected" : "Not Connected"}
                            </span>
                        </div>

                        {account?.connected ? (
                            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-zinc-400">
                                <span>
                                    Username:{" "}
                                    <a
                                        href={account.profileUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 font-semibold text-cyan-300 hover:text-cyan-200"
                                    >
                                        @{account.leetcodeUsername}
                                        <ExternalLink className="h-3 w-3" />
                                    </a>
                                </span>
                                <span>
                                    Last Sync:{" "}
                                    <strong className="text-zinc-200">
                                        {formatTimestamp(account.lastSyncedAt)}
                                    </strong>
                                </span>
                                {account.publicStats && (
                                    <span>
                                        Public LeetCode Total:{" "}
                                        <strong className="text-zinc-200 tabular-nums">
                                            {account.publicStats.totalSolved}
                                        </strong>
                                    </span>
                                )}
                                {account.syncStatus === "error" && account.lastSyncError && (
                                    <span className="text-rose-400">
                                        Last error: {account.lastSyncError}
                                    </span>
                                )}
                            </div>
                        ) : (
                            <p className="mt-1.5 text-xs text-zinc-400">
                                Connect your public LeetCode username (no password or cookies required) to automatically verify recent accepted submissions.
                            </p>
                        )}
                    </div>

                    {authenticated && account?.connected && !showReconnectForm && (
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={handleSyncNow}
                                disabled={syncing}
                                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors disabled:opacity-60"
                            >
                                <RefreshCw
                                    className={`h-3.5 w-3.5 ${syncing ? "animate-spin" : ""}`}
                                />
                                {syncing ? "Syncing..." : "Sync Now"}
                            </button>

                            <button
                                type="button"
                                onClick={() => setShowReconnectForm(true)}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#0d0f13] px-3 py-2 text-xs font-medium text-zinc-300 hover:border-zinc-700 hover:text-white transition-colors"
                            >
                                Switch Account
                            </button>

                            <button
                                type="button"
                                onClick={handleDisconnect}
                                disabled={disconnecting}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/20 transition-colors disabled:opacity-60"
                            >
                                <Unlink className="h-3.5 w-3.5" />
                                {disconnecting ? "Disconnecting..." : "Disconnect"}
                            </button>
                        </div>
                    )}
                </div>

                {authenticated && (!account?.connected || showReconnectForm) && (
                    <form
                        onSubmit={handleConnect}
                        className="mt-4 flex flex-col gap-2.5 border-t border-white/[0.06] pt-4 sm:flex-row sm:items-center"
                    >
                        <input
                            type="text"
                            value={usernameInput}
                            onChange={(e) => setUsernameInput(e.target.value)}
                            placeholder="Enter your LeetCode username or profile URL (e.g. tourist)"
                            aria-label="LeetCode username"
                            required
                            className="flex-1 rounded-lg border border-zinc-800 bg-[#090a0d] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        />

                        <div className="flex items-center gap-2">
                            <button
                                type="submit"
                                disabled={connecting || !usernameInput.trim()}
                                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors disabled:opacity-60"
                            >
                                {connecting ? (
                                    <>
                                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                        Verifying...
                                    </>
                                ) : (
                                    <>
                                        <ShieldCheck className="h-3.5 w-3.5" />
                                        {account?.connected ? "Reconnect Account" : "Connect LeetCode"}
                                    </>
                                )}
                            </button>

                            {showReconnectForm && (
                                <button
                                    type="button"
                                    onClick={() => setShowReconnectForm(false)}
                                    className="rounded-lg border border-zinc-800 bg-[#0d0f13] px-3 py-2.5 text-xs font-medium text-zinc-300 hover:text-white"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                )}
            </section>

            {/* C. Category Progress */}
            <section className="rounded-xl cq-surface p-6">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-base font-semibold text-zinc-50">
                            Category Progress
                        </h2>
                        <p className="text-xs text-zinc-400 mt-0.5">
                            Click any category to filter the problem list below
                        </p>
                    </div>
                    {selectedCategory !== "All" && (
                        <button
                            type="button"
                            onClick={() => setSelectedCategory("All")}
                            className="text-xs font-medium text-cyan-400 hover:text-cyan-300"
                        >
                            Show All Categories
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {categoryCards.map((cat) => {
                        const isActive = selectedCategory === cat.category;
                        return (
                            <button
                                key={cat.category}
                                type="button"
                                onClick={() =>
                                    setSelectedCategory(isActive ? "All" : cat.category)
                                }
                                className={`text-left rounded-lg border p-3.5 transition-colors ${
                                    isActive
                                        ? "border-emerald-500/45 bg-emerald-500/10"
                                        : "border-white/[0.06] bg-[#0d0f13] hover:border-zinc-700"
                                }`}
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <span className="truncate text-xs font-semibold text-zinc-100">
                                        {cat.category}
                                    </span>
                                    <span className="shrink-0 text-xs font-medium text-emerald-400 tabular-nums">
                                        {cat.solved}/{cat.total}
                                    </span>
                                </div>
                                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                                    <div
                                        style={{ width: `${cat.percentage}%` }}
                                        className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                                    />
                                </div>
                            </button>
                        );
                    })}
                </div>
            </section>

            {/* D & E. Filters + Problem List */}
            <section className="rounded-xl cq-surface overflow-hidden">
                <div className="border-b border-white/[0.07] p-5 space-y-4">
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                        <div className="relative flex-1 max-w-md">
                            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search problems by title or slug..."
                                aria-label="Search curated DSA problems"
                                className="w-full rounded-lg border border-zinc-800 bg-[#090a0d] py-2 pl-10 pr-8 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-emerald-500"
                            />
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery("")}
                                    aria-label="Clear search"
                                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                aria-label="Filter by topic"
                                className="rounded-lg border border-zinc-800 bg-[#090a0d] px-3 py-2 text-xs text-zinc-200 outline-none focus:border-emerald-500"
                            >
                                <option value="All">All Topics</option>
                                {categories.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </select>

                            <div className="flex items-center gap-1 rounded-lg border border-zinc-800 bg-[#090a0d] p-1">
                                {["All", "Easy", "Medium"].map((diff) => (
                                    <button
                                        key={diff}
                                        type="button"
                                        onClick={() => setSelectedDifficulty(diff)}
                                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                                            selectedDifficulty === diff
                                                ? "bg-emerald-500 text-zinc-950 font-semibold"
                                                : "text-zinc-400 hover:text-zinc-100"
                                        }`}
                                    >
                                        {diff}
                                    </button>
                                ))}
                            </div>

                            <div className="flex items-center gap-1 rounded-lg border border-zinc-800 bg-[#090a0d] p-1">
                                {[
                                    { key: "All", label: "All" },
                                    { key: "solved", label: "Solved" },
                                    { key: "unsolved", label: "Unsolved" }
                                ].map((item) => (
                                    <button
                                        key={item.key}
                                        type="button"
                                        onClick={() => setSelectedStatus(item.key)}
                                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                                            selectedStatus === item.key
                                                ? "bg-cyan-500/20 text-cyan-200 border border-cyan-500/30"
                                                : "text-zinc-400 hover:text-zinc-100"
                                        }`}
                                    >
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-zinc-400">
                        <span>
                            Showing <strong className="text-zinc-200 tabular-nums">{filteredProblems.length}</strong> of {problems.length} problems
                        </span>
                        <span>
                            Opening a problem on LeetCode does not mark it solved until verified.
                        </span>
                    </div>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center gap-2 py-12 text-sm text-zinc-400">
                        <Loader2 className="h-5 w-5 animate-spin text-emerald-400" />
                        Loading curated DSA problems...
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-white/[0.07] bg-[#0d0f13] text-xs uppercase tracking-wider text-zinc-400">
                                <tr>
                                    <th className="p-4 font-semibold">#</th>
                                    <th className="p-4 font-semibold">Problem</th>
                                    <th className="p-4 font-semibold">Topic</th>
                                    <th className="p-4 font-semibold">Difficulty</th>
                                    <th className="p-4 font-semibold">Status</th>
                                    <th className="p-4 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/[0.06]">
                                {filteredProblems.map((problem) => {
                                    const isSolved = problem.status === "solved";
                                    const sourceBadge = verificationLabel(problem.verificationSource);

                                    return (
                                        <tr
                                            key={problem._id || problem.slug}
                                            className="hover:bg-white/[0.02] transition-colors"
                                        >
                                            <td className="p-4 text-xs font-medium text-zinc-500 tabular-nums whitespace-nowrap">
                                                {problem.order}
                                            </td>

                                            <td className="p-4 min-w-[240px]">
                                                <p className="font-semibold text-zinc-100">
                                                    {problem.title}
                                                </p>
                                                <p className="mt-0.5 text-xs text-zinc-400 line-clamp-1">
                                                    {problem.description}
                                                </p>
                                            </td>

                                            <td className="p-4 whitespace-nowrap">
                                                <span className="rounded-md border border-zinc-800 bg-[#0d0f13] px-2.5 py-1 text-xs text-zinc-300">
                                                    {problem.category}
                                                </span>
                                            </td>

                                            <td className="p-4 whitespace-nowrap">
                                                <span
                                                    className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-medium ${difficultyStyle(
                                                        problem.difficulty
                                                    )}`}
                                                >
                                                    {problem.difficulty}
                                                </span>
                                            </td>

                                            <td className="p-4 whitespace-nowrap">
                                                <div className="flex items-center gap-2">
                                                    {isSolved ? (
                                                        <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                                                            <CheckCircle2 className="h-3.5 w-3.5" />
                                                            Solved
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-[#0d0f13] px-2.5 py-0.5 text-xs text-zinc-400">
                                                            <Circle className="h-3.5 w-3.5" />
                                                            Unsolved
                                                        </span>
                                                    )}
                                                    {sourceBadge && (
                                                        <span className="rounded border border-cyan-500/25 bg-cyan-500/10 px-1.5 py-0.5 text-[10px] font-medium text-cyan-300">
                                                            {sourceBadge}
                                                        </span>
                                                    )}
                                                </div>
                                            </td>

                                            <td className="p-4 whitespace-nowrap text-right">
                                                <div className="inline-flex items-center gap-2">
                                                    <a
                                                        href={problem.leetcodeUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 hover:bg-emerald-500/20 transition-colors"
                                                    >
                                                        Open on LeetCode
                                                        <ExternalLink className="h-3 w-3" />
                                                    </a>

                                                    {authenticated && (
                                                        <button
                                                            type="button"
                                                            onClick={() => handleManualVerify(problem)}
                                                            disabled={verifyingId === problem._id}
                                                            title={
                                                                isSolved
                                                                    ? "Unmark problem"
                                                                    : "Manual verification fallback for older solves"
                                                            }
                                                            className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-[#0d0f13] px-2.5 py-1.5 text-xs text-zinc-300 hover:border-zinc-700 hover:text-white transition-colors disabled:opacity-50"
                                                        >
                                                            {verifyingId === problem._id ? (
                                                                <Loader2 className="h-3 w-3 animate-spin" />
                                                            ) : (
                                                                <Check className="h-3 w-3 text-cyan-400" />
                                                            )}
                                                            <span>{isSolved ? "Unmark" : "Verify"}</span>
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}

                                {filteredProblems.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="p-10 text-center text-zinc-400">
                                            No matching problems found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

            {/* Historical Import Modal */}
            {showImportModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="import-history-title"
                >
                    <div className="w-full max-w-lg rounded-xl cq-surface p-6">
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <h3 id="import-history-title" className="text-base font-semibold text-white">
                                    Import Historical LeetCode Solves
                                </h3>
                                <p className="mt-1 text-xs text-zinc-400">
                                    Paste LeetCode problem URLs or slugs (one per line or comma-separated) for problems you solved previously outside the latest 20 accepted submissions.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowImportModal(false)}
                                aria-label="Close modal"
                                className="text-zinc-400 hover:text-white"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        <form onSubmit={handleImportHistory} className="mt-4 space-y-4">
                            <textarea
                                value={historyInput}
                                onChange={(e) => setHistoryInput(e.target.value)}
                                rows={6}
                                required
                                placeholder={`https://leetcode.com/problems/two-sum/\nvalid-parentheses\nclimbing-stairs`}
                                className="w-full rounded-lg border border-zinc-800 bg-[#090a0d] p-3 font-mono text-xs text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-emerald-500"
                            />

                            <div className="flex justify-end gap-2.5">
                                <button
                                    type="button"
                                    onClick={() => setShowImportModal(false)}
                                    className="rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-300 hover:text-white"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={importing || !historyInput.trim()}
                                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-emerald-400 disabled:opacity-60"
                                >
                                    {importing ? (
                                        <>
                                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                            Importing...
                                        </>
                                    ) : (
                                        <>
                                            <History className="h-3.5 w-3.5" />
                                            Import Progress
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default DSATracker;
