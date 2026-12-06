add("error-handling.html","types",svg(216,
 box(4,8,216,86,"Logic errors",("crash nahi hota, par galat","no crash, but wrong"),("kaam (double discount)","behavior (double discount)"),c="bad")
 +box(232,8,216,86,"Database errors","connection pool, constraints,","SQL typos, deadlocks")
 +box(460,8,216,86,"External services","network timeouts, 429 rate","limits, cloud outages")
 +box(118,116,216,86,"Input validation","format, range, required","fields (400 Bad Request)")
 +box(346,116,216,86,"Config errors",("missing env var: boot pe","missing env var: fail at"),("fail ho, runtime pe nahi","boot, not at runtime"),c="acc")),
 "Backend mein paanch badi categories ke errors aate hain; sabka handling tareeka alag hai.",
 "Backend errors fall into five main categories, each handled differently.")

add("error-handling.html","prevent",svg(194,
 box(4,62,130,56,"Startup check","env vars, caches",c="acc")
 +arrow(136,90,176,90,"pass")
 +box(180,62,140,56,"Health endpoint","/health -> 200",c="acc")
 +arrow(322,76,386,36,"check")+arrow(322,90,386,90,"check")+arrow(322,104,386,144,"check")
 +box(390,8,286,44,"Database","connectivity + query latency")
 +box(390,68,286,44,"External services","test tx, email, auth token")
 +box(390,128,286,44,"Observability","error rates + latency + business metrics")),
 "Sabse achhi error handling error aane se pehle shuru hoti hai: boot checks, health checks aur monitoring.",
 "The best error handling starts before errors occur: startup validation, health checks and monitoring.")

add("error-handling.html","global",svg(220,
 box(4,78,130,54,"Repository","DB error / no rows")
 +arrow(136,105,176,105,"bubble")
 +box(180,78,130,54,"Service","business error")
 +arrow(312,105,352,105,"bubble")
 +box(356,78,120,54,"Handler","validation")
 +arrow(478,105,516,105,"bubble")
 +box(520,16,156,184,"Global error","middleware","unique -> 400","no rows -> 404","FK fail -> 404","unknown -> 500",c="acc")),
 "Har layer error ko upar bubble karti hai; ek central global middleware unhein sahi HTTP codes mein map karta hai.",
 "Every layer bubbles errors up; one central global middleware maps them to safe HTTP responses.")
