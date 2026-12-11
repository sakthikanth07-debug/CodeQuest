import mongoose from "mongoose";
import DSAProblem from "../model/DSAProblem.js";
import LeetCodeAccount from "../model/LeetCodeAccount.js";
import DSAProgress from "../model/DSAProgress.js";
import { DSA_CATEGORIES } from "../data/dsaProblems.js";
import defaultLeetCodeProvider, {
    LeetCodeProviderError,
    parseHistoricalSlugEntries
} from "../services/leetcodeProvider.js";
import logger from "../utils/logger.js";

let activeProvider = defaultLeetCodeProvider;

export const setLeetCodeProvider = (provider) => {
    activeProvider = provider || defaultLeetCodeProvider;
};

const DAILY_GOAL_TARGET = 5;
const DIFFICULTY_POINTS = {
    Easy: 10,
    Medium: 20,
    Hard: 30
};

const toUtcDateKey = (dateInput) => {
    const date = new Date(dateInput);
    if (Number.isNaN(date.getTime())) return null;
    return date.toISOString().slice(0, 10);
};

const shiftUtcDateKey = (dateKey, deltaDays) => {
    const baseMs = Date.parse(`${dateKey}T00:00:00Z`);
    const shifted = new Date(baseMs + deltaDays * 86400000);
    return shifted.toISOString().slice(0, 10);
};

const formatPercentage = (solved, total) => {
    if (!total || total <= 0) return 0;
    return Number(((solved / total) * 100).toFixed(1));
};

const buildActivitySeries = (validProgressRows, todayKey) => {
    const countsByDate = new Map();
    const pointsByDate = new Map();

    for (const row of validProgressRows) {
        const key = toUtcDateKey(row.solvedAt);
        if (!key) continue;
        countsByDate.set(key, (countsByDate.get(key) || 0) + 1);
        const pts = DIFFICULTY_POINTS[row.problemId?.difficulty] || 10;
        pointsByDate.set(key, (pointsByDate.get(key) || 0) + pts);
    }

    const weeklyActivity = [];
    let weeklyPoints = 0;
    for (let offset = -6; offset <= 0; offset++) {
        const dateKey = shiftUtcDateKey(todayKey, offset);
        const day = new Date(Date.parse(`${dateKey}T00:00:00Z`)).toLocaleDateString("en-US", {
            weekday: "short",
            timeZone: "UTC"
        });
        const solved = countsByDate.get(dateKey) || 0;
        weeklyPoints += pointsByDate.get(dateKey) || 0;
        weeklyActivity.push({ date: dateKey, day, solved });
    }

    const streakHeatmap = [];
    for (let offset = -20; offset <= 0; offset++) {
        const dateKey = shiftUtcDateKey(todayKey, offset);
        streakHeatmap.push({
            date: dateKey,
            solved: countsByDate.get(dateKey) || 0
        });
    }

    const todaySolved = countsByDate.get(todayKey) || 0;

    return {
        todaySolved,
        weeklyPoints,
        weeklyActivity,
        streakHeatmap
    };
};

const computeVerifiedStreak = (progressList) => {
    const dateKeys = [
        ...new Set(
            progressList
                .map((item) => toUtcDateKey(item.solvedAt))
                .filter(Boolean)
        )
    ].sort();

    if (dateKeys.length === 0) {
        return {
            currentStreak: 0,
            longestStreak: 0,
            activeDays: 0
        };
    }

    const toEpochDay = (key) => Math.floor(Date.parse(`${key}T00:00:00Z`) / 86400000);
    const epochDays = dateKeys.map(toEpochDay);

    let longestStreak = 1;
    let running = 1;
    for (let i = 1; i < epochDays.length; i++) {
        if (epochDays[i] === epochDays[i - 1] + 1) {
            running += 1;
            if (running > longestStreak) longestStreak = running;
        } else {
            running = 1;
        }
    }

    const todayDay = toEpochDay(new Date().toISOString().slice(0, 10));
    const latestDay = epochDays[epochDays.length - 1];

    let currentStreak = 0;
    if (latestDay >= todayDay - 1) {
        currentStreak = 1;
        for (let i = epochDays.length - 2; i >= 0; i--) {
            if (epochDays[i + 1] - epochDays[i] === 1) {
                currentStreak += 1;
            } else {
                break;
            }
        }
    }

    return {
        currentStreak,
        longestStreak,
        activeDays: dateKeys.length
    };
};

const buildUserStats = async (userId) => {
    const [allProblems, progressRows, account] = await Promise.all([
        DSAProblem.find().sort({ order: 1 }).lean(),
        DSAProgress.find({ userId, status: "solved" })
            .populate("problemId", "title slug leetcodeUrl category difficulty order")
            .sort({ solvedAt: -1 })
            .lean(),
        LeetCodeAccount.findOne({ userId }).lean()
    ]);

    const solvedMap = new Map();
    const validProgressRows = [];
    for (const row of progressRows) {
        if (row.problemId?._id) {
            solvedMap.set(String(row.problemId._id), row);
            validProgressRows.push(row);
        }
    }

    const difficultyBreakdown = {
        Easy: { solved: 0, total: 0, percentage: 0 },
        Medium: { solved: 0, total: 0, percentage: 0 },
        Hard: { solved: 0, total: 0, percentage: 0 }
    };

    const categoryMap = new Map(
        DSA_CATEGORIES.map((category) => [
            category,
            { category, solved: 0, total: 0, percentage: 0 }
        ])
    );

    const recommendedProblems = [];

    for (const problem of allProblems) {
        const isSolved = solvedMap.has(String(problem._id));

        if (difficultyBreakdown[problem.difficulty]) {
            difficultyBreakdown[problem.difficulty].total += 1;
            if (isSolved) {
                difficultyBreakdown[problem.difficulty].solved += 1;
            }
        }

        const catEntry = categoryMap.get(problem.category);
        if (catEntry) {
            catEntry.total += 1;
            if (isSolved) {
                catEntry.solved += 1;
            }
        }

        if (!isSolved && recommendedProblems.length < 3) {
            recommendedProblems.push({
                _id: problem._id,
                title: problem.title,
                slug: problem.slug,
                leetcodeUrl: problem.leetcodeUrl,
                category: problem.category,
                difficulty: problem.difficulty,
                order: problem.order,
                description: problem.description,
                points: DIFFICULTY_POINTS[problem.difficulty] || 10
            });
        }
    }

    for (const diff of Object.keys(difficultyBreakdown)) {
        const entry = difficultyBreakdown[diff];
        entry.percentage = formatPercentage(entry.solved, entry.total);
    }

    const categoryBreakdown = Array.from(categoryMap.values()).map((entry) => ({
        ...entry,
        percentage: formatPercentage(entry.solved, entry.total)
    }));

    const totalProblems = allProblems.length;
    const solvedCount = solvedMap.size;
    const unsolvedCount = Math.max(0, totalProblems - solvedCount);
    const completionPercentage = formatPercentage(solvedCount, totalProblems);

    let totalPoints = 0;
    for (const row of validProgressRows) {
        totalPoints += DIFFICULTY_POINTS[row.problemId?.difficulty] || 10;
    }

    const todayKey = toUtcDateKey(new Date());
    const { todaySolved, weeklyPoints, weeklyActivity, streakHeatmap } = buildActivitySeries(
        validProgressRows,
        todayKey
    );

    const dailyGoal = {
        solvedToday: todaySolved,
        target: DAILY_GOAL_TARGET,
        remaining: Math.max(0, DAILY_GOAL_TARGET - todaySolved),
        percentage: Math.min(100, Math.round((todaySolved / DAILY_GOAL_TARGET) * 100))
    };

    const recentCompletions = validProgressRows
        .slice(0, 6)
        .map((row) => ({
            problemId: row.problemId._id,
            title: row.problemId.title,
            slug: row.problemId.slug,
            leetcodeUrl: row.problemId.leetcodeUrl,
            category: row.problemId.category,
            difficulty: row.problemId.difficulty,
            order: row.problemId.order,
            solvedAt: row.solvedAt,
            verificationSource: row.verificationSource
        }));

    const streak = computeVerifiedStreak(validProgressRows);

    return {
        totalProblems,
        solvedCount,
        unsolvedCount,
        completionPercentage,
        totalPoints,
        weeklyPoints,
        dailyGoal,
        weeklyActivity,
        streakHeatmap,
        difficultyBreakdown,
        categoryBreakdown,
        recommendedProblems,
        recentCompletions,
        streak,
        account: account
            ? {
                  connected: true,
                  leetcodeUsername: account.leetcodeUsername,
                  profileUrl: account.profileUrl,
                  connectedAt: account.connectedAt,
                  lastSyncedAt: account.lastSyncedAt,
                  syncStatus: account.syncStatus,
                  lastSyncError: account.lastSyncError,
                  lastSyncNewCount: account.lastSyncNewCount,
                  publicStats: account.publicStats
              }
            : {
                  connected: false
              }
    };
};

const runSyncForAccount = async (userId, account) => {
    account.syncStatus = "syncing";
    account.lastSyncError = null;
    await account.save();

    try {
        const profileData = await activeProvider.fetchLeetCodeProfileAndRecentAC(
            account.leetcodeUsername,
            20
        );

        const recentSubmissions = profileData.recentAcceptedSubmissions || [];
        const uniqueSubmissionBySlug = new Map();
        for (const sub of recentSubmissions) {
            if (!uniqueSubmissionBySlug.has(sub.titleSlug)) {
                uniqueSubmissionBySlug.set(sub.titleSlug, sub);
            }
        }

        const recentSlugs = Array.from(uniqueSubmissionBySlug.keys());
        const matchedProblems = recentSlugs.length
            ? await DSAProblem.find({ slug: { $in: recentSlugs } }).lean()
            : [];

        const matchedIds = matchedProblems.map((p) => p._id);
        const existingProgress = matchedIds.length
            ? await DSAProgress.find({
                  userId,
                  problemId: { $in: matchedIds }
              }).lean()
            : [];

        const existingProblemIdSet = new Set(
            existingProgress.map((p) => String(p.problemId))
        );

        const now = new Date();
        const newProblems = [];
        const bulkOps = [];

        for (const problem of matchedProblems) {
            const submission = uniqueSubmissionBySlug.get(problem.slug);
            const isAlreadySolved = existingProblemIdSet.has(String(problem._id));

            if (!isAlreadySolved) {
                newProblems.push({
                    problemId: problem._id,
                    title: problem.title,
                    slug: problem.slug,
                    category: problem.category,
                    difficulty: problem.difficulty,
                    solvedAt: submission?.solvedAt || now
                });

                bulkOps.push({
                    updateOne: {
                        filter: { userId, problemId: problem._id },
                        update: {
                            $setOnInsert: {
                                userId,
                                problemId: problem._id,
                                status: "solved",
                                solvedAt: submission?.solvedAt || now,
                                verificationSource: "leetcode_recent_ac",
                                lastVerifiedAt: now
                            }
                        },
                        upsert: true
                    }
                });
            } else {
                // Preserve original solvedAt and historical verificationSource if already solved,
                // only refreshing lastVerifiedAt when verified via live LeetCode AC
                bulkOps.push({
                    updateOne: {
                        filter: { userId, problemId: problem._id },
                        update: {
                            $set: {
                                lastVerifiedAt: now
                            }
                        }
                    }
                });
            }
        }

        if (bulkOps.length > 0) {
            await DSAProgress.bulkWrite(bulkOps, { ordered: false });
        }

        account.leetcodeUsername = profileData.username;
        account.profileUrl = profileData.profileUrl;
        account.lastSyncedAt = now;
        account.syncStatus = "success";
        account.lastSyncError = null;
        account.lastSyncNewCount = newProblems.length;
        account.publicStats = profileData.publicStats;
        await account.save();

        const totalUserSolved = await DSAProgress.countDocuments({
            userId,
            status: "solved"
        });

        const historicalGapDetected =
            (profileData.publicStats?.totalSolved || 0) > totalUserSolved &&
            recentSubmissions.length >= 20;

        return {
            account: account.toObject(),
            newlySolvedCount: newProblems.length,
            newlySolvedProblems: newProblems,
            matchedRecentCount: matchedProblems.length,
            totalRecentAcceptedChecked: recentSubmissions.length,
            historicalGapDetected
        };
    } catch (error) {
        account.syncStatus = "error";
        account.lastSyncError = error.message || "Synchronization failed.";
        await account.save();
        throw error;
    }
};

// GET /api/dsa/problems
export const getDSAProblems = async (req, res, next) => {
    try {
        const { category, difficulty, status, search } = req.query;

        const filter = {};
        if (category && category !== "All") {
            filter.category = category;
        }
        if (difficulty && difficulty !== "All") {
            filter.difficulty = difficulty;
        }
        if (typeof search === "string" && search.trim()) {
            filter.title = { $regex: search.trim(), $options: "i" };
        }

        const problems = await DSAProblem.find(filter).sort({ order: 1 }).lean();

        const progressByProblemId = new Map();
        if (req.user?.id) {
            const progressRows = await DSAProgress.find({
                userId: req.user.id,
                status: "solved"
            }).lean();

            for (const row of progressRows) {
                progressByProblemId.set(String(row.problemId), row);
            }
        }

        let merged = problems.map((problem) => {
            const progress = progressByProblemId.get(String(problem._id));
            return {
                ...problem,
                status: progress ? "solved" : "unsolved",
                solvedAt: progress?.solvedAt || null,
                verificationSource: progress?.verificationSource || null,
                lastVerifiedAt: progress?.lastVerifiedAt || null
            };
        });

        if (status === "solved") {
            merged = merged.filter((p) => p.status === "solved");
        } else if (status === "unsolved") {
            merged = merged.filter((p) => p.status === "unsolved");
        }

        res.status(200).json({
            success: true,
            categories: DSA_CATEGORIES,
            total: merged.length,
            problems: merged
        });
    } catch (error) {
        next(error);
    }
};

// GET /api/dsa/problems/:id
export const getDSAProblemById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const query = mongoose.isValidObjectId(id)
            ? { _id: id }
            : { slug: String(id).trim().toLowerCase() };

        const problem = await DSAProblem.findOne(query).lean();

        if (!problem) {
            return res.status(404).json({
                success: false,
                message: "DSA problem not found."
            });
        }

        let progress = null;
        if (req.user?.id) {
            progress = await DSAProgress.findOne({
                userId: req.user.id,
                problemId: problem._id
            }).lean();
        }

        res.status(200).json({
            success: true,
            problem: {
                ...problem,
                status: progress?.status === "solved" ? "solved" : "unsolved",
                solvedAt: progress?.solvedAt || null,
                verificationSource: progress?.verificationSource || null,
                lastVerifiedAt: progress?.lastVerifiedAt || null
            }
        });
    } catch (error) {
        next(error);
    }
};

// POST /api/dsa/connect
export const connectLeetCodeAccount = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const rawUsername = req.body?.leetcodeUsername ?? req.body?.username;

        // Verify profile exists on LeetCode before saving
        const profileData = await activeProvider.fetchLeetCodeProfileAndRecentAC(
            rawUsername,
            20
        );

        let account = await LeetCodeAccount.findOne({ userId });
        if (!account) {
            account = new LeetCodeAccount({
                userId,
                leetcodeUsername: profileData.username,
                profileUrl: profileData.profileUrl,
                connectedAt: new Date()
            });
        } else {
            account.leetcodeUsername = profileData.username;
            account.profileUrl = profileData.profileUrl;
            account.connectedAt = new Date();
            account.lastSyncError = null;
        }

        await account.save();

        const syncResult = await runSyncForAccount(userId, account);
        const stats = await buildUserStats(userId);

        logger.info("LeetCode account connected", {
            userId,
            leetcodeUsername: account.leetcodeUsername,
            newlySolvedCount: syncResult.newlySolvedCount
        });

        res.status(200).json({
            success: true,
            message: `Connected LeetCode account "${account.leetcodeUsername}" and synced ${syncResult.newlySolvedCount} newly verified problem(s).`,
            account: syncResult.account,
            sync: {
                newlySolvedCount: syncResult.newlySolvedCount,
                newlySolvedProblems: syncResult.newlySolvedProblems,
                matchedRecentCount: syncResult.matchedRecentCount,
                totalRecentAcceptedChecked: syncResult.totalRecentAcceptedChecked,
                historicalGapDetected: syncResult.historicalGapDetected
            },
            stats
        });
    } catch (error) {
        if (error instanceof LeetCodeProviderError) {
            return res.status(error.statusCode).json({
                success: false,
                code: error.code,
                message: error.message
            });
        }
        next(error);
    }
};

// GET /api/dsa/account
export const getLeetCodeAccount = async (req, res, next) => {
    try {
        const account = await LeetCodeAccount.findOne({ userId: req.user.id }).lean();

        res.status(200).json({
            success: true,
            connected: Boolean(account),
            account: account || null
        });
    } catch (error) {
        next(error);
    }
};

// DELETE /api/dsa/disconnect
export const disconnectLeetCodeAccount = async (req, res, next) => {
    try {
        const deleted = await LeetCodeAccount.findOneAndDelete({
            userId: req.user.id
        });

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "No LeetCode account is currently connected."
            });
        }

        logger.info("LeetCode account disconnected", {
            userId: req.user.id,
            leetcodeUsername: deleted.leetcodeUsername
        });

        res.status(200).json({
            success: true,
            message: "LeetCode account disconnected. Your historical DSA progress has been preserved."
        });
    } catch (error) {
        next(error);
    }
};

// GET /api/dsa/progress
export const getDSAProgress = async (req, res, next) => {
    try {
        const progress = await DSAProgress.find({
            userId: req.user.id,
            status: "solved"
        })
            .populate("problemId", "title slug leetcodeUrl category difficulty order")
            .sort({ solvedAt: -1 })
            .lean();

        res.status(200).json({
            success: true,
            totalSolved: progress.length,
            progress
        });
    } catch (error) {
        next(error);
    }
};

// POST /api/dsa/sync
export const syncDSAProgress = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const account = await LeetCodeAccount.findOne({ userId });

        if (!account) {
            return res.status(404).json({
                success: false,
                message: "Connect your LeetCode account before syncing."
            });
        }

        const syncResult = await runSyncForAccount(userId, account);
        const stats = await buildUserStats(userId);

        logger.info("LeetCode DSA sync completed", {
            userId,
            leetcodeUsername: account.leetcodeUsername,
            newlySolvedCount: syncResult.newlySolvedCount
        });

        res.status(200).json({
            success: true,
            message:
                syncResult.newlySolvedCount > 0
                    ? `Synced ${syncResult.newlySolvedCount} newly accepted problem(s) from LeetCode.`
                    : "Sync complete. No new curated problems found in your latest 20 accepted LeetCode submissions.",
            account: syncResult.account,
            sync: {
                newlySolvedCount: syncResult.newlySolvedCount,
                newlySolvedProblems: syncResult.newlySolvedProblems,
                matchedRecentCount: syncResult.matchedRecentCount,
                totalRecentAcceptedChecked: syncResult.totalRecentAcceptedChecked,
                historicalGapDetected: syncResult.historicalGapDetected
            },
            stats
        });
    } catch (error) {
        if (error instanceof LeetCodeProviderError) {
            return res.status(error.statusCode).json({
                success: false,
                code: error.code,
                message: error.message
            });
        }
        next(error);
    }
};

// POST /api/dsa/import-history
export const importHistoricalProgress = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const entries = req.body?.entries ?? req.body?.slugs;

        const { slugs = [], invalidInputs = [] } = parseHistoricalSlugEntries(entries);

        if (slugs.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Provide at least one valid LeetCode problem URL or slug to import."
            });
        }

        const matchedProblems = await DSAProblem.find({
            slug: { $in: slugs }
        }).lean();

        const matchedSlugSet = new Set(matchedProblems.map((p) => p.slug));
        const unmatchedSlugs = slugs.filter((s) => !matchedSlugSet.has(s));

        const matchedIds = matchedProblems.map((p) => p._id);
        const existingProgress = matchedIds.length
            ? await DSAProgress.find({
                  userId,
                  problemId: { $in: matchedIds }
              }).lean()
            : [];

        const existingSet = new Set(existingProgress.map((p) => String(p.problemId)));
        const now = new Date();

        const newlyImported = [];
        const bulkOps = [];

        for (const problem of matchedProblems) {
            if (!existingSet.has(String(problem._id))) {
                newlyImported.push({
                    problemId: problem._id,
                    title: problem.title,
                    slug: problem.slug
                });

                bulkOps.push({
                    updateOne: {
                        filter: { userId, problemId: problem._id },
                        update: {
                            $setOnInsert: {
                                userId,
                                problemId: problem._id,
                                status: "solved",
                                solvedAt: now,
                                verificationSource: "historical_import",
                                lastVerifiedAt: now
                            }
                        },
                        upsert: true
                    }
                });
            }
        }

        if (bulkOps.length > 0) {
            await DSAProgress.bulkWrite(bulkOps, { ordered: false });
        }

        const stats = await buildUserStats(userId);

        res.status(200).json({
            success: true,
            message: `Imported ${newlyImported.length} historical problem(s) into your tracker.`,
            importedCount: newlyImported.length,
            alreadySolvedCount: matchedProblems.length - newlyImported.length,
            importedProblems: newlyImported,
            unmatchedSlugs: [...unmatchedSlugs, ...invalidInputs],
            stats
        });
    } catch (error) {
        next(error);
    }
};

// POST /api/dsa/verify
export const verifyProblemFallback = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const { problemId, slug, action = "verify" } = req.body ?? {};

        if (!problemId && !slug) {
            return res.status(400).json({
                success: false,
                message: "A valid problemId or slug is required."
            });
        }

        let problem = null;
        if (problemId && mongoose.isValidObjectId(problemId)) {
            problem = await DSAProblem.findById(problemId).lean();
        } else if (typeof slug === "string" && slug.trim()) {
            problem = await DSAProblem.findOne({
                slug: slug.trim().toLowerCase()
            }).lean();
        }

        if (!problem) {
            return res.status(404).json({
                success: false,
                message: "DSA problem not found."
            });
        }

        if (action === "unverify") {
            const removed = await DSAProgress.findOneAndDelete({
                userId,
                problemId: problem._id
            });
            const stats = await buildUserStats(userId);

            return res.status(200).json({
                success: true,
                message: removed
                    ? `Marked "${problem.title}" as unsolved.`
                    : `"${problem.title}" was already unsolved.`,
                status: "unsolved",
                stats
            });
        }

        const now = new Date();
        await DSAProgress.updateOne(
            { userId, problemId: problem._id },
            {
                $setOnInsert: {
                    userId,
                    problemId: problem._id,
                    status: "solved",
                    solvedAt: now,
                    verificationSource: "manual_verified",
                    lastVerifiedAt: now
                }
            },
            { upsert: true }
        );

        const stats = await buildUserStats(userId);

        res.status(200).json({
            success: true,
            message: `Marked "${problem.title}" as manually verified.`,
            status: "solved",
            verificationSource: "manual_verified",
            stats
        });
    } catch (error) {
        next(error);
    }
};

// GET /api/dsa/stats
export const getDSAStats = async (req, res, next) => {
    try {
        const stats = await buildUserStats(req.user.id);
        res.status(200).json({
            success: true,
            stats
        });
    } catch (error) {
        next(error);
    }
};
