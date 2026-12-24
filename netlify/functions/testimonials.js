import { timingSafeEqual } from "node:crypto";
import { getStore } from "@netlify/blobs";

const json = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

function isOwner(request) {
  const expected = Buffer.from(
    // Encodée comme dans le navigateur : un en-tête n'accepte pas les accents.
    encodeURIComponent(process.env.TESTIMONIALS_KEY ?? ""),
  );
  const given = Buffer.from(request.headers.get("x-key") ?? "");
  return (
    expected.length > 0 &&
    expected.length === given.length &&
    timingSafeEqual(expected, given)
  );
}

/** GET : tous les avis, du plus récent au plus ancien. DELETE ?id= : retire un avis (clé requise). */
export default async (request) => {
  const store = getStore({ name: "testimonials", consistency: "strong" });

  if (request.method === "DELETE") {
    if (!isOwner(request)) return json({ error: "forbidden" }, 403);
    const id = new URL(request.url).searchParams.get("id");
    if (!id) return json({ error: "invalid" }, 400);
    await store.delete(id);
    return json({ ok: true });
  }

  const { blobs } = await store.list();
  const keys = blobs.map(({ key }) => key).sort().reverse();
  const items = await Promise.all(
    keys.map(async (id) => {
      const item = await store.get(id, { type: "json" });
      return item && { id, ...item };
    }),
  );
  return json(items.filter(Boolean));
};

export const config = {
  path: "/api/testimonials",
  method: ["GET", "DELETE"],
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
