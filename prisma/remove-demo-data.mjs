// بيمسح حسابات الديمو القديمة (demo/sara @ *.local) وكل إعلاناتها ومفضلتها،
// وأي إعلان لسه بيشاور على صور الديمو المحلية (/images/listings/). آمن للتشغيل المتكرر.
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const users = await prisma.user.findMany({
    where: {
      email: { endsWith: ".local" },
      OR: [{ email: { startsWith: "demo@" } }, { email: { startsWith: "sara@" } }],
    },
    select: { id: true },
  });
  const userIds = users.map((user) => user.id);

  const demoAds = await prisma.ad.deleteMany({
    where: { OR: [{ userId: { in: userIds } }, { images: { contains: "/images/listings/" } }] },
  });
  const demoUsers = await prisma.user.deleteMany({ where: { id: { in: userIds } } });

  console.log(`Demo cleanup: removed ${demoUsers.count} account(s) and ${demoAds.count} listing(s).`);
}

main()
  .catch((error) => {
    console.error("Demo cleanup failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
