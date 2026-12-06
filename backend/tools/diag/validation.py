add("validation.html","where",svg(262,
 box(190,4,300,44,"Client","JSON, query, path, headers")+arrow(340,50,340,70)
 +box(190,72,300,36,"Route matching")+arrow(340,110,340,130)
 +box(190,132,300,36,"Validation + transformation",c="acc")+arrow(340,170,340,188)
 +box(4,190,216,66,"Controller",("HTTP kaam","HTTP layer"))+box(232,190,216,66,"Service","business logic")+box(460,190,216,66,"Repository","database queries")
 +arrow(221,223,231,223)+arrow(449,223,459,223)),
 "Route match ke baad, business logic se pehle: yahi pipeline ki jagah hai.","The pipeline sits after route matching and before any business logic.")
add("validation.html","why",svg(190,
 T(4,20,("Bina validation","Without validation"),"b","start")+box(4,32,150,50,"name: 0")+box(262,32,150,50,"Controller, service")+box(520,32,156,50,"Database","500 error",c="bad")
 +arrow(157,57,259,57)+arrow(415,57,517,57)
 +T(4,114,("Validation ke saath","With validation"),"b","start")+box(4,126,150,50,"name: 0")+box(262,126,150,50,"Validation",c="acc")+box(520,126,156,50,"Client",("400 + wajah","400 + reason"))
 +arrow(157,151,259,151)+arrow(415,151,517,151)),
 "Wahi galat input: ek raste mein server error, doosre mein saaf 400.","The same bad input: a server error one way, a clear 400 the other.")
add("validation.html","transform",chain([("Query string",'page="2"'),("Cast",("string se number","string to number")),("Validate",("0 se 500","0 to 500")),("Service","page = 2")]),
 "Pehle type badlo, phir rules lagao.","Convert the type first, then apply the rules.")
add("validation.html","frontend",svg(182,
 box(4,10,190,60,"Web app","form validation (UX)")+box(4,112,190,60,"Postman, Insomnia",("koi UI check nahi","no UI check"))
 +box(330,62,160,58,"Backend","validation",c="acc")+box(540,62,136,58,"Database")
 +arrow(197,40,327,80)+arrow(197,142,327,104)+arrow(493,91,537,91)),
 "Har client backend ki validation se guzarta hai, frontend wali se nahi.","Every client passes backend validation; not every client has frontend checks.")
