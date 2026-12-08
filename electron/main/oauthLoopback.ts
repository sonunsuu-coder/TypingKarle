// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import * as import_node_http from "node:http";
import * as import_node_crypto4 from "node:crypto";
import * as import_electron_log14 from "electron-log";
var OAUTH_LOOPBACK_PORTS = [42813, 42817, 42821];
var TIMEOUT_MS3 = 5 * 6e4;
var active2 = null;
function stop() {
  if (!active2) return;
  clearTimeout(active2.timer);
  try {
    active2.server.close();
  } catch {
  }
  active2 = null;
}
var page = (title, body) => `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>body{font-family:system-ui,Segoe UI,Arial,sans-serif;background:#F5F8FF;color:#0A1024;display:grid;place-items:center;min-height:100vh;margin:0}
main{background:#fff;border-radius:16px;padding:32px 36px;box-shadow:0 4px 24px rgba(10,16,36,.08);max-width:440px;text-align:center}
h1{font-size:20px;margin:0 0 8px}p{color:#4B5563;margin:0;line-height:1.5}</style></head>
<body><main><h1>${title}</h1><p>${body}</p></main></body></html>`;
function listenOn(server, port) {
  return new Promise((resolve3) => {
    const onError = () => {
      server.off("listening", onOk);
      resolve3(false);
    };
    const onOk = () => {
      server.off("error", onError);
      resolve3(true);
    };
    server.once("error", onError);
    server.once("listening", onOk);
    server.listen(port, "127.0.0.1");
  });
}
async function startOAuthLoopback(onResult) {
  stop();
  const nonce = import_node_crypto4.default.randomBytes(16).toString("hex");
  for (const port of OAUTH_LOOPBACK_PORTS) {
    let done = false;
    const server = import_node_http.default.createServer((req, res) => {
      const url = new URL(req.url ?? "/", `http://127.0.0.1:${port}`);
      if (req.method !== "GET" || url.pathname !== `/cb/${nonce}` || done) {
        res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
        if (url.pathname.startsWith("/cb/") && !done) import_electron_log14.default.warn("[oauth-loopback] request with the wrong nonce ignored");
        return;
      }
      done = true;
      const code = url.searchParams.get("code");
      const error = url.searchParams.get("error");
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
      if (code) {
        res.end(page("Signed in", "You can close this tab and go back to TypingKarle."));
        onResult({ kind: "code", code });
      } else {
        const description = url.searchParams.get("error_description") ?? "Google sign-in did not finish.";
        res.end(page("Sign-in did not finish", "Go back to TypingKarle and try again, or sign in with the emailed code."));
        onResult({ kind: "error", error: error ?? "no_code", description });
      }
      import_electron_log14.default.info("[oauth-loopback] callback received", code ? "(code)" : `(error: ${error ?? "none"})`);
      setTimeout(stop, 500);
    });
    if (await listenOn(server, port)) {
      const timer = setTimeout(() => {
        import_electron_log14.default.info("[oauth-loopback] timed out waiting for the browser");
        stop();
        onResult({ kind: "error", error: "timeout", description: "The Google sign-in took too long." });
      }, TIMEOUT_MS3);
      active2 = { server, timer };
      import_electron_log14.default.info("[oauth-loopback] listening on", port);
      return { redirectTo: `http://127.0.0.1:${port}/cb/${nonce}` };
    }
  }
  import_electron_log14.default.warn("[oauth-loopback] every port is in use");
  return null;
}
function cancelOAuthLoopback() {
  stop();
}


export { cancelOAuthLoopback, page, startOAuthLoopback };
