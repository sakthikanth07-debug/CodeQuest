import axios from "axios";

const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");
const API_URL = `${BASE_URL}/api/dsa`;

const getApiError = (error, fallback) => {
    const message = error?.response?.data?.message || error?.message || fallback;
    const err = new Error(message, { cause: error });
    err.status = error?.response?.status;
    err.code = error?.response?.data?.code;
    return err;
};

export const getDSAProblems = async (params = {}) => {
    try {
        const response = await axios.get(`${API_URL}/problems`, {
            params,
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw getApiError(error, "Unable to fetch DSA problems.");
    }
};

export const getDSAProblem = async (id) => {
    try {
        const response = await axios.get(`${API_URL}/problems/${id}`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw getApiError(error, "Unable to fetch DSA problem.");
    }
};

const notifyDSAProgressUpdated = (stats = null) => {
    if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("dsa-progress-updated", { detail: stats }));
    }
};

export const connectLeetCode = async (leetcodeUsername) => {
    try {
        const response = await axios.post(
            `${API_URL}/connect`,
            { leetcodeUsername },
            { withCredentials: true }
        );
        notifyDSAProgressUpdated(response.data?.stats || null);
        return response.data;
    } catch (error) {
        throw getApiError(error, "Unable to connect LeetCode account.");
    }
};

export const getLeetCodeAccount = async () => {
    try {
        const response = await axios.get(`${API_URL}/account`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw getApiError(error, "Unable to load LeetCode account.");
    }
};

export const disconnectLeetCode = async () => {
    try {
        const response = await axios.delete(`${API_URL}/disconnect`, {
            withCredentials: true
        });
        notifyDSAProgressUpdated(null);
        return response.data;
    } catch (error) {
        throw getApiError(error, "Unable to disconnect LeetCode account.");
    }
};

export const getDSAProgress = async () => {
    try {
        const response = await axios.get(`${API_URL}/progress`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw getApiError(error, "Unable to fetch DSA progress.");
    }
};

export const syncDSAProgress = async () => {
    try {
        const response = await axios.post(
            `${API_URL}/sync`,
            {},
            { withCredentials: true }
        );
        notifyDSAProgressUpdated(response.data?.stats || null);
        return response.data;
    } catch (error) {
        throw getApiError(error, "Unable to synchronize with LeetCode.");
    }
};

export const importHistoricalDSA = async (entries) => {
    try {
        const response = await axios.post(
            `${API_URL}/import-history`,
            { entries },
            { withCredentials: true }
        );
        notifyDSAProgressUpdated(response.data?.stats || null);
        return response.data;
    } catch (error) {
        throw getApiError(error, "Unable to import historical progress.");
    }
};

export const verifyProblemManual = async ({ problemId, slug, action = "verify" }) => {
    try {
        const response = await axios.post(
            `${API_URL}/verify`,
            { problemId, slug, action },
            { withCredentials: true }
        );
        notifyDSAProgressUpdated(response.data?.stats || null);
        return response.data;
    } catch (error) {
        throw getApiError(error, "Unable to update problem verification.");
    }
};

export const getDSAStats = async () => {
    try {
        const response = await axios.get(`${API_URL}/stats`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw getApiError(error, "Unable to fetch DSA statistics.");
    }
};
