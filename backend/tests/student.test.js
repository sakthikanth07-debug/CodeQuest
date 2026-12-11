
import request from "supertest";
import app from "../app.js";
import Problem from "../model/Problem.js";
import Student from "../model/Student.js";
import bcrypt from "bcryptjs";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

beforeAll(async () => {
    await connectTestDB();
});

beforeEach(async () => {
    await clearTestDB();
});

afterAll(async () => {
    await closeTestDB();
});


// ===============================
// AUTHENTICATION TESTING
// ===============================

describe("Student Registration API", () => {

    test("should register a student successfully", async () => {
        const response = await request(app)
            .post("/api/problems/register")
            .send({
                name: "Test Student",
                email: "teststudent@gmail.com",
                department: "CSBS",
                age: 20,
                password: "Test@123"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe(
            "Student registered successfully"
        );

        const student = await Student.findOne({
            email: "teststudent@gmail.com"
        }).select("+password");

        expect(student).not.toBeNull();
        expect(student.password).not.toBe("Test@123");
    });

    test("should reject registration when required fields are missing", async () => {
        const response = await request(app)
            .post("/api/problems/register")
            .send({
                email: "teststudent@gmail.com",
                password: "Test@123"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe(
            "Name, email, department, age, and password are required."
        );
    });

    test("should reject duplicate email registration", async () => {
        const studentData = {
            name: "Test Student",
            email: "duplicate@gmail.com",
            department: "CSBS",
            age: 20,
            password: "Test@123"
        };

        await request(app)
            .post("/api/problems/register")
            .send(studentData);

        const response = await request(app)
            .post("/api/problems/register")
            .send(studentData);

        expect(response.statusCode).toBe(409);
    });

});


describe("Student Login API", () => {

    beforeEach(async () => {
        await request(app)
            .post("/api/problems/register")
            .send({
                name: "Login Student",
                email: "login@gmail.com",
                department: "CSBS",
                age: 20,
                password: "Test@123"
            });
    });

    test("should login successfully with correct credentials", async () => {
        const response = await request(app)
            .post("/api/problems/login")
            .send({
                email: "login@gmail.com",
                password: "Test@123"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Login successful");

        const cookies = response.headers["set-cookie"];

        expect(cookies).toBeDefined();
        expect(cookies.join(";")).toContain("token=");
        expect(cookies.join(";").toLowerCase()).toContain("httponly");
    });

    test("should reject login with incorrect password", async () => {
        const response = await request(app)
            .post("/api/problems/login")
            .send({
                email: "login@gmail.com",
                password: "WrongPassword"
            });

        expect(response.statusCode).toBe(401);
        expect(response.body.message).toBe(
            "Invalid email or password."
        );
    });

    test("should reject login when credentials are missing", async () => {
        const response = await request(app)
            .post("/api/problems/login")
            .send({
                email: "login@gmail.com"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe(
            "Email and password are required."
        );
    });

    test("should logout successfully and clear token cookie", async () => {
        const agent = request.agent(app);

        await agent
            .post("/api/problems/login")
            .send({
                email: "login@gmail.com",
                password: "Test@123"
            });

        const response = await agent.post("/api/problems/logout");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Logged out successfully");

        const cookies = response.headers["set-cookie"];
        expect(cookies).toBeDefined();
        expect(cookies.join(";")).toContain("token=;");
    });

});


// ===============================
// PROBLEM CRUD TESTING
// ===============================

describe("Problem CRUD Testing", () => {

    let agent;
    let problemId;

    const newProblem = {
        title: "Test Problem",
        body: "This is a test problem description",
        userId: 1
    };

    beforeEach(async () => {

        const hashedPassword = await bcrypt.hash("Admin@123", 10);

        await Student.create({
            name: "Test Admin",
            email: "admin@test.com",
            department: "CSBS",
            age: 20,
            password: hashedPassword,
            role: "admin"
        });

        agent = request.agent(app);

        await agent
            .post("/api/problems/login")
            .send({
                email: "admin@test.com",
                password: "Admin@123"
            });

    });

    // GET - Fetch all problems
    test("GET - Fetch all problems", async () => {

        const response = await request(app)
            .get("/api/problems");

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);

    });


    // POST - Add a problem
    test("POST - Add a new problem", async () => {

        const response = await agent
            .post("/api/problems")
            .send(newProblem);

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe(
            "Problem added successfully"
        );

        expect(response.body.problem.title).toBe(
            "Test Problem"
        );

        problemId = response.body.problem._id;

    });


    // PUT - Update a problem
    test("PUT - Update a problem", async () => {

        const createdProblem = await Problem.create(newProblem);

        problemId = createdProblem._id;

        const updatedProblem = {
            title: "Updated Problem",
            body: "This is the updated problem description",
            userId: 1
        };

        const response = await agent
            .put(`/api/problems/${problemId}`)
            .send(updatedProblem);

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe(
            "Problem updated successfully"
        );

        expect(response.body.problem.title).toBe(
            "Updated Problem"
        );

    });


    // DELETE - Delete a problem
    test("DELETE - Delete a problem", async () => {

        const createdProblem = await Problem.create(newProblem);

        problemId = createdProblem._id;

        const response = await agent
            .delete(`/api/problems/${problemId}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe(
            "Problem deleted successfully"
        );

        const deletedProblem = await Problem.findById(problemId);

        expect(deletedProblem).toBeNull();

    });

});


// ===============================
// PROFILE, ROLE & AI VALIDATION TESTING
// ===============================

describe("Profile, Role Authorization & AI Chat Validation", () => {

    test("blocks unauthenticated profile access and returns logged-in student profile without password", async () => {
        const unauthRes = await request(app).get("/api/problems/profile");
        expect(unauthRes.statusCode).toBe(401);

        const hashedPassword = await bcrypt.hash("Test@123", 10);
        await Student.create({
            name: "Profile Student",
            email: "profile@codequest.test",
            department: "CSE",
            age: 20,
            password: hashedPassword,
            role: "student"
        });

        const agent = request.agent(app);
        await agent
            .post("/api/problems/login")
            .send({ email: "profile@codequest.test", password: "Test@123" });

        const profileRes = await agent.get("/api/problems/profile");
        expect(profileRes.statusCode).toBe(200);
        expect(profileRes.body.success).toBe(true);
        expect(profileRes.body.student.email).toBe("profile@codequest.test");
        expect(profileRes.body.student.password).toBeUndefined();
    });

    test("blocks non-admin students from creating problems", async () => {
        const hashedPassword = await bcrypt.hash("Test@123", 10);
        await Student.create({
            name: "Regular Student",
            email: "studentrole@codequest.test",
            department: "IT",
            age: 21,
            password: hashedPassword,
            role: "student"
        });

        const agent = request.agent(app);
        await agent
            .post("/api/problems/login")
            .send({ email: "studentrole@codequest.test", password: "Test@123" });

        const res = await agent.post("/api/problems").send(
            {
                title: "Unauthorized Problem",
                body: "Should be blocked by roleMiddleware",
                userId: 1
            }
        );

        expect(res.statusCode).toBe(403);
        expect(res.body.success).toBe(false);
    });

    test("blocks unauthenticated AI chat and rejects empty messages", async () => {
        const unauthRes = await request(app)
            .post("/api/ai/chat")
            .send({ message: "Explain binary search" });
        expect(unauthRes.statusCode).toBe(401);

        const hashedPassword = await bcrypt.hash("Test@123", 10);
        await Student.create({
            name: "AI Student",
            email: "aistudent@codequest.test",
            department: "CSE",
            age: 20,
            password: hashedPassword,
            role: "student"
        });

        const agent = request.agent(app);
        await agent
            .post("/api/problems/login")
            .send({ email: "aistudent@codequest.test", password: "Test@123" });

        const emptyMsgRes = await agent
            .post("/api/ai/chat")
            .send({ message: "   " });

        expect(emptyMsgRes.statusCode).toBe(400);
        expect(emptyMsgRes.body.success).toBe(false);
        expect(emptyMsgRes.body.message).toBe("Please enter a message.");
    });

});
