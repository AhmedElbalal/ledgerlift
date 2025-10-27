import "dotenv/config";
const required = ["JWT_SECRET", "PORT", "DATABASE_URL"] as const;
for (const k of required) if (!process.env[k]) throw new Error(`Missing env var: ${k}`);
export const ENV = {
    JWT_SECRET: process.env.JWT_SECRET!,
    PORT: Number(process.env.PORT || 4000),
    DATABASE_URL: process.env.DATABASE_URL!
};
