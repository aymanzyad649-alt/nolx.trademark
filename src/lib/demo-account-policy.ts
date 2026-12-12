// حسابات الديمو القديمة اتسجّلت بنطاقات مختلفة عبر الوقت (olx/olxex/nolx)،
// فبنمنع أي بريد بنطاق .local مهما كان اسمه، وبننظّف الداتابيز عند بدء التشغيل.
const demoLocalParts = new Set(["demo", "sara"]);

export function isDemoAccountEmail(email: string | null | undefined): boolean {
  const normalized = email?.trim().toLowerCase() ?? "";
  const [local, domain] = normalized.split("@");
  return Boolean(domain?.endsWith(".local") && demoLocalParts.has(local));
}

export function isDemoAccountDisabled(
  email: string | null | undefined,
  environment = process.env.NODE_ENV,
): boolean {
  return environment === "production" && isDemoAccountEmail(email);
}
