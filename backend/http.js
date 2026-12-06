// HTTP lesson widgets (shared helpers live in lesson.js)
// HTTP versions
const track = (label, n, w = 14) => `<small>${label}</small><div class="track">${Array.from({ length: n }, (_, i) => `<span class="dot" style="width:${w}px;animation-delay:-${(i * 4 / n).toFixed(2)}s"></span>`).join("")}</div>`;
const VER = [
  [track("TCP #1 → request 1 → close", 1) + track("TCP #2 → request 2 → close", 1) + track("TCP #3 → request 3 → close", 1), "Har request ka naya connection. Handshake baar baar.", "A new connection per request, so repeated handshakes."],
  [track("1 persistent TCP: sequential requests", 3, 40), "Connection reuse (persistent), chunked transfer, better caching. Lekin responses order mein.", "Persistent connections, chunked transfer, better caching. Responses still come in order."],
  [track("1 TCP · stream A", 3) + track("1 TCP · stream B", 4) + track("1 TCP · stream C", 2), "Multiplexing, binary framing, header compression (HPACK), server push.", "Multiplexing, binary framing, header compression (HPACK), server push."],
  [track("QUIC/UDP · stream A", 4) + track("QUIC/UDP · stream B", 5) + track("QUIC/UDP · stream C", 3), "UDP pe QUIC: tez connection setup, kam latency, packet loss behtar handle.", "QUIC over UDP: faster setup, lower latency, better handling of packet loss."]
];
pick("data-v", v => { $("#ver").innerHTML = VER[v][0]; $("#versay").innerHTML = both(VER[v][1], VER[v][2]); });

// Headers
const HDR = {
  req: [["User-Agent", "Client kaun: browser, app, Postman", "Which client"], ["Authorization", "Credentials, jaise Bearer token", "Credentials such as a Bearer token"], ["Accept", "Kaunsa format chahiye", "Wanted format"], ["Cookie", "Saved state wapas bhejna", "Sends stored state back"]],
  gen: [["Date", "Message kab bana", "When the message was made"], ["Cache-Control", "Caching rules: no-cache, max-age", "Caching rules"], ["Connection", "keep-alive ya close", "keep-alive or close"]],
  rep: [["Content-Type", "Body ka media type", "Media type of the body"], ["Content-Length", "Size in bytes", "Size in bytes"], ["Content-Encoding", "gzip, deflate, br", "Compression used"], ["ETag", "Resource ka unique version id", "Version identifier for caching"]],
  sec: [["Strict-Transport-Security", "Sirf HTTPS; downgrade attack rokta hai", "HTTPS only; blocks downgrade"], ["Content-Security-Policy", "Scripts/CSS/images kahan se aa sakte: XSS kam", "Limits content sources; mitigates XSS"], ["X-Frame-Options", "iframe embedding rokta hai: clickjacking", "Blocks framing: clickjacking"], ["X-Content-Type-Options: nosniff", "MIME type guess mat karo", "No MIME sniffing"], ["Set-Cookie; HttpOnly; Secure", "JS se chhupa, sirf HTTPS pe", "Hidden from JS, HTTPS only"]]
};
pick("data-h", k => $("#hdr").innerHTML = `<table>${HDR[k].map(h => `<tr><td><code>${h[0]}</code></td><td>${both(h[1], h[2])}</td></tr>`).join("")}</table>`);

// Message sequence helper
const msg = (cls, text, hi, en) => `<div class="msg ${cls} msg-in">${esc(text)}</div><div class="say msg-in" style="animation-delay:35ms">${both(hi, en)}</div>`;

let timers = [];
function cors(animate = true) {
  timers.forEach(clearTimeout); timers = [];
  const m = $("#cm").value, auth = $("#ca").checked, json = $("#cj"), ok = $("#cs").checked;
  json.disabled = m === "GET"; if (json.disabled) json.checked = false;
  const j = json.checked, pre = !["GET", "POST"].includes(m) || auth || j;
  const hdrs = [auth && "authorization", j && "content-type"].filter(Boolean).join(", ");
  const real = `${m} /users\nOrigin: https://example.com${auth ? "\nAuthorization: Bearer ..." : ""}${j ? "\nContent-Type: application/json" : ""}`;
  const steps = [];
  if (pre) {
    steps.push(msg("req", `OPTIONS /users   (preflight)\nOrigin: https://example.com\nAccess-Control-Request-Method: ${m}${hdrs ? "\nAccess-Control-Request-Headers: " + hdrs : ""}`, "Browser pehle poochta hai: yeh allowed hai? Koi body nahi.", "The browser first asks whether this is allowed. No body."));
    if (!ok) steps.push(msg("res bad", "No CORS headers\n✖ Browser: real request never sent", "Preflight fail, toh asli request jaati hi nahi.", "Preflight failed, so the real request is never sent."));
    else steps.push(msg("res", `204 No Content\nAccess-Control-Allow-Origin: https://example.com\nAccess-Control-Allow-Methods: ${m}${hdrs ? "\nAccess-Control-Allow-Headers: " + hdrs : ""}\nAccess-Control-Max-Age: 86400`, "Haan, allowed. Itne time tak dobara mat poochna.", "Allowed, and no need to ask again for a while."));
  }
  if (!pre || ok) {
    steps.push(msg("req", real, pre ? "Ab asli request." : "Simple request: seedha jaati hai.", pre ? "Now the real request." : "Simple request: sent directly."));
    steps.push(ok ? msg("res", "200 OK\nAccess-Control-Allow-Origin: https://example.com", "Origin match, JS response padh sakta hai.", "Origin matches, so JS can read the response.")
      : msg("res bad", "200 OK  (Allow-Origin missing)\n✖ CORS error: response blocked from JS", "Server ne kaam kar diya, lekin browser ne jawab chhupa liya.", "The server did the work, but the browser hides the answer."));
  }
  $("#cflow").innerHTML = "";
  if (!animate) { $("#cflow").innerHTML = steps.join(""); return; }
  steps.forEach((s, i) => timers.push(setTimeout(() => $("#cflow").insertAdjacentHTML("beforeend", s), i * 800)));
}
$("#crun").onclick = () => cors(true);
$$("#cm,#ca,#cj,#cs").forEach(e => e.onchange = () => cors(true));
cors(false);

// Status codes
const CODES = [[100, "Continue", "Headers mil gaye, ab body bhejo (large uploads).", "Headers received, send the body (large uploads)."], [101, "Switching Protocols", "HTTP se WebSocket upgrade.", "Upgrade from HTTP to WebSocket."], [200, "OK", "Successful. Sabse common.", "Success, the most common."], [201, "Created", "Naya resource bana (POST).", "A resource was created."], [204, "No Content", "Success, body nahi: preflight, delete.", "Success with no body: preflight, delete."], [301, "Moved Permanently", "/user hamesha ke liye /person ho gaya; purane clients nahi tootenge.", "/user moved to /person for good; old clients keep working."], [302, "Found (temporary)", "Campaign ke kuch ghanton ka redirect; baad mein original URL.", "A campaign redirect for a few hours; keep using the original."], [304, "Not Modified", "Cached copy use karo.", "Use your cached copy."], [400, "Bad Request", "Data invalid: number ki jagah string.", "Invalid data, e.g. a string where a number is due."], [401, "Unauthorized", "Token missing/expired. Client logout karke login bole.", "Missing or expired credentials. Ask the user to log in."], [403, "Forbidden", "Logged in ho, lekin user B ka resource delete nahi kar sakte.", "Authenticated, but you cannot delete user B's resource."], [404, "Not Found", "Galat URL ya resource hata diya.", "Wrong URL or removed resource."], [405, "Method Not Allowed", "PUT ki jagah PATCH bhej diya.", "Wrong method for this route."], [409, "Conflict", "Is naam ka folder pehle se hai.", "A folder with that name already exists."], [429, "Too Many Requests", "Rate limit cross.", "Rate limit exceeded."], [500, "Internal Server Error", "Unhandled exception. Security ke liye details client ko mat do.", "Unhandled failure. Do not leak details to the client."], [501, "Not Implemented", "Yeh functionality server support nahi karta (shayad future mein).", "Not supported, perhaps in future."], [502, "Bad Gateway", "Proxy (Nginx/LB) ko upstream se invalid response.", "A proxy got an invalid upstream response."], [503, "Service Unavailable", "Overload ya maintenance; baad mein try karo.", "Overload or maintenance; retry later."], [504, "Gateway Timeout", "Nginx ko peeche wale server se time pe jawab nahi mila.", "The proxy timed out waiting for the server."]];
$("#codes").innerHTML = [1, 2, 3, 4, 5].map(g => {
  const items = CODES.filter(c => Math.floor(c[0] / 100) === g);
  return `<div class="chip-row"><span class="chip-grp">${g}xx</span>${items.map(c => `<button data-c="${c[0]}">${c[0]}</button>`).join("")}</div>`;
}).join("");
pick("data-c", n => { const c = CODES.find(x => x[0] == n); $("#codesay").innerHTML = `<b>${c[0]} ${c[1]}</b><br>${both(c[2], c[3])}`; });
$('[data-c="200"]').click();

// ETag
const ETAG = [
  ["req", "GET /resource", "Pehli baar: cache khaali.", "First visit: empty cache."],
  ["res", '200 OK\nCache-Control: max-age=10\nETag: "3141"\nLast-Modified: <date>\n\n{ data v1 }', "Data + fingerprint. Browser save karta hai.", "Data plus fingerprint; the browser stores it."],
  ["req", 'GET /resource        (after 10s)\nIf-None-Match: "3141"\nIf-Modified-Since: <date>', "Mere paas 3141 hai, badla kya?", "I hold 3141; has it changed?"],
  ["res", "304 Not Modified     (no body)", "Nahi badla. Cache use karo, bandwidth bachi.", "Unchanged. Reuse the cache."],
  ["req", "POST /resource/update", "Data update hua (ideally PATCH/PUT; demo mein POST tha).", "The data is updated (ideally PATCH/PUT; the demo used POST)."],
  ["res", '200 OK\nETag: "2943"', "Naya version, naya ETag.", "New version, new ETag."],
  ["req", 'GET /resource\nIf-None-Match: "3141"', "Browser ke paas abhi purana tag.", "The browser still holds the old tag."],
  ["res", '200 OK\nETag: "2943"\n\n{ data v2 }', "Mismatch: poora naya data.", "Mismatch: full new data."]
];
let step = 0;
function etag() { const s = ETAG[step++]; $("#eflow").insertAdjacentHTML("beforeend", msg(...s)); $("#enext").disabled = step >= ETAG.length; }
$("#enext").onclick = etag;
$("#ereset").onclick = () => { step = 0; $("#eflow").innerHTML = ""; etag(); };
etag();

// Negotiation
function nego() {
  const f = $("#nf").value, l = $("#nl").value, z = $("#nz").checked, w = l === "es" ? "Hola" : "Hello";
  $("#nout").textContent = `GET /greeting\nAccept: ${f}\nAccept-Language: ${l}\n${z ? "Accept-Encoding: gzip\n" : ""}\n200 OK\nContent-Type: ${f}\nContent-Language: ${l}\n${z ? "Content-Encoding: gzip\n" : ""}\n${f.endsWith("json") ? `{"message":"${w}"}` : `<message>${w}</message>`}`;
}
$$("#nf,#nl,#nz").forEach(e => e.onchange = nego);
nego();
