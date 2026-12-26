import { z } from "zod";

const envSchema = z.object({
    VITE_NODE_ENV: z.enum(["development", "production"]).default("development"),
    VITE_CLIENT_HOST: z.string(),
    VITE_CLIENT_PORT: z.coerce.number(),
    VITE_CLIENT_URL: z.string(),
    VITE_SERVER_URL: z.string(),
})

const parsed = envSchema.safeParse(import.meta.env)

if (!parsed.success) {
    throw new Error(`Configuration download is failed. Error: ${parsed.error}`)
}

export const config = parsed.data;