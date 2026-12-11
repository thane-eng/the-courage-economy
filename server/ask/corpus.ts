import { createDecipheriv } from "node:crypto";
import { CORPUS_BLOB } from "./corpus.generated";

export type Passage = {
  id: string;
  part: string;
  kind: string;
  title: string;
  date: string;
  url: string;
  section: string;
  core: boolean;
  text: string;
};

let cached: Passage[] | null = null;

/**
 * The source set is committed encrypted because this repository is public and
 * the set includes full book text. Rebuild it with scripts/ask/build-corpus.mjs.
 */
export function loadPassages(): Passage[] {
  if (cached) return cached;
  const keyB64 = process.env.ASK_CORPUS_KEY?.trim();
  if (!keyB64) throw new Error("ASK_CORPUS_KEY is not set");
  const key = Buffer.from(keyB64, "base64");
  const raw = Buffer.from(CORPUS_BLOB, "base64");
  const iv = raw.subarray(0, 12);
  const tag = raw.subarray(12, 28);
  const data = raw.subarray(28);
  const decipher = createDecipheriv("aes-256-gcm", key, iv);
  decipher.setAuthTag(tag);
  const json = Buffer.concat([decipher.update(data), decipher.final()]).toString("utf8");
  cached = (JSON.parse(json) as { passages: Passage[] }).passages;
  return cached;
}
