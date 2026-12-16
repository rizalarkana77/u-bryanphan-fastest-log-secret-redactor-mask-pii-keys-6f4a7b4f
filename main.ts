import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

// Fastest Log Secret Redactor: three native regex passes in the brief's
// exact order (keys, then emails, then cards) over the whole text.
// V8's regex engine does the scanning; everything else is one read and
// one write, so per-run overhead beyond Node start is minimal.
// Sequential passes matter: earlier replacements take part in later
// ones exactly as the brief specifies, byte for byte.
const id = readdirSync('/input')[0].slice(0, -3);
const text = readFileSync(`/input/${id}.in`, 'utf8');
const out = text
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
writeFileSync(`/output/${id}.out`, out);
