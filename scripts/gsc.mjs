#!/usr/bin/env node
// Google Search Console data, fetched with the owner's own Google login
// (OAuth "Desktop app" client). No dependencies, no paid service.
//
//   node scripts/gsc.mjs login            one-time: opens a Google login, saves a refresh token
//   node scripts/gsc.mjs fetch [--days 90] [--out content/data/gsc/YYYY-MM]
//   node scripts/gsc.mjs query --dims date --page /drenering/oslo   (ad-hoc check)
//
// Credentials, first match wins:
//   env GSC_CLIENT_ID, GSC_CLIENT_SECRET, GSC_REFRESH_TOKEN   (the cloud routine)
//   ~/.config/dindrenering/oauth-client.json + gsc-token.json  (the owner's Mac)
// Never commit any of these. Output CSVs use the same headers as the manual
// Search Console export, plus PageQueries.csv (page × query), Indexing.csv
// (index status of every sitemap URL) and Sitemaps.csv, which the manual
// export can't give.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import crypto from "node:crypto";

const CONFIG = path.join(os.homedir(), ".config", "dindrenering");
const CLIENT_FILE = path.join(CONFIG, "oauth-client.json");
const TOKEN_FILE = path.join(CONFIG, "gsc-token.json");
const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
const SITES = ["sc-domain:dindrenering.no", "https://www.dindrenering.no/"];

const die = (msg) => { console.error(`gsc: ${msg}`); process.exit(1); };

function client() {
  if (process.env.GSC_CLIENT_ID && process.env.GSC_CLIENT_SECRET) {
    return { id: process.env.GSC_CLIENT_ID, secret: process.env.GSC_CLIENT_SECRET };
  }
  if (!fs.existsSync(CLIENT_FILE)) die(`no OAuth client: set GSC_CLIENT_ID/GSC_CLIENT_SECRET or save ${CLIENT_FILE}`);
  const json = JSON.parse(fs.readFileSync(CLIENT_FILE, "utf8"));
  const c = json.installed || json.web;
  return { id: c.client_id, secret: c.client_secret };
}

async function tokenRequest(params) {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(params),
  });
  const body = await res.json();
  if (!res.ok) die(`token request failed: ${body.error} ${body.error_description ?? ""}`.trim() +
    (body.error === "invalid_grant" ? " (the login expired or was revoked: run `node scripts/gsc.mjs login` again)" : ""));
  return body;
}

async function login() {
  const { id, secret } = client();
  const verifier = crypto.randomBytes(32).toString("base64url");
  const challenge = crypto.createHash("sha256").update(verifier).digest("base64url");
  const state = crypto.randomBytes(16).toString("hex");

  const server = http.createServer();
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const redirect = `http://127.0.0.1:${server.address().port}`;

  const url = "https://accounts.google.com/o/oauth2/v2/auth?" + new URLSearchParams({
    client_id: id, redirect_uri: redirect, response_type: "code", scope: SCOPE,
    access_type: "offline", prompt: "consent", state,
    code_challenge: challenge, code_challenge_method: "S256",
  });
  console.log("\nOpen this link in the browser where you're logged in to the Google account that owns Search Console:\n");
  console.log(url + "\n");

  const code = await new Promise((resolve) => {
    server.on("request", (req, res) => {
      const q = new URL(req.url, redirect).searchParams;
      if (!q.get("code") && !q.get("error")) { res.end(); return; }
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      if (q.get("state") !== state || !q.get("code")) {
        res.end("Innloggingen feilet. Du kan lukke denne fanen."); die(`login failed: ${q.get("error") ?? "state mismatch"}`);
      }
      res.end("Ferdig. Du kan lukke denne fanen.");
      resolve(q.get("code"));
    });
  });
  server.close();

  const tokens = await tokenRequest({
    code, client_id: id, client_secret: secret, redirect_uri: redirect,
    grant_type: "authorization_code", code_verifier: verifier,
  });
  if (!tokens.refresh_token) die("Google returned no refresh token; remove the app's access in your Google account and log in again");
  fs.mkdirSync(CONFIG, { recursive: true });
  fs.writeFileSync(TOKEN_FILE, JSON.stringify({ refresh_token: tokens.refresh_token, saved: new Date().toISOString() }), { mode: 0o600 });
  console.log(`Saved the login to ${TOKEN_FILE}. Test it with: node scripts/gsc.mjs fetch --out /tmp/gsc-test`);
}

async function accessToken() {
  const { id, secret } = client();
  let refresh = process.env.GSC_REFRESH_TOKEN;
  if (!refresh) {
    if (!fs.existsSync(TOKEN_FILE)) die("not logged in: run `node scripts/gsc.mjs login` (or set GSC_REFRESH_TOKEN)");
    refresh = JSON.parse(fs.readFileSync(TOKEN_FILE, "utf8")).refresh_token;
  }
  return (await tokenRequest({ client_id: id, client_secret: secret, refresh_token: refresh, grant_type: "refresh_token" })).access_token;
}

async function api(token, method, urlPath, body) {
  const base = urlPath.startsWith("v1/") ? "https://searchconsole.googleapis.com/" : "https://searchconsole.googleapis.com/webmasters/v3/";
  const res = await fetch(base + urlPath, {
    method, headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json();
  if (!res.ok) die(`${method} ${urlPath}: ${res.status} ${json.error?.message ?? ""}`);
  return json;
}

const iso = (d) => d.toISOString().slice(0, 10);
const csvCell = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
const pct = (x) => `${Math.round(x * 10000) / 100}%`;
const pos = (x) => Math.round(x * 100) / 100;

async function fetchData(args) {
  const days = Number(args.days ?? 90);
  // Search Console data lags a few days; end 3 days ago like the UI does.
  const end = new Date(Date.now() - 3 * 864e5);
  const start = new Date(end.getTime() - (days - 1) * 864e5);
  const out = args.out ?? path.join("content", "data", "gsc", iso(end).slice(0, 7));

  const token = await accessToken();
  const owned = (await api(token, "GET", "sites")).siteEntry?.map((s) => s.siteUrl) ?? [];
  const site = SITES.find((s) => owned.includes(s));
  if (!site) die(`this Google account has none of ${SITES.join(", ")} (it has: ${owned.join(", ") || "none"})`);

  const query = async (dimensions) => {
    const rows = [];
    for (let startRow = 0; ; startRow += 25000) {
      const res = await api(token, "POST", `sites/${encodeURIComponent(site)}/searchAnalytics/query`, {
        startDate: iso(start), endDate: iso(end), dimensions, rowLimit: 25000, startRow, type: "web",
      });
      rows.push(...(res.rows ?? []));
      if (!res.rows || res.rows.length < 25000) return rows;
    }
  };

  const tables = [
    ["Queries.csv", ["query"], ["Top queries"]],
    ["Pages.csv", ["page"], ["Top pages"]],
    ["PageQueries.csv", ["page", "query"], ["Page", "Query"]],
    ["Countries.csv", ["country"], ["Country"]],
    ["Devices.csv", ["device"], ["Device"]],
    ["Chart.csv", ["date"], ["Date"]],
  ];
  fs.mkdirSync(out, { recursive: true });
  for (const [file, dims, labels] of tables) {
    const rows = await query(dims);
    if (dims[0] === "date") rows.sort((a, b) => a.keys[0].localeCompare(b.keys[0]));
    const lines = [[...labels, "Clicks", "Impressions", "CTR", "Position"].join(",")];
    for (const r of rows) lines.push([...r.keys, r.clicks, r.impressions, pct(r.ctr), pos(r.position)].map(csvCell).join(","));
    fs.writeFileSync(path.join(out, file), lines.join("\n") + "\n");
    console.log(`${file}: ${rows.length} rows`);
  }
  // Index status for every URL in the live sitemap (URL Inspection API,
  // free quota 2,000 a day per property; the sitemap has well under that).
  // Live sitemap first; if this machine can't reach the site (seen 2026-12-13:
  // the Mac's resolver briefly returned only IPv6), fall back to the local build.
  const localSitemap = path.join(path.dirname(new URL(import.meta.url).pathname), "..", "out", "sitemap.xml");
  const sitemap = await fetch("https://www.dindrenering.no/sitemap.xml").then((r) => r.text()).catch(() => {
    if (!fs.existsSync(localSitemap)) die("can't read the live sitemap and there is no out/sitemap.xml (run npm run build)");
    console.log("Live sitemap unreachable; using out/sitemap.xml");
    return fs.readFileSync(localSitemap, "utf8");
  });
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const idx = [["URL", "Verdict", "Coverage", "Indexing allowed", "Page fetch", "Last crawl", "Google canonical", "Own canonical"].join(",")];
  let notIndexed = 0;
  for (const url of urls) {
    const r = (await api(token, "POST", "v1/urlInspection/index:inspect", { inspectionUrl: url, siteUrl: site })).inspectionResult?.indexStatusResult ?? {};
    if (r.verdict !== "PASS") notIndexed++;
    idx.push([url, r.verdict, r.coverageState, r.indexingState, r.pageFetchState, r.lastCrawlTime ?? "", r.googleCanonical ?? "", r.userCanonical ?? ""].map((v) => csvCell(v ?? "")).join(","));
  }
  fs.writeFileSync(path.join(out, "Indexing.csv"), idx.join("\n") + "\n");
  console.log(`Indexing.csv: ${urls.length} URLs, ${notIndexed} not indexed`);

  const maps = (await api(token, "GET", `sites/${encodeURIComponent(site)}/sitemaps`)).sitemap ?? [];
  const sm = [["Sitemap", "Last submitted", "Last downloaded", "Errors", "Warnings", "Submitted URLs"].join(",")];
  for (const m of maps) sm.push([m.path, m.lastSubmitted ?? "", m.lastDownloaded ?? "", m.errors ?? 0, m.warnings ?? 0,
    (m.contents ?? []).reduce((n, c) => n + Number(c.submitted ?? 0), 0)].map(csvCell).join(","));
  fs.writeFileSync(path.join(out, "Sitemaps.csv"), sm.join("\n") + "\n");

  fs.writeFileSync(path.join(out, "Filters.csv"),
    `Filter,Value\nSearch type,Web\nDate,${iso(start)} to ${iso(end)}\nProperty,${site}\nSource,Search Console API (scripts/gsc.mjs)\n`);
  console.log(`Wrote ${out} (${iso(start)} to ${iso(end)}, ${site})`);
}

// Ad-hoc question, printed as CSV: which queries/pages/dates for one page or query.
//   node scripts/gsc.mjs query --dims query,page --page /om-oss/kontakt --days 90
//   node scripts/gsc.mjs query --dims date --query "drenering oslo" --days 28
async function adhoc(args) {
  const days = Number(args.days ?? 28);
  const end = new Date(Date.now() - 3 * 864e5);
  const start = new Date(end.getTime() - (days - 1) * 864e5);
  const token = await accessToken();
  const owned = (await api(token, "GET", "sites")).siteEntry?.map((s) => s.siteUrl) ?? [];
  const site = SITES.find((s) => owned.includes(s)) ?? die("no access to the property");
  const filters = [];
  if (args.page) filters.push({ dimension: "page", operator: args.page.startsWith("http") ? "equals" : "contains", expression: args.page });
  if (args.query) filters.push({ dimension: "query", operator: "equals", expression: args.query });
  const dims = (args.dims ?? "query").split(",");
  const res = await api(token, "POST", `sites/${encodeURIComponent(site)}/searchAnalytics/query`, {
    startDate: iso(start), endDate: iso(end), dimensions: dims, rowLimit: 1000, type: "web",
    dimensionFilterGroups: filters.length ? [{ filters }] : undefined,
  });
  const rows = (res.rows ?? []).sort((a, b) => dims[0] === "date" ? a.keys[0].localeCompare(b.keys[0]) : b.impressions - a.impressions);
  console.log([...dims, "clicks", "impressions", "ctr", "position"].join(","));
  for (const r of rows) console.log([...r.keys.map((k) => k.replace("https://www.dindrenering.no", "")), r.clicks, r.impressions, pct(r.ctr), pos(r.position)].map(csvCell).join(","));
  console.error(`${iso(start)} to ${iso(end)}`);
}

const [cmd, ...rest] = process.argv.slice(2);
const args = {};
for (let i = 0; i < rest.length; i += 2) args[rest[i].replace(/^--/, "")] = rest[i + 1];
if (cmd === "login") await login();
else if (cmd === "fetch") await fetchData(args);
else if (cmd === "query") await adhoc(args);
else die("usage: node scripts/gsc.mjs login | fetch [--days 90] [--out DIR] | query --dims query,page,date [--page P] [--query Q] [--days 28]");
