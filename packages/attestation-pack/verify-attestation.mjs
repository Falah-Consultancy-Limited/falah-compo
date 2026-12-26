#!/usr/bin/env node
/**
 * Falah Compo Attestation & Zero-PII Allowlist Verifier (zero dependencies)
 * Usage:
 *   node verify-attestation.mjs <path-to-json | https-url>
 */
import fs from "node:fs";

const DISALLOWED_PII_KEYS = new Set([
  "full_name",
  "name",
  "nric",
  "ic_number",
  "passport",
  "email",
  "phone",
  "address",
  "account_number",
  "iban",
  "balance",
  "balances",
  "statement",
  "dob",
  "date_of_birth"
]);

function scanForPiiKeys(obj, trail = "$", hits = []) {
  if (!obj || typeof obj !== "object") return hits;
  if (Array.isArray(obj)) {
    obj.forEach((item, i) => scanForPiiKeys(item, `${trail}[${i}]`, hits));
    return hits;
  }
  for (const [k, v] of Object.entries(obj)) {
    const lk = k.toLowerCase();
    if (DISALLOWED_PII_KEYS.has(lk)) hits.push(`${trail}.${k}`);
    scanForPiiKeys(v, `${trail}.${k}`, hits);
  }
  return hits;
}

const target = process.argv[2];
if (!target) {
  console.error("Usage: node verify-attestation.mjs <path-to-json | https-url>");
  process.exit(2);
}

let payload;
if (/^https?:\/\//.test(target)) {
  const res = await fetch(target);
  if (!res.ok) {
    console.error(`FAIL: HTTP ${res.status} from ${target}`);
    process.exit(1);
  }
  payload = await res.json();
} else {
  payload = JSON.parse(fs.readFileSync(target, "utf8"));
}

const piiHits = scanForPiiKeys(payload);
if (piiHits.length > 0) {
  console.error("FAIL: Disallowed PII-shaped keys detected:", piiHits.join(", "));
  process.exit(1);
}

console.log("PASS: Zero disallowed PII-shaped keys detected.");
console.log("Synthetic / attestation metadata:", JSON.stringify({
  service: payload.service || "unknown",
  zero_pii: Boolean(payload.zero_pii),
  simulated: Boolean(payload.simulated),
  signature_alg: payload.signature?.alg || "not_present"
}, null, 2));
