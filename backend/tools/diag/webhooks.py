add("webhooks.html","what",sequence(["Stripe / GitHub","Tunnel (local) / LB","Your Backend"],[
 (0,1,"POST /hooks/stripe + signature header",""),
 (1,2,"forward raw bytes (unparsed!)",""),
 ("note",2,"1. Read raw bytes + verify HMAC (constant-time)","acc"),
 ("note",2,"2. Check timestamp (<5m) + insert deliveryId in DB","acc"),
 (2,0,"200 / 202 OK (under 3-10 s deadline)","acc"),
 ("note",2,"Background worker processes event asynchronously","")
]),
 "Thin receiver: raw bytes par HMAC verify karo, delivery ID save karo, turant 200 bhejo, baaki worker pe chhodo.",
 "Thin receiver: verify HMAC on raw bytes, record the delivery ID, return 200 immediately and process in a worker.")

add("webhooks.html","security",svg(206,
 box(4,14,160,82,"1. HMAC signature","raw bytes + secret","verify BEFORE parsing","constant-time compare",c="acc")
 +box(176,14,160,82,"2. Replay protection","timestamp in signed","payload (Stripe 5m)","reject old deliveries",c="acc")
 +box(348,14,160,82,"3. SSRF guard","resolve DNS every send","block private/169.254","no 3xx redirects",c="bad")
 +box(520,14,156,82,"4. Registration","handshake ping/pong","separate URL per","provider (/hooks/x)")
 +box(4,120,672,68,"Weak vs Strong Webhook Auth","URL secret token leaks in logs; IP allowlist breaks on rotating IPs","HMAC-SHA256 (or Ed25519 like Discord) on raw bytes is standard",c="")),
 "Webhooks public URLs hain: HMAC, replay timestamps, constant-time compare aur sender-side SSRF guards sab zaroori hain.",
 "Webhooks expose public URLs: HMAC on raw bytes, replay windows, constant-time compare and SSRF guards are all essential.")

add("webhooks.html","sending",svg(196,
 box(4,34,150,58,"Move handler","DB tx: update task","+ insert outbox row",c="acc")
 +arrow(156,63,216,63,"commit")
 +box(220,34,150,58,"Outbox table","durable WAL intent")
 +arrow(372,63,432,63,"poll")
 +box(436,20,240,86,"Dispatcher (1 queue / endpoint)","SSRF guard -> sign -> 10s POST","backoff + jitter + Retry-After",c="acc")
 +T(340,148,"Same-transaction outbox guarantees neither lost events nor phantom webhooks on DB rollback.","m")),
 "Webhook bhejne ke liye transactional outbox + per-endpoint queue + exponential backoff with jitter use karte hain.",
 "Sending webhooks safely uses a transactional outbox, per-endpoint queues and exponential backoff with jitter.")
