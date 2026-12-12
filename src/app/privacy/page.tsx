import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "سياسة الخصوصية",
  description: "إزاي nolx بتتعامل مع بياناتك، والكوكيز، وإعلانات Google.",
  alternates: { canonical: "/privacy" },
};

// صفحة سياسة الخصوصية: مطلوبة من Google AdSense وبتشرح الكوكيز والإعلانات.
export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 leading-8">
      <h1 className="font-display text-4xl font-bold">سياسة الخصوصية</h1>
      <p className="mt-4 text-[13px] text-muted">آخر تحديث: ديسمبر 2026</p>

      <section className="mt-10 space-y-3">
        <h2 className="text-xl font-bold">البيانات اللي بنجمعها</h2>
        <p>
          لما بتسجّل حساب بنحفظ اسمك وبريدك الإلكتروني وكلمة مرورك (مشفّرة، مش بنقدر نقراها)،
          واختياريًا مدينتك ورقم تليفونك. وبنحفظ الإعلانات والصور اللي بتنشرها والإعلانات اللي بتضيفها للمفضلة.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-bold">إزاي بنستخدمها</h2>
        <p>
          بنستخدم بياناتك بس لتشغيل حسابك ونشر إعلاناتك وتأمين الموقع. مش بنبيع بياناتك. رقم تليفونك بيظهر
          للمشترين فقط لو حطّيته في إعلانك.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-bold">الكوكيز والإعلانات</h2>
        <p>
          بنستخدم كوكيز ضرورية لتسجيل الدخول. كمان بنعرض إعلانات من Google AdSense. Google وشركاؤها
          بيستخدموا كوكيز لعرض إعلانات بناءً على زياراتك السابقة لموقعنا ولمواقع تانية.
        </p>
        <p>
          تقدر تتحكم في الإعلانات المخصّصة أو توقفها من{" "}
          <a className="font-bold text-wine underline" href="https://adssettings.google.com" rel="noopener noreferrer">
            إعدادات إعلانات Google
          </a>
          ، وتعرف أكتر من{" "}
          <a className="font-bold text-wine underline" href="https://policies.google.com/technologies/ads" rel="noopener noreferrer">
            سياسة Google للإعلانات
          </a>
          .
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-bold">حذف بياناتك</h2>
        <p>تقدر تحذف إعلاناتك في أي وقت من صفحة حسابي. ولطلب حذف حسابك بالكامل تواصل معانا على البريد الموجود في أسفل الموقع.</p>
      </section>
    </div>
  );
}
