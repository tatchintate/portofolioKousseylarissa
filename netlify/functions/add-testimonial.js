import { randomUUID } from "node:crypto";
import { getStore } from "@netlify/blobs";

const LIMITS = { name: 80, role: 120, quote: 900 };
const MAX_ITEMS = 200;
const LINK = /https?:\/\/|www\./i;

const json = (body, status) => Response.json(body, { status });
const clean = (value) => (typeof value === "string" ? value.trim() : "");

/** POST : enregistre un avis, visible aussitôt sur le site. */
export default async (request) => {
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return json({ error: "invalid" }, 415);

  const data = await request.json().catch(() => null);
  const item = {
    name: clean(data?.name),
    role: clean(data?.role),
    quote: clean(data?.quote),
    lang: data?.lang === "en" ? "en" : "fr",
  };

  const tooLong = Object.entries(LIMITS).some(
    ([field, max]) => item[field].length > max,
  );
  // `website` est un champ invisible : seuls les robots le remplissent.
  if (!item.name || !item.quote || tooLong || data.consent !== true || data.website)
    return json({ error: "invalid" }, 400);
  if (LINK.test(`${item.name} ${item.role} ${item.quote}`))
    return json({ error: "link" }, 400);

  const store = getStore({ name: "testimonials", consistency: "strong" });
  const { blobs } = await store.list();
  if (blobs.length >= MAX_ITEMS) return json({ error: "full" }, 503);

  // La date en tête de clé donne l'ordre d'affichage.
  const id = `${Date.now()}-${randomUUID()}`;
  await store.setJSON(id, item);
  return json({ id, ...item }, 201);
};

export const config = {
  path: "/api/testimonials",
  method: "POST",
  rateLimit: { windowLimit: 3, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
