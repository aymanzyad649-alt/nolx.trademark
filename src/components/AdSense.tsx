import Script from "next/script";

// يحمّل سكربت Google AdSense (الإعلانات التلقائية) في الإنتاج بس، ولو رقم الناشر صحيح.
// مكان ومدى ظهور الإعلانات بيتحكم فيه من لوحة AdSense (Auto ads).
export const ADSENSE_PUBLISHER_PATTERN = /^pub-\d{10,20}$/;

export default function AdSense({ publisherId }: { publisherId?: string }) {
  if (process.env.NODE_ENV !== "production" || !publisherId || !ADSENSE_PUBLISHER_PATTERN.test(publisherId)) {
    return null;
  }

  return (
    <Script
      id="google-adsense"
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-${publisherId}`}
    />
  );
}
