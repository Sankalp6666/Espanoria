/**
 * Tells search engines that support IndexNow (Bing, Yandex, Seznam, Naver and
 * the services built on their results) which pages the site has, so they come
 * back sooner after you publish or change something. Google does not use
 * IndexNow; for Google, submit sitemap.xml in Search Console instead.
 *
 * Usage, after a deployment:
 *   npm run indexnow -- https://your-site-address
 *   npm run indexnow -- https://your-site-address --dry   (only lists what would be sent)
 *
 * The key is the name of the 32-character .txt file in public/. It is public on
 * purpose: search engines fetch it from the site to confirm that you own it.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const endpoint = "https://api.indexnow.org/IndexNow";

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

const args = process.argv.slice(2);
const dry = args.includes("--dry");
const site = args.find((arg) => !arg.startsWith("--"));
if (!site) fail("Usage: npm run indexnow -- https://your-site-address [--dry]");

let origin: string;
try {
  origin = new URL(site).origin;
} catch {
  fail(`"${site}" is not a web address. Use something like https://your-site-address`);
}

const keyFile = readdirSync("public").find((name) => /^[a-f0-9]{32}\.txt$/.test(name));
if (!keyFile) fail("No IndexNow key file found in public/ (a 32-character .txt file).");
const key = keyFile.replace(".txt", "");
if (readFileSync(join("public", keyFile), "utf8").trim() !== key) {
  fail(`public/${keyFile} must contain exactly its own name without .txt (${key}).`);
}

const sitemapResponse = await fetch(`${origin}/sitemap.xml`);
if (!sitemapResponse.ok) fail(`Could not read ${origin}/sitemap.xml (HTTP ${sitemapResponse.status}).`);
const urls = [...(await sitemapResponse.text()).matchAll(/<url>\s*<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (urls.length === 0) fail("The sitemap lists no pages (is NEXT_PUBLIC_ALLOW_INDEXING switched on?).");
console.log(`${urls.length} pages in the sitemap.`);

// Search engines check the key file on the site itself, so it must be deployed first.
const keyResponse = await fetch(`${origin}/${keyFile}`);
if (!keyResponse.ok || (await keyResponse.text()).trim() !== key) {
  fail(`${origin}/${keyFile} is not live yet. Deploy the site first, then run this again.`);
}

if (dry) {
  console.log("Dry run: nothing sent. First pages:\n" + urls.slice(0, 5).join("\n"));
  process.exit(0);
}

const response = await fetch(endpoint, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(origin).host, key, keyLocation: `${origin}/${keyFile}`, urlList: urls }),
});
const meaning: Record<number, string> = {
  200: "accepted",
  202: "accepted (the key will be checked shortly)",
  400: "rejected: the request was malformed",
  403: "rejected: the key could not be verified",
  422: "rejected: the addresses do not belong to this host or the key does not match",
  429: "slow down: too many requests, try again later",
};
console.log(`IndexNow answered HTTP ${response.status}: ${meaning[response.status] ?? "unexpected answer"}.`);
if (response.status >= 400) process.exit(1);
