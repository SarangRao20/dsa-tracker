add("rest-api.html","history",chain([("1990","WWW, HTTP, HTML"),("1993+",("scale ki chinta","scaling concerns")),("HTTP/1.1","standard"),("2000","REST thesis")]),
 "Web se REST tak ka safar.","From the web to REST.")
add("rest-api.html","url",svg(150,
 box(4,10,96,52,"https","scheme")+box(108,10,190,52,"api.example.com","authority")+box(306,10,130,52,"/v1/books","path",c="acc")+box(444,10,130,52,"?page=2","query")+box(582,10,94,52,"#top","fragment")
 +T(340,100,("Path ki hierarchy","Path hierarchy"),"b")+box(150,112,150,34,"/books")+arrow(303,129,377,129)+box(380,112,150,34,"/harry-potter",c="acc")),
 "URL ke hisse; API mein path sabse zaroori design jagah hai.","The parts of a URL; in an API the path is the key design space.")
add("rest-api.html","idempotency",svg(190,
 T(4,36,"DELETE x2","b","start")+box(150,10,160,46,"Call 1: 204",("user delete","deletes user"),c="acc")+box(340,10,160,46,"Call 2: 404",("kuch nahi badla","nothing changed"))+T(590,38,"idempotent","m")
 +T(4,102,"PATCH x2","b","start")+box(150,76,160,46,("Call 1: A se B","Call 1: A to B"),("badla","changed"),c="acc")+box(340,76,160,46,("Call 2: B se B","Call 2: B to B"),"state same")+T(590,104,("yahan same","idempotent"),"m")
 +T(4,168,"POST x2","b","start")+box(150,142,160,46,"Call 1","book id 1",c="acc")+box(340,142,160,46,"Call 2","book id 2",c="bad")+T(590,170,("naya effect","new resource"),"m bad")),
 "Idempotency server pe side effect dekhti hai, response code nahi.","Idempotency is about the effect on the server, not the response code.")
add("rest-api.html","crud",svg(236,
 box(4,70,210,96,"/organizations","collection",c="acc")+box(466,70,210,96,"/organizations/{id}",("ek resource","single resource"),c="acc")
 +box(250,6,180,40,"GET list: 200")+box(250,50,180,40,"POST create: 201")+box(250,100,180,40,"GET one: 200")+box(250,144,180,40,"PATCH update: 200")+box(250,188,180,40,"DELETE: 204")
 +line(216,90,248,28)+line(216,100,248,70)+line(464,100,432,120)+line(464,118,432,164)+line(464,140,432,208)),
 "Do route shapes, paanch CRUD operations; method farak batata hai.","Two route shapes cover five CRUD operations; the method tells them apart.")
b=T(4,20,("5 organizations, limit = 2, latest pehle","5 organizations, limit = 2, latest first"),"b","start")
for i,(p,items) in enumerate((("page 1","Org 5, Org 4"),("page 2","Org 3, Org 2"),("page 3","Org 1"))):
    b+=box(4+i*232,36,208,60,p,items,c="acc" if i==0 else "")
add("rest-api.html","list",svg(104,b),"total 5, totalPages 3.","total 5, totalPages 3.")
add("rest-api.html","actions",sequence(["Client","API",("Baaki kaam","Side effects")],[(0,1,"POST .../5/archive",""),(1,2,"status = archived",""),(1,2,"projects, tasks handle",""),(1,2,("users ko email","email users"),""),(1,0,"200 + organization","")]),
 "Ek custom action ke peeche kai side effects ho sakte hain.","One custom action may hide many side effects.")
