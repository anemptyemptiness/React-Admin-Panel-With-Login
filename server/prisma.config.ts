import fs from "node:fs";
import 'dotenv/config';
import { defineConfig as ormConfig } from '@prisma/orm-postgres/config';
import { definePrismaConfig } from 'prisma/config';

const envFile = process.env.NODE_ENV === "production" ? ".env.production" : ".env.development";

if (fs.existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

export default definePrismaConfig({
  orm: ormConfig({
    contract: "./src/prisma/contract.prisma",
    db: {
      connection: process.env['DATABASE_URL']!,
    },
  }),
});
