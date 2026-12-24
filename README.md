# Synthetic checkout contract

A tiny TypeScript example for testing a fictional API change. All inputs are synthetic. The client constructs a request in memory and never sends it. There are no secrets, customer records, external service dependencies or deployment jobs.

The original contract requires client_reference_id. The new contract also requires demo_reference with the same value. The initial client intentionally fails the second assertion. A draft pull request demonstrates a one-line repair.

Run locally with Node.js 24.

    node --experimental-strip-types fixture.mjs

The fixture-contract job runs on changes to client.ts on pilot/contract-* branches. Check the exact commit on the draft and leave the pull request unmerged. This example does not describe a real API change.
