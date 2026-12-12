import { ADSENSE_PUBLISHER_PATTERN } from "@/components/AdSense";

// ads.txt: ملف بتطلبه Google عشان تتأكد إنك مصرّح لك تبيع إعلانات الموقع ده.
export const dynamic = "force-dynamic";

export function GET() {
  const publisherId = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID?.trim() ?? "";
  if (!ADSENSE_PUBLISHER_PATTERN.test(publisherId)) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(`google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
