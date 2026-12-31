import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { resolve } from "node:path";
import { text } from "node:stream/consumers";
import { setTimeout as delay } from "node:timers/promises";

const root = resolve(import.meta.dirname, "..");
const host = "127.0.0.1";

// Use the throwaway API and user supplied by the Service runner, never .env.local.
if (process.stdin.isTTY) throw new Error("Use Workora Service scripts/test-integration.ps1 -PortalPath.");
const { api, date, email, password } = JSON.parse(await text(process.stdin));
if (!/^http:\/\/127\.0\.0\.1:\d+$/.test(api) || !date || !password ||
    !/^workora-test-[a-f0-9]{32}@example\.invalid$/.test(email)) {
  throw new Error("Missing isolated Workora test settings.");
}

async function freePort() {
  const probe = createServer();
  probe.listen(0, host);
  await once(probe, "listening");
  const { port } = probe.address();
  probe.close();
  await once(probe, "close");
  return String(port);
}

function start(args, env) {
  return spawn(process.execPath, args, {
    cwd: root, env, stdio: "inherit", windowsHide: true,
  });
}

async function run(args, env) {
  const child = start(args, env);
  const [code] = await once(child, "exit");
  if (code !== 0) throw new Error("Portal check failed: " + args[0]);
}

const port = await freePort();
const portal = "http://" + host + ":" + port;
const env = { ...process.env, WORKORA_API_URL: api, WORKORA_PORTAL_URL: portal };
const server = start(["node_modules/next/dist/bin/next", "start", "-H", host, "-p", port], env);
try {
  for (let attempt = 0; ; attempt++) {
    if (server.exitCode !== null || attempt >= 60) throw new Error("Portal did not start.");
    try {
      const response = await fetch(portal + "/login", { signal: AbortSignal.timeout(3000) });
      await response.body?.cancel();
      if (response.ok) break;
    } catch {
      // The local Next server may still be starting.
    }
    await delay(500);
  }
  await run(["scripts/smoke.mjs", portal], env);
  await run(["--test", "--test-concurrency=1", "tests/integration/*.test.mjs"], {
    ...env,
    WORKORA_TEST_API_URL: api,
    WORKORA_TEST_PORTAL_URL: portal,
    WORKORA_TEST_ADMIN_EMAIL: email,
    WORKORA_TEST_ADMIN_PASSWORD: password,
    WORKORA_TEST_DATE: date,
    WORKORA_TEST_SPACE_ID: "7c020000-0000-4000-8000-000000000011",
    WORKORA_TEST_DESK_ID: "7c020000-0000-4000-8000-000000000011",
    WORKORA_TEST_ROOM_ID: "7c020000-0000-4000-8000-000000000014",
    WORKORA_TEST_R2_INSPECT_URL: "",
  });
} finally {
  if (server.exitCode === null && server.signalCode === null) {
    const stopped = once(server, "exit");
    server.kill();
    await stopped;
  }
}
