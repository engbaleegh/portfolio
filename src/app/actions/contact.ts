"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { db } from "@/lib/db";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(200),
  subject: z.string().trim().max(200).optional().default(""),
  body: z.string().trim().min(10).max(5000),
  website: z.string().max(0).optional(), // honeypot: real people leave it empty
});

const recent = new Map<string, number[]>();

export type ContactState = { ok: boolean; error?: string } | null;

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, error: "invalid" };
  if (parsed.data.website) return { ok: true }; // silently drop bots

  // Basic per-IP rate limit: 3 messages per 10 minutes per server instance
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const hits = (recent.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  if (hits.length >= 3) return { ok: false, error: "rate" };
  recent.set(ip, [...hits, now]);

  try {
    const { name, email, subject, body } = parsed.data;
    await db.message.create({ data: { name, email, subject, body } });
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: "server" };
  }
}
