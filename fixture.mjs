import assert from "node:assert/strict";
import { checkout } from "./client.ts";

const result = checkout("batch-042");
assert.equal(result.method, "POST");
assert.equal(result.path, "/v1/checkout/sessions");
assert.equal(result.body.get("client_reference_id"), "batch-042");
console.log("Original contract passed");
assert.equal(result.body.get("demo_batch"), "batch-042");
console.log("Synthetic batch contract passed");
