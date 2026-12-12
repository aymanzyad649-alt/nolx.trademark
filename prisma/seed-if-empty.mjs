import { spawnSync } from "node:child_process";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// بنجهّز التصنيفات الأساسية بس لو الجدول فاضي. مفيش مستخدمين ولا إعلانات تجريبية.
async function main() {
  const categories = await prisma.category.count();
  await prisma.$disconnect();
  if (categories > 0) {
    console.log("Categories already present; nothing to seed.");
    return;
  }

  const result = spawnSync(process.execPath, ["prisma/seed.mjs"], {
    stdio: "inherit",
    env: process.env,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`Category seed exited with status ${result.status}`);
}

main()
  .catch((error) => {
    console.error("Database initialization failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
