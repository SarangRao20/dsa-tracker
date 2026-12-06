add("openapi.html","contract",svg(198,
 T(4,18,("Bina contract: 3 copies out of sync","Without a contract: 3 copies out of sync"),"b","start")
 +box(4,28,150,48,"Backend","to -> column")
 +box(178,28,150,48,"Frontend","to -> column")
 +box(352,28,150,48,"Docs (stale)","still says 'to'",c="bad")
 +box(526,28,150,48,"New dev","400 error!",c="bad")
 +T(4,110,"OpenAPI single source of truth:","b","start")
 +box(4,122,190,56,"openapi.yaml / .json","contract across HTTP",c="acc")
 +arrow(198,150,248,150)
 +box(252,122,130,56,"Docs UI","Swagger / Scalar")
 +box(394,122,136,56,"Client types","openapi-ts")
 +box(542,122,134,56,"Server stubs","oapi-codegen")),
 "Ek OpenAPI spec file server, client, mocks aur interactive docs sab ko ek hi truth se baandh deti hai.",
 "One OpenAPI file keeps server interfaces, client types, mocks and interactive docs locked to one source of truth.")

add("openapi.html","pipeline",svg(192,
 box(4,24,140,56,"1. openapi.yaml","design first",c="acc")
 +arrow(146,52,176,52)
 +box(180,24,120,56,"2. Spectral","lint spec")
 +arrow(302,52,332,52)
 +box(336,24,150,56,"3. Prism + Client","mock + TS types")
 +arrow(488,52,518,52)
 +box(522,24,154,56,"4. oapi-codegen","Go server interfaces",c="acc")
 +box(140,116,400,56,"5. Schemathesis + Scalar / Redoc","contract tests + interactive docs",c="acc")),
 "Design-first pipeline: spec likho, lint karo, mock aur types banao, interface se server build karo, aur Schemathesis se verify karo.",
 "Design-first pipeline: write and lint the spec, generate mocks and client types, enforce server interfaces, and test with Schemathesis.")
