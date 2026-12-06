add("scaling-1.html","latency",svg(204,
 box(4,20,164,74,"Average = 100 ms","99% at 50 ms","1% at 5 s (hidden!)",c="bad")
 +arrow(172,57,232,57,"use percentiles")
 +box(236,10,136,94,"P50","50% <= 400 ms","median")
 +box(384,10,136,94,"P90","10% >= 900 ms","slow tail")
 +box(532,10,144,94,"P99","1% >= 2 s","paying users!",c="acc")
 +T(340,140,("Utilization 60-80% safe; 90-100% par latency exponentially phat-ti hai","Utilization 60-80% safe; at 90-100% latency explodes exponentially"),"b")
 +box(4,154,210,38,"0-70%: smooth flow")+box(234,154,210,38,"80%: slowdowns")+box(464,154,212,38,"90-100%: queue jam",c="bad")),
 "Averages outliers chhupa dete hain; P99 aur 60-80% utilization headroom asli health dikhate hain.",
 "Averages hide outliers; P99 and keeping 20-40% utilization headroom show real system health.")

add("scaling-1.html","measure",svg(200,
 T(4,18,"Guessing (1 week wasted):","b","start")
 +box(4,28,170,46,"Slow GET /products")+arrow(176,51,226,51,"guess DB")+box(230,28,170,46,"Add Redis cache","5 ms")+arrow(402,51,452,51,"still slow!")+box(456,28,220,46,"Real bug: sync logger","500 ms",c="bad")
 +T(4,108,"Measuring first (distributed tracing):","b","start")
 +box(4,120,150,56,"API handler","2 ms")+arrow(156,148,196,148)+box(200,120,150,56,"DB query","10 ms")+arrow(352,148,392,148)+box(396,120,170,56,"Sync remote log","500 ms (caught!)",c="acc")
 +arrow(568,148,608,148)+box(612,120,64,56,"Fix","async",c="acc")),
 "Guess karke caching lagane se pehle distributed tracing aur profiler se measure karo.",
 "Measure with distributed tracing and profilers before guessing and adding caches.")

add("scaling-1.html","db",svg(214,
 T(4,18,"N+1 queries: 1 list + N loops = 1,001 queries (5 s)","b","start")
 +box(4,28,130,44,"App server")+arrow(136,50,236,50,"1 + 1000x loop",c="bad")+box(240,28,150,44,"Database","5 ms x 1001",c="bad")
 +box(410,28,266,44,"Fix: JOIN / bulk IN","2 queries (10 ms)",c="acc")
 +T(4,106,"Internal pools vs PgBouncer on autoscaling:","b","start")
 +box(4,120,120,26,"Pod 1 (150)")+box(4,150,120,26,"Pod 2 (150)")+box(4,180,120,26,"Pod 3 (150)")
 +arrow(128,133,246,158)+arrow(128,163,246,163)+arrow(128,193,246,168)
 +box(250,132,160,62,"PgBouncer","shared pool (250)",c="acc")
 +arrow(414,163,496,163,"<= 300 max")+box(500,132,176,62,"Postgres","max 300 conns",c="acc")),
 "Bulk queries N+1 hatati hain, aur PgBouncer autoscaling pods ke beech DB connections safe rakhta hai.",
 "Bulk queries eliminate N+1 round trips, and PgBouncer caps DB connections across autoscaled pods.")

add("scaling-1.html","scale",svg(190,
 box(4,14,320,164,"Vertical scaling (scale up)","1 large machine: CPU, RAM, NVMe","+ Simple, no code change","- Hard hardware ceiling","- Single point of failure, no geo",c="")
 +box(356,14,320,164,"Horizontal scaling (scale out)","Many machines + Load Balancer","+ No hard limit, redundant, geo","+ Scales across regions","- Load balancer & state sync",c="acc")),
 "Vertical scaling simple hai par ceiling hai; horizontal scaling limitless hai par distributed complexity laata hai.",
 "Vertical scaling is simple but hits a hardware ceiling; horizontal scaling removes the ceiling at the cost of distributed complexity.")
