add("config.html","types",svg(206,
 box(4,8,216,80,"App settings","port, log level, timeouts,","connection pool size")
 +box(232,8,216,80,"DB &amp; external","host, password, Stripe,","Resend, Clerk API keys")
 +box(460,8,216,80,"Feature flags","A/B rollout, US vs India","new checkout toggle",c="acc")
 +box(118,110,216,80,"Security &amp; infra","JWT secret, session timeout,","GOMAXPROCS / CPU limits")
 +box(346,110,216,80,"Business rules","max order amount,","centralized limits")),
 "Config sirf secrets nahi hoti; yeh poori app ka DNA hai jo behaviour, flags aur limits control karti hai.",
 "Configuration is more than secrets; it is the app's DNA controlling behaviour, flags and limits.")

add("config.html","sources",svg(198,
 box(4,16,196,56,"1. Secret manager","Vault / AWS Parameter Store",c="acc")
 +box(4,82,196,50,"2. Config file","YAML / TOML / JSON")
 +box(4,142,196,50,"3. Env vars","OS env / .env in local")
 +arrow(204,44,286,94)+arrow(204,107,286,104)+arrow(204,167,286,114)
 +box(290,72,160,64,"Hybrid loader","priority merge",c="acc")
 +arrow(454,104,506,104,"validate")
 +box(510,72,166,64,"Startup config","Zod / validator",c="acc")),
 "Hybrid strategy: multiple sources priority se load hokar startup par validate hote hain.",
 "A hybrid strategy loads sources by priority and validates the combined config at startup.")

add("config.html","envs",svg(190,
 box(4,20,156,140,"Dev (local)","debug logs","pool = 10","speed + debug")
 +box(176,20,156,140,"Test (CI)","automated QA","ephemeral DB","fast checks")
 +box(348,20,156,140,"Staging","prod mirror","pool = 2 (cost)","pre-prod check")
 +box(520,20,156,140,"Production","info logs","pool = 50","reliability + security",c="acc")),
 "Code ek hi rehta hai; har environment apni priority ke hisaab se config badalta hai.",
 "The application code stays identical; each environment swaps configuration to match its priority.")
