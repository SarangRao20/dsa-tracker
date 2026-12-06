add("realtime.html","polling",svg(206,
 box(4,12,212,84,"Short polling","GET every 3s (10k = 3.3k RPS)","Mostly 'nothing changed'",c="bad")
 +box(234,12,212,84,"Long polling (RFC 6202)","Server holds request open","Gap on reconnect misses events")
 +box(464,12,212,84,"SSE (text/event-stream)","Server pushes over HTTP","Auto-reconnect + Last-Event-ID",c="acc")
 +arrow(218,54,230,54)+arrow(448,54,460,54)
 +box(120,122,440,66,"WebSockets (101 Switching Protocols)","Full-duplex two-way frames (2-byte header),","ping/pong heartbeats, browser-to-server masking",c="acc")),
 "Polling se SSE aur WebSockets tak ka safar: har step latency aur waste kam karta hai.",
 "From polling to SSE and WebSockets: each step eliminates wasted requests and reconnect gaps.")

add("realtime.html","ws",sequence(["Browser","Server"],[
 (0,1,"GET /echo + Upgrade: websocket + Sec-WebSocket-Key",""),
 ("note",1,"append magic GUID -> SHA-1 -> Base64",""),
 (1,0,"101 Switching Protocols + Sec-WebSocket-Accept","acc"),
 ("note",0,"HTTP over! Now bidirectional binary/text frames",""),
 (0,1,"Masked frame (4-byte key XOR payload)",""),
 (1,0,"Unmasked frame (2-byte header <126 B)","acc"),
 (1,0,"Ping (opcode 9) -> Pong (opcode 10) heartbeat","")
]),
 "WebSocket HTTP upgrade se shuru hota hai aur 101 ke baad lightweight two-way frames mein badal jaata hai.",
 "WebSocket starts as HTTP, switches protocols with 101, and then exchanges lightweight two-way frames.")

add("realtime.html","scale",svg(210,
 box(4,16,130,44,"Browser A (Asha)")+box(4,136,130,44,"Browser B (Leo)")
 +arrow(136,38,206,38,"WS")+arrow(136,158,206,158,"WS")
 +box(210,10,150,56,"Instance 1","holds Asha socket")+box(210,130,150,56,"Instance 2","holds Leo socket")
 +arrow(364,38,446,84,"publish")+arrow(446,112,364,158,"deliver")
 +box(450,62,226,72,"Pub/Sub (Redis / NATS / Kafka)","board:412 topic","(Redis Streams = at-least-once)",c="acc")),
 "Sticky sessions do alag instances ke beech kaam nahi kartin; instances ko Pub/Sub se baat karni padti hai.",
 "Sticky sessions do not connect two users on different instances; instances must broadcast via Pub/Sub.")
