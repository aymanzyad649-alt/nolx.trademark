import { afterEach, expect, it, vi } from "vitest";
import { sendVerificationOtpEmail } from "../src/lib/email";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it("sends the code through Brevo over HTTPS when configured", async () => {
  vi.stubEnv("BREVO_API_KEY", "k");
  vi.stubEnv("BREVO_SENDER_EMAIL", "from@example.com");
  const fetchMock = vi.fn().mockResolvedValue(new Response("{}", { status: 201 }));
  vi.stubGlobal("fetch", fetchMock);

  await sendVerificationOtpEmail({ to: "u@example.com", name: "Ali", code: "123456" });

  const [url, init] = fetchMock.mock.calls[0];
  expect(url).toBe("https://api.brevo.com/v3/smtp/email");
  const sent = JSON.parse(init.body);
  expect(sent.to).toEqual([{ email: "u@example.com" }]);
  expect(sent.sender.email).toBe("from@example.com");
  expect(sent.textContent).toContain("123456");
});

it("throws when Brevo rejects the request", async () => {
  vi.stubEnv("BREVO_API_KEY", "k");
  vi.stubEnv("BREVO_SENDER_EMAIL", "from@example.com");
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("bad", { status: 401 })));
  await expect(
    sendVerificationOtpEmail({ to: "u@example.com", name: "Ali", code: "123456" }),
  ).rejects.toThrow(/Brevo responded 401/);
});
