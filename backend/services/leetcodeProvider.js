const LEETCODE_GRAPHQL_URL = "https://leetcode.com/graphql";
const REQUEST_TIMEOUT_MS = 9000;

const LEETCODE_PROFILE_AND_AC_QUERY = `
query getUserProfileAndRecentAC($username: String!, $limit: Int!) {
  matchedUser(username: $username) {
    username
    profile {
      realName
      userAvatar
    }
    submitStatsGlobal {
      acSubmissionNum {
        difficulty
        count
      }
    }
  }
  recentAcSubmissionList(username: $username, limit: $limit) {
    id
    title
    titleSlug
    timestamp
  }
}
`;

export class LeetCodeProviderError extends Error {
    constructor(message, { statusCode = 502, code = "LEETCODE_SYNC_ERROR", cause } = {}) {
        super(message, cause ? { cause } : undefined);
        this.name = "LeetCodeProviderError";
        this.statusCode = statusCode;
        this.code = code;
    }
}

export const normalizeLeetCodeUsername = (rawUsername) => {
    if (typeof rawUsername !== "string") {
        throw new LeetCodeProviderError("LeetCode username is required.", {
            statusCode: 400,
            code: "INVALID_USERNAME"
        });
    }

    let cleaned = rawUsername.trim();

    // Allow users to paste their public LeetCode profile URL
    const profileUrlMatch = cleaned.match(
        /^https?:\/\/(?:www\.)?leetcode\.com\/(?:u\/)?([a-zA-Z0-9_-]+)\/?$/i
    );
    if (profileUrlMatch) {
        cleaned = profileUrlMatch[1];
    }

    cleaned = cleaned.replace(/^@+/, "").trim();

    if (!/^[a-zA-Z0-9_-]{1,30}$/.test(cleaned)) {
        throw new LeetCodeProviderError(
            "Invalid LeetCode username. Use 1-30 letters, numbers, underscores, or hyphens.",
            { statusCode: 400, code: "INVALID_USERNAME" }
        );
    }

    return cleaned;
};

export const parseHistoricalSlugEntries = (input) => {
    let rawItems = [];

    if (Array.isArray(input)) {
        rawItems = input;
    } else if (typeof input === "string") {
        rawItems = input.split(/[\r\n,;]+/);
    } else {
        return [];
    }

    const slugs = [];
    const invalidInputs = [];

    for (const item of rawItems) {
        let candidate = "";
        if (typeof item === "string") {
            candidate = item.trim();
        } else if (item && typeof item === "object") {
            candidate = String(
                item.titleSlug || item.slug || item.url || item.leetcodeUrl || ""
            ).trim();
        }

        if (!candidate) continue;

        const urlMatch = candidate.match(
            /leetcode\.com\/problems\/([a-z0-9-]+)(?:\/|$|\?)/i
        );
        const extracted = (urlMatch ? urlMatch[1] : candidate)
            .trim()
            .toLowerCase()
            .replace(/^\/+|\/+$/g, "");

        if (/^[a-z0-9-]+$/.test(extracted)) {
            slugs.push(extracted);
        } else {
            invalidInputs.push(candidate);
        }
    }

    return {
        slugs: [...new Set(slugs)],
        invalidInputs
    };
};

export const fetchLeetCodeProfileAndRecentAC = async (rawUsername, limit = 20) => {
    const username = normalizeLeetCodeUsername(rawUsername);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
        const response = await fetch(LEETCODE_GRAPHQL_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Referer": "https://leetcode.com",
                "User-Agent": "CodeQuest-DSA-Tracker/1.0"
            },
            body: JSON.stringify({
                query: LEETCODE_PROFILE_AND_AC_QUERY,
                variables: { username, limit }
            }),
            signal: controller.signal
        });

        if (response.status === 429) {
            throw new LeetCodeProviderError(
                "LeetCode temporarily rate-limited requests. Please wait a moment and try syncing again.",
                { statusCode: 429, code: "LEETCODE_RATE_LIMITED" }
            );
        }

        if (!response.ok) {
            throw new LeetCodeProviderError(
                `LeetCode API returned HTTP ${response.status}.`,
                { statusCode: 502, code: "LEETCODE_HTTP_ERROR" }
            );
        }

        const payload = await response.json();

        if (Array.isArray(payload?.errors) && payload.errors.length > 0) {
            const firstMessage = payload.errors[0]?.message || "LeetCode GraphQL error";
            if (/not exist|not found/i.test(firstMessage)) {
                throw new LeetCodeProviderError(
                    `LeetCode user "${username}" was not found.`,
                    { statusCode: 404, code: "LEETCODE_USER_NOT_FOUND" }
                );
            }
            throw new LeetCodeProviderError(firstMessage, {
                statusCode: 502,
                code: "LEETCODE_GRAPHQL_ERROR"
            });
        }

        const matchedUser = payload?.data?.matchedUser;
        if (!matchedUser) {
            throw new LeetCodeProviderError(
                `LeetCode user "${username}" does not exist or their profile is not public.`,
                { statusCode: 404, code: "LEETCODE_USER_NOT_FOUND" }
            );
        }

        const statsArray = matchedUser.submitStatsGlobal?.acSubmissionNum || [];
        const statsMap = Object.fromEntries(
            statsArray.map((item) => [item.difficulty, Number(item.count) || 0])
        );

        const recentRaw = Array.isArray(payload?.data?.recentAcSubmissionList)
            ? payload.data.recentAcSubmissionList
            : [];

        const recentAcceptedSubmissions = recentRaw
            .filter((item) => item && typeof item.titleSlug === "string")
            .map((item) => {
                const unixSec = Number(item.timestamp);
                const solvedAt = Number.isFinite(unixSec) && unixSec > 0
                    ? new Date(unixSec * 1000)
                    : new Date();

                return {
                    id: item.id || null,
                    title: item.title || item.titleSlug,
                    titleSlug: item.titleSlug.trim().toLowerCase(),
                    solvedAt
                };
            });

        const canonicalUsername = matchedUser.username || username;

        return {
            username: canonicalUsername,
            profileUrl: `https://leetcode.com/u/${canonicalUsername}/`,
            avatarUrl: matchedUser.profile?.userAvatar || null,
            realName: matchedUser.profile?.realName || null,
            publicStats: {
                totalSolved: statsMap.All ?? 0,
                easySolved: statsMap.Easy ?? 0,
                mediumSolved: statsMap.Medium ?? 0,
                hardSolved: statsMap.Hard ?? 0
            },
            recentAcceptedSubmissions
        };
    } catch (error) {
        if (error instanceof LeetCodeProviderError) {
            throw error;
        }
        if (error?.name === "AbortError") {
            throw new LeetCodeProviderError(
                "Timed out while reaching LeetCode. Please check your connection and try again.",
                { statusCode: 504, code: "LEETCODE_TIMEOUT", cause: error }
            );
        }
        throw new LeetCodeProviderError(
            "Unable to reach LeetCode right now. Please try again shortly.",
            { statusCode: 502, code: "LEETCODE_NETWORK_ERROR", cause: error }
        );
    } finally {
        clearTimeout(timer);
    }
};

export default {
    normalizeLeetCodeUsername,
    parseHistoricalSlugEntries,
    fetchLeetCodeProfileAndRecentAC
};
