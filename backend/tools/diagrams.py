#!/usr/bin/env python3
"""Generates the SVG diagrams and places them in the lessons. Safe to re-run."""
import re, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
W = 680

def esc(s): return s.replace("&","&amp;").replace("<","&lt;").replace(">","&gt;")
def T(x,y,s,c="",a="middle"):
    if isinstance(s,tuple):
        return f'<text x="{x}" y="{y}" text-anchor="{a}" class="hi {c}">{esc(s[0])}</text><text x="{x}" y="{y}" text-anchor="{a}" class="en {c}">{esc(s[1])}</text>'
    return f'<text x="{x}" y="{y}" text-anchor="{a}" class="{c}">{esc(s)}</text>'
def box(x,y,w,h,title,*subs,c=""):
    n=len(subs); top=y+h/2-(n*17)/2+5
    o=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" class="bx {c}"/>'+T(x+w/2,top,title,"b")
    return o+"".join(T(x+w/2,top+18*(i+1),s,"m") for i,s in enumerate(subs))
def line(x1,y1,x2,y2,c=""):
    return f'<path d="M{x1} {y1}L{x2} {y2}" class="ln {c}" marker-end="url(#{"ab" if "bad" in c else "a"})"/>'
def arrow(x1,y1,x2,y2,label="",c="",dy=-8):
    return line(x1,y1,x2,y2,c)+(T((x1+x2)/2,(y1+y2)/2+dy,label,"m "+c) if label else "")
def svg(h,body,kind=""):
    defs='<defs>'+"".join(f'<marker id="{i}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="{c}"/></marker>' for i,c in (("a","hd"),("ab","hdb")))+'</defs>'
    k=f' data-kind="{kind}"' if kind else ""
    return f'<svg viewBox="0 0 {W} {h}" role="img"{k}>{defs}{body}</svg>'

def sequence(actors,steps):
    """steps: (from, to, label, cls) or ('note', actor, text, cls)"""
    n=len(actors); bw=min(150,W//n-16)
    xs=[bw/2+4+i*(W-bw-8)/(n-1) for i in range(n)]
    y=76; body=""
    for s in steps:
        if s[0]=="note":
            _l = max(len(s[2][0]), len(s[2][1])) if isinstance(s[2], tuple) else len(s[2])
            w=max(150,_l*7+24); x=min(max(xs[s[1]]-w/2,2),W-w-2)
            body+=f'<rect x="{x}" y="{y-20}" width="{w}" height="30" rx="6" class="bx {s[3]}"/>'+T(x+w/2,y,s[2],"s"); y+=48
        else:
            a,b,l,c=s; d=8 if b>a else -8
            body+=T((xs[a]+xs[b])/2,y-8,l,"s "+c)+line(xs[a]+d/2,y,xs[b]-d/2,y,c); y+=44
    life="".join(f'<path d="M{x} 46L{x} {y-14}" class="life"/>' for x in xs)
    heads="".join(box(x-bw/2,6,bw,40,a,c="acc") for x,a in zip(xs,actors))
    return svg(y-6,life+heads+body,"seq")

def chain(items,h=84,c=""):
    n=len(items); gap=34; w=(W-4-gap*(n-1))/n; o=""
    for i,it in enumerate(items):
        x=2+i*(w+gap); o+=box(x,8,w,h,*it,c="acc" if i==n-1 else c)
        if i<n-1: o+=arrow(x+w+3,8+h/2,x+w+gap-3,8+h/2)
    return svg(h+16,o,"chain")

D={}  # file -> [(section id, svg, hinglish caption, english caption)]
def add(f,sec,s,hi,en): D.setdefault(f,[]).append((sec,s,hi,en))

# 01 roadmap
b=""
rows=[(("Request ka safar","Request journey"),["HTTP","Routing","Serialization"]),(("Checking","Checking"),["Auth","Validation","Middleware"]),(("Kaam ki layers","App layers"),["Controllers","Services","Database"]),(("Speed aur async","Speed & async"),["Caching","Task queues","Search"]),(("Production","Production"),["Errors, config","Observability","Shutdown, security"]),(("Scale aur ship","Scale & ship"),["Concurrency","Storage, realtime","Testing, DevOps"])]
for i,(name,cells) in enumerate(rows):
    y=6+i*62; b+=T(4,y+29,name,"b","start")
    for j,c in enumerate(cells): b+=box(160+j*175,y,165,46,c,c="acc" if i==0 else "")
    if i<5: b+=arrow(80,y+40,80,y+72)
add("roadmap.html","map",svg(372,b),"Course upar se neeche aise badhta hai.","How the course builds, top to bottom.")
# 02 mindset
b=box(4,128,216,80,"1. Story, philosophy",("yeh series","this series"))+box(232,72,216,136,"2. Implementation","Node.js, Go")+box(460,8,216,200,"3. Projects","production level",c="acc")
add("mindset.html","phases",svg(214,b),"Har phase pichle pe khada hai.","Each phase stands on the one before.")
# 03 backend
b=(box(4,20,140,62,"Browser",("tera device","your device"))+box(270,20,140,62,"DNS",("naam se IP","name to IP"))
 +arrow(146,38,266,38,("IP kya hai?","What is the IP?"))+arrow(268,66,148,66,"13.x.x.x",dy=17)
 +f'<rect x="150" y="150" width="526" height="150" rx="12" class="zone"/>'+T(662,172,"AWS EC2 instance","m","end")
 +f'<path d="M74 84L74 225L160 225" class="ln" marker-end="url(#a)"/>'+T(80,130,"HTTPS request","m","start")
 +box(164,192,130,66,"Firewall","22, 80, 443")+box(344,192,130,66,"Nginx","reverse proxy")+box(524,192,138,66,"Node app","localhost:3001",c="acc")
 +arrow(296,225,340,225)+arrow(476,225,520,225))
add("what-is-backend.html","trace",svg(306,b),"Pehle DNS se IP milta hai, phir request us machine ke andar teen darwazon se guzarti hai.","DNS gives the IP first; the request then passes three doors inside that machine.")
b=T(150,20,("Browser seedha DB se","Browser direct to DB"),"b")+T(520,20,("Backend ke through","Via Backend"),"b")
for i in range(4):
    y=40+i*42; b+=box(10,y,90,30,"user")+line(102,y+15,196,115,"bad")+box(350,y,80,30,"user")+line(432,y+15,468,115)
b+=box(200,84,100,62,"Database",("dab gaya","overloaded"),c="bad")+box(472,84,90,62,"Backend","pool")+box(598,84,78,62,"DB",c="acc")
for d in (-14,0,14): b+=line(564,115+d,595,115+d)
add("what-is-backend.html","no",svg(210,b),"Har user ka apna connection DB ko dubo deta hai. Backend thode se connections share karta hai.","One connection per user drowns the database; a backend shares a few.")
b=(T(4,24,("Frontend: code browser tak aata hai, wahan chalta hai","Frontend: code ships to browser and runs there"),"b","start")+box(4,36,150,52,"Server")+arrow(158,62,516,62,"HTML, CSS, JS (code)")+box(520,36,156,52,"Browser",("yahan run","runs here"),c="acc")
 +T(4,128,("Backend: code server pe rehta hai, result wapas aata hai","Backend: code stays on server, result returns"),"b","start")+box(4,140,150,70,"Browser")+arrow(158,158,516,158,"request")+arrow(518,192,160,192,"data (result)",dy=17)+box(520,140,156,70,"Server",("yahan run","runs here"),c="acc"))
add("what-is-backend.html","fe",svg(220,b),"Fark yeh hai ki code chalta kahan hai.","The difference is where the code runs.")
# 04 first principles
b=box(250,100,180,90,"Concepts","routing, auth, DB,","caching, errors",c="acc")
for x,y,n,s in ((10,16,"Node.js","Express"),(530,16,"Python","FastAPI"),(10,212,"Go","net/http"),(530,212,"Rust","Axum")):
    b+=box(x,y,140,60,n,s)+arrow(250 if x<300 else 430, 120 if y<100 else 170, 154 if x<300 else 526, y+44 if y<100 else y+16)
add("why-first-principles.html","what",svg(286,b),"Beech ka hissa ek baar seekho, bahar sirf syntax badalta hai.","Learn the centre once; only the syntax around it changes.")
# 05 http
b=box(4,112,120,60,"Client")+box(220,112,150,60,"Load balancer")+arrow(126,142,216,142,"request")
for i,n in enumerate(("Server A","Server B","Server C")):
    y=16+i*98; b+=box(510,y,166,60,n,("koi memory nahi","stateless (no memory)"),c="acc" if i==1 else "")+arrow(372,142,506,y+30)
b+=T(190,214,("request ke saath token, isliye","token travels with request, so"),"m")+T(190,232,("koi bhi server chalega","any server can handle it"),"m")
add("http.html","ideas",svg(278,b),"Statelessness ki wajah se scaling aasaan hai.","Statelessness is what makes scaling easy.")
add("http.html","cors",sequence(["Browser","API server"],[("note",0,"PUT + Authorization + JSON","acc"),(0,1,("OPTIONS: PUT aur yeh headers allowed?","OPTIONS: are PUT & these headers allowed?"),""),(1,0,"204 + Access-Control-Allow-* headers",""),("note",0,("browser check karta hai","browser checks headers"),""),(0,1,("PUT /users (asli request)","PUT /users (actual request)"),""),(1,0,"200 + Access-Control-Allow-Origin","")]),"Preflight: asli request se pehle ijazat.","Preflight asks permission before the real request.")
b=(box(4,40,130,60,"Client")+box(260,40,160,60,"Proxy","Nginx / LB")+box(546,40,130,60,"App server")+arrow(136,70,256,70)+arrow(422,70,542,70)
 +T(340,24,("proxy beech mein khada hai","proxy sits in the middle"),"m")+box(130,132,200,56,"502 Bad Gateway",("jawab aaya, par kharab","invalid upstream response"),c="bad")+box(360,132,200,56,"504 Gateway Timeout",("time pe jawab hi nahi","upstream timed out"),c="bad"))
add("http.html","status",svg(196,b),"502 aur 504 dono proxy deta hai, app nahi.","Both 502 and 504 come from the proxy, not the app.")
add("http.html","tls",sequence(["Client","Server"],[(0,1,"TCP handshake: SYN",""),(1,0,"SYN-ACK",""),(0,1,("ACK, phir TLS hello","ACK, then TLS hello"),""),(1,0,("certificate (server ki pehchaan)","certificate (server identity)"),""),("note",0,("certificate verify, keys tay","verify cert, agree on keys"),"acc"),(0,1,"encrypted HTTP request","")]),"Simplified flow: pehle connection, phir encryption, phir HTTP.","Simplified: connect, then encrypt, then speak HTTP.")
# 06 routing
b=(box(4,20,150,56,"GET",("method: kya","method: what"),c="acc")+box(4,96,150,56,"/api/books",("path: kahan","path: where"),c="acc")+box(250,58,160,56,"Router",("dono match karta","matches both"))
 +arrow(156,48,246,76)+arrow(156,124,246,96)+box(506,6,170,48,"listBooks()",c="acc")+box(506,62,170,48,"createBook()")+box(506,118,170,48,"getUser(id)")
 +arrow(412,76,502,30)+line(412,86,502,86,"dim")+line(412,96,502,142,"dim"))
add("routing.html","what",svg(174,b),"Method aur path ka jodaa ek handler chunta hai.","The method and path pair picks one handler.")
b=""
x=4
for part,w,sub,c in (("/api",90,"static",""),("/users",110,"collection",""),("/123",90,"user ID","acc"),("/posts",110,"collection",""),("/456",90,"post ID","acc"),("?page=2",150,"query","")):
    b+=box(x,10,w,46,part,c=c)+T(x+w/2,76,sub,"m"); x+=w+7
add("routing.html","nest",svg(84,b),"Ek URL ke hisse. Rang wale hisse badalte rehte hain.","Parts of a URL; the tinted parts vary.")
b=(box(20,20,300,36,("v1 chal raha hai","v1 running"))+box(230,84,300,36,("v2 chal raha hai","v2 running"),c="acc")+T(230,142,"v2 release","m")+T(320,14,("v1 band","v1 sunset"),"m")
 +T(275,74,"migration window","s")+arrow(530,102,660,102,("aage","forward")))
add("routing.html","ver",svg(152,b),"Dono versions kuch time saath chalte hain, taaki clients shift ho sakein.","Both versions overlap so clients can move.")
# 07 serialization
b=(box(4,10,190,66,"JavaScript object","client memory")+box(486,10,190,66,"Rust struct","server memory")
 +box(4,150,190,56,"JSON text",c="acc")+box(486,150,190,56,"JSON text",c="acc")
 +arrow(99,80,99,146)+T(108,118,"serialize","s","start")+arrow(581,146,581,80)+T(572,118,"deserialize","s","end")
 +arrow(198,178,482,178,"network")+T(340,204,"bytes, packets, bits","m"))
add("serialization.html","problem",svg(216,b),"Dono taraf apni language, beech mein ek common format.","Each side speaks its language; the middle is a shared format.")
b=""
for i,n in enumerate(("Application (HTTP, JSON)","Transport (TCP)","Network (IP)","Data link, physical (bits)")):
    y=8+i*52; c="acc" if i==0 else ""
    b+=box(4,y,240,40,n,c=c)+box(436,y,240,40,n,c=c)
b+=arrow(264,18,264,208)+arrow(416,208,416,18)+arrow(266,222,414,222)+T(340,244,"wire","m")+T(340,32,("tera focus","your focus"),"s")
add("serialization.html","osi",svg(250,b),"Data bhejte waqt neeche utarta hai, pahunch ke upar chadhta hai (simplified layers).","Data goes down on send and up on receipt (layers simplified).")
# 08 auth
b=f'<path d="M40 10L40 372" class="life"/>'
for i,(when,what,why) in enumerate((("Pre-industrial",("Bharosa","Trust"),("scale nahi hua","didn't scale")),("Medieval","Wax seal","forgery"),("Telegraph","Passphrase","static secret"),("1961","Password (CTSS)","plain text leak"),("1970s","Asymmetric crypto",("untrusted medium solve","solved untrusted medium")),("1990s","MFA, biometrics",("layers jode","added layers")),(("Aaj","Today"),"OAuth, JWT, WebAuthn",("cloud aur APIs","cloud & APIs")))):
    y=14+i*52; b+=f'<circle cx="40" cy="{y+18}" r="7" class="dotc"/>'+T(62,y+23,when,"m","start")+box(180,y,230,38,what,c="acc" if i==6 else "")+T(426,y+23,why,"s","start")
add("auth.html","history",svg(380,b),"Authentication ka safar ek nazar mein.","The history of authentication at a glance.")
add("auth.html","three",chain([("Header","algorithm"),("Payload","sub, iat, role"),("Signature",("secret se bana","signed with secret"))]),"JWT ke teen hisse, dot se jude hue.","The three dot-separated parts of a JWT.")
add("auth.html","types",sequence(["Browser","Server","Redis"],[(0,1,"login: email, password",""),(1,2,"session save",""),(1,0,"cookie: session ID",""),(0,1,("agli request + cookie","next request + cookie"),""),(1,2,("yeh session valid hai?","is this session valid?"),""),(2,1,("haan, user 42","yes, user 42"),""),(1,0,"200 data","")]),"Stateful: har request pe store se poochna padta hai.","Stateful: every request checks the store.")
add("auth.html","types",sequence(["Browser","Server A","Server B"],[(0,1,"login: email, password",""),(1,0,"signed JWT",""),(0,2,"request + Bearer JWT",""),("note",2,("secret se signature verify","verify signature with secret"),"acc"),(2,0,"200 data","")]),"Stateless: koi bhi server khud verify kar leta hai, store nahi chahiye.","Stateless: any server verifies alone; no store.")
add("auth.html","oauth",sequence([("Tu (browser)","You (browser)"),"Notes app","Google"],[(0,1,"Sign in with Google",""),(1,0,("Google pe redirect","redirect to Google"),""),(0,2,"login + Allow",""),(2,1,("authorization code (redirect se)","auth code (via redirect)"),""),(1,2,"code + client secret",""),(2,1,"access token + ID token",""),(1,2,("access token se notes maango","fetch notes with access token"),"")]),"Password sirf Google dekhta hai; app ko sirf tokens milte hain.","Only Google sees the password; the app gets tokens.")
b=""
for i,(u,r,p) in enumerate((("Asha","user","read"),("Ravi","moderator","read, write"),(("Tu","You"),"admin","read, write, dead zone"))):
    y=34+i*66; b+=box(4,y,140,46,u)+box(260,y,150,46,r,c="acc")+box(466,y,210,46,p)+arrow(146,y+23,256,y+23)+arrow(412,y+23,462,y+23)
b+=T(74,20,"User","b")+T(335,20,"Role","b")+T(571,20,"Permissions","b")
add("auth.html","authz",svg(220,b),"Permission user ko seedha nahi, role ke through milti hai.","Users get permissions through roles, not directly.")

for _f in sorted((ROOT/"tools"/"diag").glob("*.py")): exec(_f.read_text())

CSS="""
/* diagrams */
figure{margin:28px 0 34px}figure .art{overflow-x:auto;background:var(--soft);border:1px solid var(--line-strong);border-radius:10px;padding:16px 12px;box-shadow:inset 0 1px 0 var(--card-hi),0 1px 0 var(--card-lo),0 10px 22px -16px var(--card-sh)}
figure svg{display:block;width:100%;min-width:560px;height:auto}
figcaption{font:14px/1.5 var(--ui);color:var(--mut);margin-top:10px}
svg text{font:13px var(--ui);fill:var(--tx)}svg .b{font-weight:600}svg .m{fill:var(--mut);font-size:12.5px}svg .s{font-size:12.5px}svg text.bad{fill:var(--red-ink)}
svg .bx{fill:var(--card-2);stroke:var(--line-strong);stroke-width:1.5}svg .bx.acc{fill:var(--tint);stroke:var(--acc)}svg .bx.bad{fill:var(--red-bg);stroke:var(--red)}
svg .ln{stroke:var(--mut);stroke-width:1.5;fill:none}svg .ln.bad{stroke:var(--red)}svg .ln.dim{stroke:var(--line-strong)}
svg .hd{fill:var(--mut)}svg .hdb{fill:var(--red)}svg .dotc{fill:var(--acc)}
svg .life{stroke:var(--line-strong);stroke-width:1.5;stroke-dasharray:4 4;fill:none}svg .zone{fill:none;stroke:var(--mut);stroke-dasharray:6 5}
svg .flow-pkt{fill:var(--acc);pointer-events:none;opacity:0;transition:opacity .2s}svg.flow-on .flow-pkt{opacity:.94}svg .flow-pkt.bad{fill:var(--red)}
svg .fx-ring{fill:none;stroke:var(--acc);stroke-width:1.5;pointer-events:none;opacity:0;transform-box:fill-box;transform-origin:center}svg .fx-ring.bad{stroke:var(--red)}svg .fx-ring.pop{animation:fxRing .52s cubic-bezier(.22,1,.36,1) forwards}
@keyframes fxRing{0%{transform:scale(.75);opacity:.65}100%{transform:scale(2.6);opacity:0}}
"""
css=ROOT/"lesson.css"; s=css.read_text()
css.write_text(re.sub(r"\n/\* diagrams \*/.*?(?=\n/\* |\Z)","",s,flags=re.S).rstrip()+"\n"+CSS)
n=0
for f,items in D.items():
    p=ROOT/f; s=p.read_text()
    s=re.sub(r"\n<figure data-gen>.*?</figure>","",s,flags=re.S)
    by={}
    for sec,art,hi,en in items:
        n+=1
        art=art.replace('id="a"',f'id="a{n}"').replace('id="ab"',f'id="ab{n}"').replace("url(#a)",f"url(#a{n})").replace("url(#ab)",f"url(#ab{n})")
        art=art.replace('role="img"',f'role="img" aria-label="{esc(en)}"')
        by.setdefault(sec,"")
        by[sec]+=f'\n<figure data-gen><div class="art">{art}</div><figcaption><span class="hi">{hi}</span><span class="en">{en}</span></figcaption></figure>'
    for sec,figs in by.items():
        s,k=re.subn(rf'(<h2 id="{sec}">.*?</h2>)',lambda m:m[1]+figs,s,count=1,flags=re.S)
        assert k,(f,sec)
    p.write_text(s)
print(n,"diagrams placed")
