import axios from "axios";

const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");
const API_URL = `${BASE_URL}/api/problems`;

const getApiErrorMessage = (error, fallback) =>
    error?.response?.data?.message || error?.message || fallback;

const createApiError = (error, fallback) =>
    new Error(getApiErrorMessage(error, fallback), { cause: error });

// CREATE PROBLEM
export const addProblem = async (problemData) => {
    try {
        const response = await axios.post(API_URL, problemData, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw createApiError(error, "Cannot create problem.");
    }
};

// GET ALL PROBLEMS
export const getProblems = async () => {
    try {
        const response = await axios.get(API_URL, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw createApiError(error, "Cannot fetch problems.");
    }
};

// GET PROBLEM BY ID
export const getProblem = async (id) => {
    try {
        const response = await axios.get(`${API_URL}/${id}`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw createApiError(error, "Cannot fetch problem by ID.");
    }
};

// UPDATE PROBLEM
export const updateProblem = async (id, problemData) => {
    try {
        const response = await axios.put(`${API_URL}/${id}`, problemData, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw createApiError(error, "Cannot update problem by ID.");
    }
};

// DELETE PROBLEM
export const deleteProblem = async (id) => {
    try {
        const response = await axios.delete(`${API_URL}/${id}`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw createApiError(error, "Cannot delete problem.");
    }
};

// REGISTER STUDENT
export const registerStudent = async (studentData) => {
    try {
        const response = await axios.post(
            `${API_URL}/register`,
            studentData,
            { withCredentials: true }
        );
        return response.data;
    } catch (error) {
        throw createApiError(error, "Unable to register student.");
    }
};

// LOGIN STUDENT
export const loginStudent = async (data) => {
    try {
        const response = await axios.post(
            `${API_URL}/login`,
            data,
            { withCredentials: true }
        );
        return response.data;
    } catch (error) {
        throw createApiError(error, "Unable to log in.");
    }
};

// LOGOUT STUDENT
export const logoutStudent = async () => {
    try {
        const response = await axios.post(
            `${API_URL}/logout`,
            {},
            { withCredentials: true }
        );
        return response.data;
    } catch (error) {
        throw createApiError(error, "Unable to log out.");
    }
};

// GET PROFILE
export const getProfile = async () => {
    try {
        const response = await axios.get(
            `${API_URL}/profile`,
            { withCredentials: true }
        );
        return response.data;
    } catch (error) {
        throw createApiError(error, "Cannot fetch profile.");
    }
};
