add("task-queues.html","why",svg(230,
 T(4,18,("Synchronous: API wait karta hai","Synchronous: API waits"),"b","start")
 +box(4,28,120,44,"Client")+box(180,28,140,44,"API server")+box(380,28,150,44,"Email provider","slow / down",c="bad")
 +arrow(126,50,176,50,"signup")+arrow(322,50,376,50,"wait...")+arrow(532,50,672,50,"500 / timeout",c="bad")
 +T(4,110,("Background queue: turant 201","Background queue: instant 201"),"b","start")
 +box(4,122,120,44,"Client")+box(180,122,140,44,"API server","push + 201",c="acc")+box(380,122,120,44,"Queue","broker")+box(550,122,126,44,"Worker",("email bhejta","sends email"))
 +arrow(126,144,176,144,"signup")+arrow(322,144,376,144,"enqueue")+arrow(502,144,546,144,"dequeue")
 +arrow(180,180,124,180,"201 fast",dy=14)),
 "Synchronous mein external service slow ho toh user atak jaata hai; queue API ko turant free kar deta hai.",
 "Synchronously, a slow external service stalls the user; a queue frees the API immediately.")

add("task-queues.html","how",sequence(["Producer (API)","Broker (Queue)","Worker","External API"],[
 (0,1,"enqueue JSON task",""),
 ("note",1,("task queue mein safe","safe in task queue"),"acc"),
 (1,2,"dequeue task",""),
 ("note",2,"deserialize + run handler",""),
 (2,3,"send email (fails)","bad"),
 (2,1,"no ACK / retry scheduled","bad"),
 ("note",1,"exponential backoff: 1m, 2m, 4m",""),
 (1,2,"retry task",""),
 (2,3,"send email (succeeds)",""),
 (2,1,"ACK: remove from queue","acc")
]),
 "Broker task ko tab tak rakhta hai jab tak worker ACK na bheje.",
 "The broker holds the task until the worker sends an acknowledgement.")

add("task-queues.html","types",svg(210,
 box(4,68,150,54,"Upload video","parent task",c="acc")
 +arrow(156,95,216,95,"done")
 +box(220,68,150,54,"Encode video","multiple formats")
 +arrow(372,82,456,36,"done")+arrow(372,108,456,154,"done")
 +box(460,10,210,50,"Generate thumbnails",("phir resize","then resize"),c="acc")
 +box(460,128,210,50,"Audio transcription","subtitles (parallel)",c="acc")),
 "Chained tasks: encoding poori hone par thumbnails aur transcription saath chal sakte hain.",
 "Chained tasks: once encoding finishes, thumbnails and transcription can run in parallel.")
