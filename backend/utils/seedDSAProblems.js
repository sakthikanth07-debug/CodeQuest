import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import DSAProblem from "../model/DSAProblem.js";
import DSA_PROBLEMS from "../data/dsaProblems.js";

export const seedDSAProblems = async () => {
    const validSlugs = DSA_PROBLEMS.map((problem) => problem.slug);

    const operations = DSA_PROBLEMS.map((problem) => ({
        updateOne: {
            filter: { slug: problem.slug },
            update: {
                $set: {
                    title: problem.title,
                    slug: problem.slug,
                    leetcodeUrl: problem.leetcodeUrl,
                    category: problem.category,
                    difficulty: problem.difficulty,
                    description: problem.description,
                    order: problem.order
                }
            },
            upsert: true
        }
    }));

    const [deleteResult, result] = await Promise.all([
        DSAProblem.deleteMany({ slug: { $nin: validSlugs } }),
        DSAProblem.bulkWrite(operations, { ordered: false })
    ]);

    return {
        totalSeeded: DSA_PROBLEMS.length,
        removedCount: deleteResult.deletedCount || 0,
        upsertedCount: result.upsertedCount || 0,
        modifiedCount: result.modifiedCount || 0,
        matchedCount: result.matchedCount || 0
    };
};

const currentFile = fileURLToPath(import.meta.url);
const entryFile = process.argv[1] ? path.resolve(process.argv[1]) : "";

if (entryFile && path.resolve(currentFile) === entryFile) {
    dotenv.config({ quiet: true });

    connectDB()
        .then(async () => {
            const summary = await seedDSAProblems();
            console.log("DSA problems seeded:", summary);
            await mongoose.connection.close();
            process.exit(0);
        })
        .catch(async (error) => {
            console.error("Failed to seed DSA problems:", error.message);
            if (mongoose.connection.readyState !== 0) {
                await mongoose.connection.close(true);
            }
            process.exit(1);
        });
}
