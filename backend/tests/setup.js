import dns from "node:dns";
import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);

dotenv.config({
    path: path.resolve(currentDirectory, "../.env.test"),
    override: false,
    quiet: true
});

const withTimeout = (promise, ms, label) => {
    let timer;
    const timeoutPromise = new Promise((_, reject) => {
        timer = setTimeout(() => {
            reject(new Error(`${label} timed out after ${ms}ms`));
        }, ms);
        if (typeof timer.unref === "function") timer.unref();
    });

    return Promise.race([promise, timeoutPromise]).finally(() => {
        clearTimeout(timer);
    });
};

const fetchDoHRecords = async (name, type) => {
    const endpoints = [
        `https://dns.google/resolve?name=${encodeURIComponent(name)}&type=${type}`,
        `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${type}`
    ];

    for (const endpoint of endpoints) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 4000);
        if (typeof timer.unref === "function") timer.unref();
        try {
            const res = await fetch(endpoint, {
                headers: { Accept: "application/dns-json" },
                signal: controller.signal
            });
            if (!res.ok) continue;
            const json = await res.json();
            if (Array.isArray(json.Answer) && json.Answer.length > 0) {
                return json.Answer;
            }
        } catch {
            // Try next DoH provider
        } finally {
            clearTimeout(timer);
        }
    }

    return null;
};

const buildDirectUriFromSrv = (originalUri, srvRecords, txtChunks) => {
    const parsed = new URL(originalUri);
    const hosts = srvRecords
        .map((rec) => `${rec.name.replace(/\.$/, "")}:${rec.port}`)
        .join(",");

    const params = new URLSearchParams();
    if (txtChunks && txtChunks.length > 0) {
        const txtParams = new URLSearchParams(txtChunks.join(""));
        for (const [key, value] of txtParams.entries()) {
            params.set(key, value);
        }
    }

    for (const [key, value] of parsed.searchParams.entries()) {
        params.set(key, value);
    }

    if (!params.has("tls") && !params.has("ssl")) {
        params.set("tls", "true");
    }

    const auth = parsed.username
        ? `${parsed.username}:${parsed.password}@`
        : "";
    const dbPath = parsed.pathname && parsed.pathname !== "/"
        ? parsed.pathname
        : "/";

    return `mongodb://${auth}${hosts}${dbPath}?${params.toString()}`;
};

const resolveMongoUri = async (mongoUri) => {
    if (!mongoUri || !mongoUri.startsWith("mongodb+srv://")) {
        return mongoUri;
    }

    const parsed = new URL(mongoUri);
    const srvHost = `_mongodb._tcp.${parsed.hostname}`;

    const customResolver = new dns.promises.Resolver();
    customResolver.setServers(["8.8.8.8", "1.1.1.1"]);

    const resolvers = [
        { label: "System DNS", resolver: dns.promises },
        { label: "Public DNS", resolver: customResolver }
    ];

    for (const { label, resolver } of resolvers) {
        try {
            const srvRecords = await withTimeout(
                resolver.resolveSrv(srvHost),
                3000,
                `${label} SRV`
            );
            if (srvRecords?.length) {
                let txtRecords = [];
                try {
                    const txt = await withTimeout(
                        resolver.resolveTxt(parsed.hostname),
                        2500,
                        `${label} TXT`
                    );
                    txtRecords = txt.flat();
                } catch {
                    // TXT record is optional
                }
                return buildDirectUriFromSrv(mongoUri, srvRecords, txtRecords);
            }
        } catch {
            if (typeof resolver.cancel === "function") {
                resolver.cancel();
            }
        }
    }

    const srvAnswers = await fetchDoHRecords(srvHost, "SRV");
    if (srvAnswers) {
        const srvRecords = srvAnswers
            .filter((a) => a.type === 33 && typeof a.data === "string")
            .map((a) => {
                const parts = a.data.trim().split(/\s+/);
                return {
                    port: Number(parts[2]),
                    name: parts[3]
                };
            })
            .filter((r) => r.name && Number.isFinite(r.port));

        if (srvRecords.length > 0) {
            const txtAnswers = await fetchDoHRecords(parsed.hostname, "TXT");
            const txtChunks = (txtAnswers || [])
                .filter((a) => a.type === 16 && typeof a.data === "string")
                .map((a) => a.data.replace(/^"|"$/g, ""));

            return buildDirectUriFromSrv(mongoUri, srvRecords, txtChunks);
        }
    }

    throw new Error(
        `Could not resolve MongoDB SRV records for ${parsed.hostname} via System DNS, 8.8.8.8/1.1.1.1, or DNS-over-HTTPS. Check internet connectivity or use a direct mongodb:// URI in .env.test.`
    );
};

export const connectTestDB = async () => {
    const rawMongoUri = process.env.MONGO_URI_TEST || process.env.TEST_MONGO_URI;
    if (!rawMongoUri) {
        throw new Error("MONGO_URI_TEST (or TEST_MONGO_URI) is missing");
    }

    const connectionUri = await resolveMongoUri(rawMongoUri);

    await mongoose.connect(connectionUri, {
        serverSelectionTimeoutMS: 10000,
        family: 4
    });

    await Promise.all(
        Object.values(mongoose.connection.models).map((model) => model.init())
    );

    console.log("Test database connected");
};

export const clearTestDB = async () => {
    if (mongoose.connection.readyState !== 1) {
        return;
    }

    const collections = mongoose.connection.collections;

    for (const key in collections) {
        await collections[key].deleteMany({});
    }
};

export const closeTestDB = async () => {
    if (mongoose.connection.readyState === 1) {
        await mongoose.connection.close();
        console.log("Test database disconnected");
    } else if (mongoose.connection.readyState !== 0) {
        await mongoose.connection.close(true);
    }
};
