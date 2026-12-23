import fs from "node:fs";
import 'dotenv/config';
import { defineConfig as ormConfig } from '@prisma/orm-postgres/config';
import { definePrismaConfig } from 'prisma/config';

const localEnvFile =
  process.env.NODE_ENV === "production" ? ".env.production" : ".env.development";

const candidates = ["/run/secrets/backend_env", localEnvFile];

for (const file of candidates) {
  if (fs.existsSync(file)) {
    process.loadEnvFile(file);
    break;
  }
}

export default definePrismaConfig({
  orm: ormConfig({
    contract: "./src/prisma/contract.prisma",
    db: {
      connection: process.env['DATABASE_URL']!,
    },
  }),
});
