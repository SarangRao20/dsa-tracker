b=(box(4,90,120,56,"Browser")+box(190,90,140,56,"Load balancer","round robin")+arrow(126,118,186,118))
for i,(n,s,c) in enumerate((("Instance 1",("cat.png yahan","cat.png here"),"acc"),("Instance 2",("file nahi","no file"),""),("Instance 3","404 Not Found","bad"))):
    y=8+i*82; b+=box(500,y,176,62,n,s,c=c)+arrow(332,118,496,y+31,"","bad" if i==2 else "")
add("object-storage-1.html","problems",svg(238,b),"File ek instance ke disk pe hai; request kisi aur pe gayi toh 404.","The file is on one instance's disk; a request routed elsewhere gets 404.")
b=""
for i,(n,a,c1,d) in enumerate((("Block","blocks by number","microseconds",("ek machine","single machine")),("File","folders, locks, rename","POSIX","coordination"),("Object","PUT GET DELETE LIST","HTTP, ms",("bahut scale","massive scale")))):
    b+=box(4+i*230,8,212,100,n,a,c1,d,c="acc" if i==2 else "")
add("object-storage-1.html","types",svg(116,b),"Interface jitna chhota, scale utna aasaan.","The smaller the interface, the easier it scales.")
b=(box(4,82,120,56,"PUT 100 MB")+box(178,82,150,56,"Front-end node","stateless, auth")+arrow(126,110,174,110)
 +box(420,8,256,76,"Metadata plane",("key kis data pe hai","maps key to shards"),"sorted index, strong",c="acc")+box(420,136,256,76,"Data plane",("bytes ko bachana","stores object bytes"),"shards on drives")
 +arrow(330,98,416,52)+arrow(330,122,416,168))
add("object-storage-1.html","inside",svg(220,b),"Ek request, do alag problems.","One request, two separate problems.")
b=T(4,18,"14 data shards + 6 parity shards = 20 drives","b","start")
for i in range(20):
    x=4+(i%10)*68; y=32+(i//10)*52
    b+=box(x,y,60,40,("D"+str(i+1)) if i<14 else ("P"+str(i-13)),c="acc" if i>=14 else "")
b+=T(340,156,("koi bhi 14 mil jaayein toh poora object wapas","any 14 shards reconstruct the full object"),"m")
add("object-storage-1.html","inside",svg(166,b),"Erasure coding: 1.43x storage, 6 failures tak safe.","Erasure coding: 1.43x storage, safe through six failures.")
add("object-storage-1.html","confirm",sequence(["Browser","Backend","Bucket"],[(0,1,("upload karna hai","want to upload"),""),("note",1,("key banao, DB row: pending","create key, DB row: pending"),"acc"),(1,0,"pre-signed POST + upload ID",""),(0,2,("file seedha bucket mein","upload straight to bucket"),""),(0,1,"complete (upload ID)",""),(1,2,"HeadObject: size, type?",""),("note",1,"DB row: ready","acc")]),"Two-phase upload: pehle intent, phir verify.","Two-phase upload: record intent, then verify.")
