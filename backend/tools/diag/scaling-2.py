add("scaling-2.html","stateless",svg(200,
 box(4,20,120,50,"Clients")+arrow(126,45,186,45,"HTTP")
 +box(190,10,150,70,"Load balancer","round robin /","least conns",c="acc")
 +arrow(342,32,406,24)+arrow(342,45,406,74)+arrow(342,58,406,124)
 +box(410,6,110,36,"Server A")+box(410,56,110,36,"Server B")+box(410,106,110,36,"Server C")
 +arrow(522,24,576,34)+arrow(522,74,576,74)+arrow(522,124,576,114)
 +box(580,10,96,40,"Redis","sessions",c="acc")+box(580,58,96,40,"Postgres","data",c="acc")+box(580,106,96,40,"S3 / R2","files",c="acc")
 +T(340,176,("Koi bhi server band ho, baaki sabke paas wahi shared state hai","Any server can stop; the rest share the same external state"),"m")),
 "Stateless servers apni memory mein kuch nahi rakhte; sessions Redis, data DB aur files S3 mein jaate hain.",
 "Stateless servers keep no local state; sessions live in Redis, data in Postgres and files in S3.")

add("scaling-2.html","lb",svg(198,
 box(4,62,140,66,"Load balancer","health check /s",c="acc")
 +arrow(146,76,256,36,"200 OK")+arrow(146,95,256,95,"502! blacklist",c="bad")+arrow(146,114,256,154,"200 OK")
 +box(260,12,130,44,"Server B","healthy",c="acc")
 +box(260,73,130,44,"Server A","crashed",c="bad")
 +box(260,134,130,44,"Server C","healthy",c="acc")
 +box(436,12,240,166,"Algorithms","Round Robin: rotating","Weighted RR: 2x to bigger","Least Conns: active TCP","Least Response / CPU-RAM")),
 "Load balancer health checks se dead server ko blacklist karta hai aur traffic healthy nodes pe bhejta hai.",
 "Load balancers health-check instances, blacklist failed nodes and route traffic across healthy servers.")

add("scaling-2.html","dbscale",svg(208,
 T(4,18,"Read replicas (70% reads, 30% writes):","b","start")
 +box(4,30,140,54,"Primary (US)","writes + reads",c="acc")
 +arrow(146,48,246,38,"async (~200ms)")+arrow(146,66,246,84,"replication lag",c="bad")
 +box(250,18,140,40,"Replica (India)","reads only")+box(250,68,140,40,"Replica (Japan)","reads only")
 +T(420,18,"Sharding orders by date:","b","start")
 +box(420,32,124,68,"Shard 1","Jan - Jun","5B rows",c="acc")+box(552,32,124,68,"Shard 2","Jul - Dec","5B rows",c="acc")
 +T(340,144,("Replica lag par turant read karne se purana data dikh sakta hai (consistency trade-off).","Immediate reads during replica lag may see stale data (consistency trade-off)."),"m")
 +box(60,158,560,38,"Managed distributed DBs: Neon, PlanetScale, CockroachDB, YugabyteDB")),
 "Read replicas reads scale karti hain (lag trade-off ke saath); sharding bade tables ko physical DBs mein baant-ti hai.",
 "Read replicas scale reads (with replication-lag trade-offs); sharding splits huge tables across physical databases.")

add("scaling-2.html","cdn",svg(194,
 T(4,18,("Bina CDN: Tokyo -> US East (~20,000 km round trip = ~100 ms physics floor)","Without CDN: Tokyo -> US East (~20,000 km round trip = ~100 ms physics floor)"),"b","start")
 +box(4,28,110,44,"Tokyo user")+arrow(116,50,516,50,"100 ms fiber + 400 ms backend",c="bad")+box(520,28,156,44,"US East origin","500-800 ms total",c="bad")
 +T(4,108,"CDN + Edge: PoP in Tokyo (100-200 km = ~2-3 ms)","b","start")
 +box(4,120,110,50,"Tokyo user")+arrow(116,145,236,145,"2-3 ms")+box(240,120,190,50,"CDN / Edge PoP","static + auth + DDoS",c="acc")
 +arrow(432,145,516,145,"~50% less load")+box(520,120,156,50,"Origin server","only cache misses")),
 "Fiber mein light ki speed cap hai; CDN edge nodes content aur lightweight logic user ke paas laate hain.",
 "Speed of light in fiber caps round trips; CDN edge nodes bring cached content and edge logic close to users.")
