const fs = require("node:fs");
const { z } = require("zod");

const localEnvFile =
  process.env.NODE_ENV === "production" ? ".env.production" : ".env.development";

for (const file of ["/run/secrets/backend_env", localEnvFile]) {
  if (fs.existsSync(file)) {
    process.loadEnvFile(file);
    break;
  }
}

const envSchema = z.object({
    NODE_ENV: z.enum(["development", "production"]).default("development"),
    
    CLIENT_URL: z.string(),
    
    SERVER_HOST: z.string(),
    SERVER_PORT: z.coerce.number(),

    SESSION_SECRET: z.string(),
    
    DATABASE_URL: z.string(),

    SMTP_HOST: z.string(),
    SMTP_PORT: z.string(),
    SMTP_USER: z.string(),
    SMTP_PASS: z.string(),

    CRYPT_SECRET: z.string(),
})

const parsed = envSchema.safeParse(process.env)

if (!parsed.success) {
    throw new Error(`Error: ${parsed.error}.\nConfiguration download is failed.`);
}

module.exports = {
    config: parsed.data,
};