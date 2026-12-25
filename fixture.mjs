import assert from "node:assert/strict";
import { checkout } from "./client.ts";

const result = checkout("review-009");
assert.equal(result.method, "POST");
assert.equal(result.path, "/v1/checkout/sessions");
assert.equal(result.body.get("client_reference_id"), "review-009");
console.log("Original contract passed");
assert.equal(result.body.get("demo_review"), "review-009");
console.log("Updated contract passed");
