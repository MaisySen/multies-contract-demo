import assert from "node:assert/strict";
import { checkout } from "./client.ts";

const result = checkout("fake");
assert.equal(result.method, "POST");
assert.equal(result.path, "/v1/checkout/sessions");
assert.equal(result.body.get("client_reference_id"), "fake");
console.log("Original contract passed");
assert.equal(result.body.get("demo_reference"), "fake");
console.log("Updated contract passed");
