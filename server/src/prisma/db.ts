import fs from "node:fs";
import 'dotenv/config';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };

export const contract = contractFromJson<Contract>(contractJson);

const localEnvFile =
  process.env.NODE_ENV === "production" ? ".env.production" : ".env.development";

const candidates = ["/run/secrets/backend_env", localEnvFile];

for (const file of candidates) {
  if (fs.existsSync(file)) {
    process.loadEnvFile(file);
    break;
  }
}

export const db = postgres({
  contract,
  url: process.env['DATABASE_URL']!,
});
