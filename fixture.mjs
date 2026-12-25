import assert from "node:assert/strict";
import { checkout } from "./client.ts";

const result = checkout("trace-008");
assert.equal(result.method, "POST");
assert.equal(result.path, "/v1/checkout/sessions");
assert.equal(result.body.get("client_reference_id"), "trace-008");
console.log("Original contract passed");
assert.equal(result.body.get("demo_trace"), "trace-008");
console.log("Browser trace contract passed");
