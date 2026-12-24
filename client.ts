export function checkout(reference: string) {
  const body = new URLSearchParams()
  body.set("client_reference_id", reference)
  body.set("demo_reference", reference)
  return { method: "POST", path: "/v1/checkout/sessions", body }
}
