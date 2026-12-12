// سكريبت تهيئة التصنيفات الأساسية (بدون أي بيانات تجريبية).
// بيتشغّل بالأمر: npm run db:seed — وآمن لو اتشغّل أكتر من مرة (upsert).

import { PrismaClient } from "@prisma/client";
import { pathToFileURL } from "node:url";

const prisma = new PrismaClient();

// التصنيفات الأساسية. الـ slug هو اللي بيستخدم في فلتر البحث.
export const categories = [
  { name: "سيارات", slug: "cars", icon: "🚗" },
  { name: "عقارات", slug: "real-estate", icon: "🏠" },
  { name: "موبايلات وتابلت", slug: "mobiles", icon: "📱" },
  { name: "إلكترونيات", slug: "electronics", icon: "💻" },
  { name: "أثاث وديكور", slug: "furniture", icon: "🛋️" },
  { name: "أزياء وموضة", slug: "fashion", icon: "👕" },
  { name: "أجهزة منزلية", slug: "appliances", icon: "🔌" },
  { name: "رياضة وهوايات", slug: "sports", icon: "⚽" },
  { name: "وظائف", slug: "jobs", icon: "💼" },
  { name: "خدمات", slug: "services", icon: "🛠️" },
  { name: "حيوانات", slug: "animals", icon: "🐶" },
  { name: "مستلزمات أطفال", slug: "kids", icon: "🧸" },
];

async function main() {
  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: { name: category.name, icon: category.icon },
      create: category,
    });
  }
  console.log(`تم تجهيز ${categories.length} تصنيف.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main()
    .catch((error) => {
      console.error("فشل تجهيز التصنيفات:", error);
      process.exitCode = 1;
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}
