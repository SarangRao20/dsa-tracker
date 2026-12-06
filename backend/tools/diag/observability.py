add("observability.html","pillars",svg(206,
 box(4,12,212,78,"1. Logs (what happened)","events + user ID + latency","dev: console | prod: JSON",c="acc")
 +box(234,12,212,78,"2. Metrics (patterns)","error rate, RPS, CPU,","memory (10-15s delay)")
 +box(464,12,212,78,"3. Traces (where it broke)","middleware -> validation","-> service -> DB")
 +arrow(110,94,340,126)+arrow(340,94,340,126)+arrow(570,94,340,126)
 +box(170,128,340,60,"Observable system","Slack alert -> metrics -> failed logs -> trace",c="acc")),
 "Observability ke teen pillars saath milkar batate hain ki dikkat kahan aur kyun aayi.",
 "The three pillars of observability connect alerts to metrics, logs and exact traces.")

add("observability.html","logs",svg(194,
 T(4,18,("Log levels (severity upar se neeche)","Log levels (severity top to bottom)"),"b","start")
 +box(4,28,120,46,"DEBUG","local dev only")
 +box(142,28,120,46,"INFO","business events")
 +box(280,28,120,46,"WARN","bad password")
 +box(418,28,120,46,"ERROR","DB / API fail",c="bad")
 +box(556,28,120,46,"FATAL","process exit",c="bad")
 +T(4,106,"Format: local vs production","b","start")
 +box(4,118,324,58,"Development: Console text","colors, human-readable, easy to scan")
 +box(352,118,324,58,"Production: Structured JSON","Loki / ELK easily parses fields + IDs",c="acc")),
 "Dev mein readable console logs aur prod mein structured JSON logs use karte hain.",
 "Use readable console logs in development and structured JSON logs in production.")

add("observability.html","demo",sequence(["Client","Tracing middleware","CreateTodo service","New Relic / Jaeger"],[
 (0,1,"POST /todos",""),
 ("note",1,"start txn + requestId, userId, IP","acc"),
 (1,2,"context with txn",""),
 ("note",2,"add attributes + log event",""),
 (2,3,"send trace + metrics + JSON log","acc"),
 (2,0,"201 Created / 401 / 500","")
]),
 "Instrumentation middleware request ke shuru mein transaction banata hai aur har layer usmein context jodti hai.",
 "Tracing middleware starts a transaction at the entry point and each layer attaches attributes and logs.")
