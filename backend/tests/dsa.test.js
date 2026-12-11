import request from "supertest";
import bcrypt from "bcryptjs";
import app from "../app.js";
import Student from "../model/Student.js";
import DSAProblem from "../model/DSAProblem.js";
import LeetCodeAccount from "../model/LeetCodeAccount.js";
import DSAProgress from "../model/DSAProgress.js";
import { seedDSAProblems } from "../utils/seedDSAProblems.js";
import { setLeetCodeProvider } from "../controller/dsaController.js";
import { LeetCodeProviderError } from "../services/leetcodeProvider.js";
import { connectTestDB, clearTestDB, closeTestDB } from "./setup.js";

const createAndLoginUser = async (email, name = "DSA Student") => {
    const hashedPassword = await bcrypt.hash("Test@123", 10);
    const user = await Student.create({
        name,
        email,
        department: "CSE",
        age: 20,
        password: hashedPassword,
        role: "student"
    });

    const agent = request.agent(app);
    await agent
        .post("/api/problems/login")
        .send({ email, password: "Test@123" });

    return { user, agent };
};

describe("LeetCode DSA Tracker API", () => {
    beforeAll(async () => {
        await connectTestDB();
    });

    beforeEach(async () => {
        await clearTestDB();
        await seedDSAProblems();
        setLeetCodeProvider(null);
    });

    afterAll(async () => {
        setLeetCodeProvider(null);
        await closeTestDB();
    });

    test("seeds exactly 200 unique curated DSA problems idempotently", async () => {
        const firstCount = await DSAProblem.countDocuments();
        expect(firstCount).toBe(200);

        await seedDSAProblems();
        const secondCount = await DSAProblem.countDocuments();
        expect(secondCount).toBe(200);
    });

    test("blocks unauthorized access to user-specific DSA endpoints", async () => {
        const endpoints = [
            request(app).get("/api/dsa/account"),
            request(app).get("/api/dsa/progress"),
            request(app).get("/api/dsa/stats"),
            request(app).post("/api/dsa/connect").send({ leetcodeUsername: "demo" }),
            request(app).post("/api/dsa/sync"),
            request(app).delete("/api/dsa/disconnect"),
            request(app).post("/api/dsa/import-history").send({ entries: ["two-sum"] }),
            request(app).post("/api/dsa/verify").send({ slug: "two-sum" })
        ];

        const responses = await Promise.all(endpoints);
        for (const res of responses) {
            expect(res.statusCode).toBe(401);
        }
    });

    test("connects LeetCode account, syncs recent AC submissions, and prevents duplicates", async () => {
        const { agent } = await createAndLoginUser("alice@codequest.test", "Alice");

        const mockSubmissions = [
            {
                title: "Two Sum",
                titleSlug: "two-sum",
                solvedAt: new Date("2026-12-09T10:00:00Z")
            },
            {
                title: "Valid Parentheses",
                titleSlug: "valid-parentheses",
                solvedAt: new Date("2026-12-10T10:00:00Z")
            },
            {
                title: "Unlisted Hard Problem",
                titleSlug: "non-curated-problem-xyz",
                solvedAt: new Date("2026-12-10T11:00:00Z")
            }
        ];

        setLeetCodeProvider({
            fetchLeetCodeProfileAndRecentAC: async (username) => ({
                username,
                profileUrl: `https://leetcode.com/u/${username}/`,
                publicStats: {
                    totalSolved: 25,
                    easySolved: 18,
                    mediumSolved: 7,
                    hardSolved: 0
                },
                recentAcceptedSubmissions: mockSubmissions
            })
        });

        const connectRes = await agent
            .post("/api/dsa/connect")
            .send({ leetcodeUsername: "alice_lc" });

        expect(connectRes.statusCode).toBe(200);
        expect(connectRes.body.success).toBe(true);
        expect(connectRes.body.account.leetcodeUsername).toBe("alice_lc");
        expect(connectRes.body.sync.newlySolvedCount).toBe(2);
        expect(connectRes.body.stats.solvedCount).toBe(2);
        expect(connectRes.body.stats.totalProblems).toBe(200);
        expect(connectRes.body.stats.unsolvedCount).toBe(198);
        expect(connectRes.body.stats.completionPercentage).toBe(1);
        expect(connectRes.body.stats.weeklyActivity).toHaveLength(7);
        expect(connectRes.body.stats.streakHeatmap).toHaveLength(21);

        const categoryTotal = connectRes.body.stats.categoryBreakdown.reduce(
            (sum, item) => sum + item.total,
            0
        );
        const categorySolved = connectRes.body.stats.categoryBreakdown.reduce(
            (sum, item) => sum + item.solved,
            0
        );
        expect(categoryTotal).toBe(200);
        expect(categorySolved).toBe(2);

        const diffTotal =
            connectRes.body.stats.difficultyBreakdown.Easy.total +
            connectRes.body.stats.difficultyBreakdown.Medium.total +
            connectRes.body.stats.difficultyBreakdown.Hard.total;
        const diffSolved =
            connectRes.body.stats.difficultyBreakdown.Easy.solved +
            connectRes.body.stats.difficultyBreakdown.Medium.solved +
            connectRes.body.stats.difficultyBreakdown.Hard.solved;
        expect(diffTotal).toBe(200);
        expect(diffSolved).toBe(2);

        const recommendedSlugs = connectRes.body.stats.recommendedProblems.map((p) => p.slug);
        expect(recommendedSlugs).not.toContain("two-sum");
        expect(recommendedSlugs).not.toContain("valid-parentheses");

        // Second sync should not create duplicates
        const syncRes = await agent.post("/api/dsa/sync");
        expect(syncRes.statusCode).toBe(200);
        expect(syncRes.body.sync.newlySolvedCount).toBe(0);
        expect(syncRes.body.stats.solvedCount).toBe(2);

        const totalProgressDocs = await DSAProgress.countDocuments();
        expect(totalProgressDocs).toBe(2);
    });

    test("isolates progress across multiple CodeQuest users", async () => {
        const alice = await createAndLoginUser("alice2@codequest.test", "Alice Two");
        const bob = await createAndLoginUser("bob2@codequest.test", "Bob Two");

        setLeetCodeProvider({
            fetchLeetCodeProfileAndRecentAC: async (username) => ({
                username,
                profileUrl: `https://leetcode.com/u/${username}/`,
                publicStats: { totalSolved: 1, easySolved: 1, mediumSolved: 0, hardSolved: 0 },
                recentAcceptedSubmissions:
                    username === "alice_lc"
                        ? [{ title: "Two Sum", titleSlug: "two-sum", solvedAt: new Date() }]
                        : []
            })
        });

        // Forged userId in request body must be ignored
        await alice.agent
            .post("/api/dsa/connect")
            .send({ leetcodeUsername: "alice_lc", userId: bob.user._id });

        const bobStats = await bob.agent.get("/api/dsa/stats");
        expect(bobStats.statusCode).toBe(200);
        expect(bobStats.body.stats.solvedCount).toBe(0);
        expect(bobStats.body.stats.account.connected).toBe(false);

        const aliceStats = await alice.agent.get("/api/dsa/stats");
        expect(aliceStats.body.stats.solvedCount).toBe(1);
    });

    test("preserves historical imports across syncs and disconnects safely", async () => {
        const { agent } = await createAndLoginUser("hist@codequest.test", "History User");

        const importRes = await agent.post("/api/dsa/import-history").send({
            entries: [
                "https://leetcode.com/problems/climbing-stairs/",
                "binary-search"
            ]
        });

        expect(importRes.statusCode).toBe(200);
        expect(importRes.body.importedCount).toBe(2);

        setLeetCodeProvider({
            fetchLeetCodeProfileAndRecentAC: async (username) => ({
                username,
                profileUrl: `https://leetcode.com/u/${username}/`,
                publicStats: { totalSolved: 3, easySolved: 3, mediumSolved: 0, hardSolved: 0 },
                recentAcceptedSubmissions: [
                    { title: "Two Sum", titleSlug: "two-sum", solvedAt: new Date() }
                ]
            })
        });

        await agent.post("/api/dsa/connect").send({ leetcodeUsername: "hist_lc" });
        const statsRes = await agent.get("/api/dsa/stats");
        expect(statsRes.body.stats.solvedCount).toBe(3);

        // Disconnect removes LeetCodeAccount but preserves DSAProgress
        const disconnectRes = await agent.delete("/api/dsa/disconnect");
        expect(disconnectRes.statusCode).toBe(200);

        const accountAfter = await LeetCodeAccount.findOne({});
        expect(accountAfter).toBeNull();

        const statsAfter = await agent.get("/api/dsa/stats");
        expect(statsAfter.body.stats.solvedCount).toBe(3);
    });

    test("reports LeetCode provider errors honestly without faking sync", async () => {
        const { agent } = await createAndLoginUser("err@codequest.test", "Error User");

        setLeetCodeProvider({
            fetchLeetCodeProfileAndRecentAC: async () => {
                throw new LeetCodeProviderError("LeetCode user \"unknown_999\" was not found.", {
                    statusCode: 404,
                    code: "LEETCODE_USER_NOT_FOUND"
                });
            }
        });

        const connectRes = await agent
            .post("/api/dsa/connect")
            .send({ leetcodeUsername: "unknown_999" });

        expect(connectRes.statusCode).toBe(404);
        expect(connectRes.body.success).toBe(false);
        expect(connectRes.body.code).toBe("LEETCODE_USER_NOT_FOUND");
    });

    test("supports manual verification fallback and unmarking", async () => {
        const { agent } = await createAndLoginUser("manual@codequest.test", "Manual User");

        const verifyRes = await agent
            .post("/api/dsa/verify")
            .send({ slug: "two-sum", action: "verify" });

        expect(verifyRes.statusCode).toBe(200);
        expect(verifyRes.body.status).toBe("solved");
        expect(verifyRes.body.verificationSource).toBe("manual_verified");
        expect(verifyRes.body.stats.solvedCount).toBe(1);
        expect(verifyRes.body.stats.unsolvedCount).toBe(199);
        expect(verifyRes.body.stats.completionPercentage).toBe(0.5);
        expect(verifyRes.body.stats.totalPoints).toBe(10);
        expect(verifyRes.body.stats.dailyGoal.solvedToday).toBe(1);

        const unverifyRes = await agent
            .post("/api/dsa/verify")
            .send({ slug: "two-sum", action: "unverify" });

        expect(unverifyRes.statusCode).toBe(200);
        expect(unverifyRes.body.status).toBe("unsolved");
        expect(unverifyRes.body.stats.solvedCount).toBe(0);
        expect(unverifyRes.body.stats.unsolvedCount).toBe(200);
        expect(unverifyRes.body.stats.completionPercentage).toBe(0);
        expect(unverifyRes.body.stats.totalPoints).toBe(0);
    });
});
