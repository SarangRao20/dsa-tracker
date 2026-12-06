b=T(4,18,("Ek core: request A aur B (ms)","One core: requests A & B (ms)"),"b","start")
for x,l in ((90,"0"),(139,"5"),(237,"15"),(482,"40"),(580,"50")):
    b+=T(x,46,l,"m")+f'<path d="M{x} 54L{x} 164" class="life"/>'
b+=(T(4,86,"A","b","start")+box(90,64,49,36,"CPU",c="acc")+box(139,64,341,36,("database ka wait","waiting on DB"))+box(482,64,96,36,"ready")+box(580,64,96,36,"CPU",c="acc")
 +T(4,140,"B","b","start")+box(139,118,98,36,"CPU",c="acc")+box(237,118,343,36,("database ka wait","waiting on DB"))+T(628,141,("baad mein","later"),"m")
 +T(340,188,("kisi bhi instant pe CPU sirf ek request ka kaam karta hai","at any instant the CPU works on only one request"),"m"))
add("concurrency.html","vs",svg(196,b),"Concurrency: dono requests in progress, par CPU baari baari.","Concurrency: both requests are in progress while the CPU takes turns.")
b=(T(4,18,("Ek process ke andar","Inside one process"),"b","start")+f'<rect x="4" y="30" width="672" height="170" rx="12" class="zone"/>'
 +box(30,48,180,62,"Thread 1",("apna stack, pointer","own stack, pointer"))+box(470,48,180,62,"Thread 2",("apna stack, pointer","own stack, pointer"))
 +box(230,134,220,52,"Heap, globals","shared memory",c="acc")+arrow(150,114,240,132)+arrow(530,114,440,132))
add("concurrency.html","threads",svg(208,b),"Threads ka stack alag, heap saanjha.","Each thread has its own stack; the heap is shared.")
b=(box(20,20,200,58,"Task queue","callbacks ready")+box(460,20,200,58,"Loop",("ek thread","single thread"),c="acc")+box(460,150,200,58,("JS code chalta hai","JS code runs"),("chhota rakho","keep it short"))
 +box(20,150,200,58,"OS: epoll / kqueue",("IO par nazar","watches IO"))+arrow(224,49,456,49,("agla callback","next callback"))+arrow(560,82,560,146,"")+T(570,118,"run","s","start")
 +arrow(456,179,224,179,("IO shuru, callback register","start IO, register callback"))+arrow(120,146,120,82)+T(130,118,"IO complete","s","start"))
add("concurrency.html","loop",svg(220,b),"Event loop ka chakkar: IO register karo, ready hone pe callback chalao.","The loop: register IO, then run the callback once it is ready.")
b=""
for i in range(4):
    x=4+i*170
    b+=box(x,8,160,30,"G  G  G  G")+box(x,52,160,30,"run queue")+arrow(x+80,84,x+80,104)+box(x,108,160,44,"M"+str(i+1),"OS thread",c="acc")+arrow(x+80,154,x+80,174)+box(x,178,160,36,"core "+str(i+1))
add("concurrency.html","models",svg(222,b),"Go runtime bahut saare goroutines (G) ko thode OS threads (M) pe chalata hai (simplified).","The Go runtime runs many goroutines (G) on a few OS threads (M), simplified.")
add("concurrency.html","race",sequence(["Thread A","counter","Thread B"],[(1,0,"read 0",""),(1,2,"read 0",""),("note",0,"0 + 1 = 1","acc"),("note",2,"0 + 1 = 1","acc"),(0,1,"write 1",""),(2,1,"write 1","bad")]),"Lost update: do increments, result sirf 1.","Lost update: two increments, result only 1.")
