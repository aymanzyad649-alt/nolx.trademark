// قراءة JSON بحد أقصى فعلي للحجم. الاعتماد على Content-Length وحده مش كفاية
// (ممكن يتبعت chunked أو يتزوّر)، فبنعدّ البايتات أثناء القراءة ونقطع لو عدّت الحد.
export class BodyTooLargeError extends Error {}

export async function readJsonBody(request: Request, maxBytes = 16 * 1024): Promise<unknown> {
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > maxBytes) throw new BodyTooLargeError();

  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError("Empty body");

  const chunks: Uint8Array[] = [];
  let received = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    received += value.byteLength;
    if (received > maxBytes) {
      await reader.cancel();
      throw new BodyTooLargeError();
    }
    chunks.push(value);
  }

  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
