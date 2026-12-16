# Fastest Log Secret Redactor

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/rizalarkana77/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/rizalarkana77/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

Entry for the make.fun bounty: https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f

Node 22 `main.ts` that reads the one log in `/input/<id>.in`, masks API
keys, emails and card numbers with the brief's three regexes applied in
exact order (keys, then emails, then cards), and writes the sanitized
text byte-for-byte to `/output/<id>.out`. Native V8 regex passes, one
read, one write — nothing else to slow the timed run down.

Run: `node main.ts`
