add("layers.html","lifecycle",svg(168,
 box(4,14,150,56,"Client","HTTP request")+box(262,14,150,56,"Entry point","port 3000")+box(520,14,156,56,"Routing","route match")
 +arrow(157,42,259,42)+arrow(415,42,517,42)+line(598,73,598,100)
 +box(520,102,156,56,"Handler",c="acc")+box(262,102,150,56,"Service")+box(4,102,150,56,"Repository","DB query")
 +arrow(517,130,415,130)+arrow(259,130,157,130)),
 "Request andar aake routing se handler, phir service aur repository tak jaati hai.","A request passes through routing to the handler, then service and repository.")
add("layers.html","handler",chain([("Bind",("JSON se native","JSON to native")),("Validate","fail: 400"),("Transform","defaults"),("Service",("asli kaam","core logic")),("Respond","status code")]),
 "Handler ke kaam, order mein.","The handler's jobs, in order.")
add("layers.html","repository",sequence(["Client","Handler","Service","Repository"],[(0,1,"GET /books",""),("note",1,"sort = date (default)","acc"),(1,2,"getBooks(sort)",""),(2,3,"getAllBooks(sort)",""),(3,2,"rows",""),(2,1,"books",""),(1,0,"200 + books","")]),
 "Teeno layers ek GET /books pe saath kaam karti hain.","The three layers cooperating on one GET /books.")
add("layers.html","middleware",svg(216,
 box(4,20,126,56,"CORS")+box(186,20,126,56,"Logging")+box(368,20,126,56,"Auth",c="acc")+box(550,20,126,56,"Routing")
 +arrow(133,48,183,48,"next")+arrow(315,48,365,48,"next")+arrow(497,48,547,48,"next")+line(613,79,613,146)
 +box(550,148,126,56,"Handler")+box(300,148,160,56,"Error handler",("aakhir mein","at the end"))+box(4,148,150,56,"Response")
 +arrow(547,176,463,176)+arrow(297,176,157,176)
 +line(431,79,150,145,"bad")+T(250,100,("fail: turant 401","fail: instant 401"),"m bad")),
 "Har middleware next se aage badhata hai, ya wahin response bhej deta hai.","Each middleware passes on with next, or responds right there.")
add("layers.html","context",svg(196,
 box(4,10,200,56,"Auth middleware","set userId, role")+box(240,10,200,56,"Logging","get requestId")+box(476,10,200,56,"Handler","get userId")
 +box(140,130,400,60,"Request context","requestId, userId, role, deadline",c="acc")
 +arrow(104,69,220,127)+arrow(340,127,340,69)+arrow(460,127,576,69)),
 "Context ek request ka shared storage hai: koi likhta hai, koi padhta hai.","The context is per-request shared storage: some write, others read.")
