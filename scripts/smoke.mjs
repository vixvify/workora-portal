import assert from "node:assert/strict";

const base = new URL(process.argv[2] ?? "http://localhost:3000");
if (!["localhost", "127.0.0.1", "[::1]"].includes(base.hostname)) {
  throw new Error("Use a local Workora Portal address.");
}

for (const path of [
  "/", "/spaces", "/branches", "/membership", "/promotions",
  "/faq", "/contact", "/login", "/register", "/bookings", "/admin",
]) {
  const response = await fetch(new URL(path, base), {
    redirect: "manual",
    signal: AbortSignal.timeout(30000),
  });
  if (path === "/bookings" || path === "/admin") {
    assert.equal(response.status, 307, path);
    const login = new URL(response.headers.get("location"), base);
    assert.equal(login.pathname, "/login", path);
    assert.equal(login.origin, base.origin, path);
  } else {
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.match(html, /<h1[\s>]/, path);
    assert.doesNotMatch(html, /NEXT_HTTP_ERROR_FALLBACK|__next_error__/, path);
  }
  console.log(response.status, path);
}
