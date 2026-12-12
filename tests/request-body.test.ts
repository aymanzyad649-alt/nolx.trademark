import { describe, expect, it } from "vitest";
import { BodyTooLargeError, readJsonBody } from "../src/lib/request-body";

function jsonRequest(body: BodyInit, headers: Record<string, string> = {}) {
  return new Request("https://nolx.invalid/api/x", { method: "POST", body, headers });
}

describe("readJsonBody", () => {
  it("parses a small JSON body", async () => {
    await expect(readJsonBody(jsonRequest('{"a":1}'), 100)).resolves.toEqual({ a: 1 });
  });

  it("rejects a body over the limit even without Content-Length", async () => {
    const stream = new ReadableStream({
      start(controller) {
        controller.enqueue(new TextEncoder().encode('{"a":"' + "x".repeat(500) + '"}'));
        controller.close();
      },
    });
    const request = new Request("https://nolx.invalid/api/x", {
      method: "POST",
      body: stream,
      duplex: "half",
    } as RequestInit);
    await expect(readJsonBody(request, 100)).rejects.toBeInstanceOf(BodyTooLargeError);
  });

  it("rejects a declared Content-Length over the limit", async () => {
    await expect(
      readJsonBody(jsonRequest("{}", { "content-length": "9999" }), 100),
    ).rejects.toBeInstanceOf(BodyTooLargeError);
  });

  it("throws SyntaxError on invalid JSON", async () => {
    await expect(readJsonBody(jsonRequest("not json"), 100)).rejects.toBeInstanceOf(SyntaxError);
  });
});
