import fs from "node:fs";
import 'dotenv/config';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };

export const contract = contractFromJson<Contract>(contractJson);

const envFile = process.env.NODE_ENV === "production" ? ".env.production" : ".env.development";

if (fs.existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

export const db = postgres({
  contract,
  url: process.env['DATABASE_URL']!,
});
