import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("uploaded image key resolution", () => {
  it("only resolves keys under uploads/ with a generated filename", async () => {
    vi.stubEnv("UPLOADS_S3_PUBLIC_URL", "https://cdn.example.com");
    vi.stubEnv("UPLOADS_S3_BUCKET", "b");
    vi.stubEnv("UPLOADS_S3_REGION", "r");
    vi.stubEnv("UPLOADS_S3_ACCESS_KEY_ID", "k");
    vi.stubEnv("UPLOADS_S3_SECRET_ACCESS_KEY", "s");
    const { getUploadedImageKeyFromUrl } = await import("../src/lib/uploads");

    const id = "0b6b7c1e-1111-4222-8333-444455556666";
    expect(getUploadedImageKeyFromUrl(`https://cdn.example.com/uploads/${id}.png`)).toBe(`uploads/${id}.png`);
    expect(getUploadedImageKeyFromUrl(`/api/uploads/${id}.webp`)).toBe(`uploads/${id}.webp`);
    expect(getUploadedImageKeyFromUrl("https://cdn.example.com/nolx/daily/backup.tar.gz")).toBeNull();
    expect(getUploadedImageKeyFromUrl("https://cdn.example.com/uploads/../secret.png")).toBeNull();
    expect(getUploadedImageKeyFromUrl("https://other.example.com/uploads/x.png")).toBeNull();
  });
});
