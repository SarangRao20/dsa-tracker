window.BACKEND_HANDBOOK = {
  "roadmap-for-backend-from-first-principles": {
    summary: "Backend engineering is NOT just building CRUD APIs — it is about building reliable, scalable, fault-tolerant, maintainable, and efficient systems. Learning from a specific framework (Express, Spring Boot, Rails) creates blind spots when you switch languages. Mastering the underlying first principles lets you transfer 90% of your knowledge to any stack (Go, Python, Rust, Java) in days.",
    diagram: `<svg viewBox="0 0 760 150" class="w-full max-w-3xl h-auto" font-family="JetBrains Mono, monospace" font-size="11">
      <rect x="8" y="20" width="165" height="95" rx="6" fill="#1c1b1d" stroke="#4edea3"/>
      <text x="20" y="42" fill="#4edea3" font-weight="700">1. REQUEST PATH</text>
      <text x="20" y="62" fill="#e5e1e4">HTTP / TLS / CORS</text>
      <text x="20" y="78" fill="#c4c7c9">Routing &amp; Versioning</text>
      <text x="20" y="94" fill="#c4c7c9">Auth, Validation, Layers</text>
      <path d="M175 67 L195 67" stroke="#8e9193" stroke-width="1.5" marker-end="url(#arr)"/>
      <rect x="198" y="20" width="165" height="95" rx="6" fill="#1c1b1d" stroke="#444749"/>
      <text x="210" y="42" fill="#ffb95f" font-weight="700">2. DATA &amp; SPEED</text>
      <text x="210" y="62" fill="#e5e1e4">Postgres (ACID/MVCC)</text>
      <text x="210" y="78" fill="#c4c7c9">Redis Caching / TTL</text>
      <text x="210" y="94" fill="#c4c7c9">Elasticsearch &amp; S3</text>
      <path d="M365 67 L385 67" stroke="#8e9193" stroke-width="1.5"/>
      <rect x="388" y="20" width="170" height="95" rx="6" fill="#1c1b1d" stroke="#444749"/>
      <text x="400" y="42" fill="#ffb95f" font-weight="700">3. PROD RELIABILITY</text>
      <text x="400" y="62" fill="#e5e1e4">Task Queues &amp; DLQ</text>
      <text x="400" y="78" fill="#c4c7c9">Retries, Circuit Breaker</text>
      <text x="400" y="94" fill="#c4c7c9">Logs, Metrics, SIGTERM</text>
      <path d="M560 67 L580 67" stroke="#8e9193" stroke-width="1.5"/>
      <rect x="583" y="20" width="168" height="95" rx="6" fill="#1c1b1d" stroke="#4edea3"/>
      <text x="595" y="42" fill="#4edea3" font-weight="700">4. SCALE &amp; SHIP</text>
      <text x="595" y="62" fill="#e5e1e4">Security &amp; IO vs CPU</text>
      <text x="595" y="78" fill="#c4c7c9">SSE / WebSockets / Hooks</text>
      <text x="595" y="94" fill="#c4c7c9">12-Factor, OpenAPI, CI/CD</text>
    </svg>`,
    sections: [
      {
        heading: "1. Why Most Devs Struggle for Years",
        body: "Most engineers start from a college CRUD course or a framework tutorial (Express/Spring Boot) and learn production engineering through painful trial and error. When your company migrates from Ruby on Rails to Go for performance, framework-only knowledge breaks — first-principles knowledge transfers 100%.",
        bullets: [
          "Core Request Path: Network hops (Browser -> Firewalls -> AWS Server), HTTP raw messages, Headers (Request/Representational/General/Security), CORS Preflight, HTTP/1.1 vs 2 vs 3, Compression (gzip/br), Routing (static/dynamic/nested/wildcard/regex/versioning), Serialization, AuthN/AuthZ, Validations, Layered Architecture.",
          "Data & Performance: Postgres internals (B-Tree, ACID, MVCC, Pooling), Caching (ETag, Redis, Stampede), Task Queues, Full-Text Search (Elasticsearch), Object Storage (S3 Multipart/Presigned).",
          "Reliability & Scale: Fault tolerance, Config management, Observability (Logs/Metrics/Traces), Graceful Shutdown (SIGTERM), Security, Horizontal vs Vertical scaling, IO vs CPU concurrency, Real-Time (SSE/WebSockets).",
          "Engineering Craft & Shipping: Testing (Unit, Integration, E2E, Load, Security, Cyclomatic Complexity, Maintainability Index), 12-Factor App, OpenAPI 3.0/3.1 & API-First, Webhooks (HMAC, ngrok), DevOps (Docker, K8s, Blue-Green/Rolling)."
        ]
      }
    ],
    gotcha: "Don't jump straight to Kubernetes and microservices before mastering HTTP, Postgres indexing, caching, and monolith layering."
  },
  "walk-the-path-of-a-true-backend-engineer": {
    summary: "Frameworks (Express, FastAPI, Spring Boot) change every few years, but the underlying problems — sockets, HTTP, SQL, locks, caching, queues — never change.",
    sections: [
      {
        heading: "1. How to Study Backend Engineering",
        bullets: [
          "Always ask 'Why does this exist?' and 'What breaks if I remove it?' before picking a tool.",
          "Understand the collaboration between machines (Client <-> Load Balancer <-> App Server <-> Cache <-> DB <-> Queue).",
          "Once you know the internals, picking up Go, Python, Node, or Java takes days instead of months."
        ]
      }
    ],
    gotcha: "Knowing framework decorators without understanding HTTP status codes, transactions, or connection pools leaves you stuck the moment production breaks."
  },
  "what-is-a-backend-how-servers-work": {
    summary: "A backend is simply a long-running process on a machine listening on an open TCP port (like 80 or 443) over the internet. Unlike scripts that run and exit, a backend stays alive 24/7 to accept client connections, enforce business rules, talk to databases, and return responses.",
    sections: [
      {
        heading: "1. What Happens When a Client Connects?",
        body: "When Chrome or a mobile app hits your backend, it isn't magic — it's OS-level networking. Your backend process binds to a port and waits on a socket. The client resolves your domain via DNS to an IP address, completes a TCP 3-way handshake (SYN -> SYN-ACK -> ACK), optionally negotiates TLS (HTTPS), and sends bytes.",
        bullets: [
          "Port 80 (HTTP) and Port 443 (HTTPS) are standard; internally your app might listen on 3000 or 8000 behind a reverse proxy (Nginx/ALB).",
          "A 'Server' is called a server because it serves: static files (HTML/JS/images), dynamic JSON/HTML, or real-time streams (WebSockets/gRPC).",
          "Localhost (127.0.0.1) is the exact same OS socket mechanism as a cloud VM in AWS/GCP — just bound to the loopback interface."
        ]
      },
      {
        heading: "2. Why Not Put Everything in the Frontend?",
        body: "Three non-negotiable reasons force logic onto a backend:",
        bullets: [
          "Trust & Security: Anything shipped to the browser/app can be inspected, modified, or bypassed with curl/Postman. Secret keys, pricing, and auth checks MUST live on the backend.",
          "Shared State & Persistence: Users need data to persist across devices and sessions via a central database.",
          "Heavy Compute & Integrations: Sending emails, charging Stripe, or querying 10M rows cannot run safely or fast on a user's phone."
        ]
      }
    ],
    gotcha: "Never trust client-side validation, hidden form fields, or prices sent from the frontend. Always re-derive authority and totals on the server."
  },
  "benefits-of-first-principles": {
    summary: "When you join a new company and get dropped into an unfamiliar codebase (maybe even in a language you've never used), first-principles knowledge is your GPS.",
    sections: [
      {
        heading: "1. Navigating Any Unfamiliar Codebase",
        bullets: [
          "Start at the entry point (Port/Router) -> trace Middleware -> Controller -> Validation -> Service -> Repository/DB.",
          "Because every production backend solves the same problems (routing, auth, validation, DB, logging), you can locate any bug in minutes without knowing the framework syntax beforehand."
        ]
      }
    ],
    gotcha: "Never read a large backend codebase top-to-bottom like a novel — trace one API request from route to DB query."
  },
  "understanding-http-for-backend-engineers": {
    summary: "HTTP is a stateless request-response protocol built on top of TCP (chosen over UDP because HTTP cannot afford lost packets). Statelessness means the server keeps zero memory of past interactions — each request carries all needed context, making it easy to distribute across multiple servers.",
    diagram: `<svg viewBox="0 0 740 155" class="w-full max-w-3xl h-auto" font-family="JetBrains Mono, monospace" font-size="11">
      <rect x="12" y="25" width="130" height="90" rx="6" fill="#1c1b1d" stroke="#4edea3"/>
      <text x="35" y="62" fill="#e5e1e4" font-weight="700">BROWSER</text>
      <text x="25" y="80" fill="#c4c7c9">example.com</text>
      <path d="M145 45 L585 45" stroke="#ffb95f" stroke-width="1.5"/>
      <text x="195" y="38" fill="#ffb95f">1. Preflight OPTIONS (no req/res body)</text>
      <path d="M585 68 L145 68" stroke="#4edea3" stroke-width="1.5"/>
      <text x="195" y="62" fill="#4edea3">2. 204 No Content (Allow-Origin/Methods)</text>
      <path d="M145 95 L585 95" stroke="#e5e1e4" stroke-width="1.5"/>
      <text x="195" y="89" fill="#e5e1e4">3. Actual PUT/DELETE/POST + Auth + JSON</text>
      <rect x="590" y="25" width="135" height="90" rx="6" fill="#1c1b1d" stroke="#444749"/>
      <text x="615" y="62" fill="#e5e1e4" font-weight="700">BACKEND</text>
      <text x="600" y="80" fill="#c4c7c9">api.example.com</text>
    </svg>`,
    sections: [
      {
        heading: "1. The 4 Header Categories",
        bullets: [
          "Request Headers: User-Agent, Authorization, Cookie, Accept.",
          "General Headers: Date, Cache-Control, Connection (Keep-Alive vs close).",
          "Representation Headers: Content-Type, Content-Length, Content-Encoding (gzip, br), ETag.",
          "Security Headers: Strict-Transport-Security (HSTS), Content-Security-Policy (CSP), X-Frame-Options, X-Content-Type-Options, Set-Cookie."
        ],
        code: `POST /api/v1/orders HTTP/1.1\nHost: api.example.com\nAuthorization: Bearer eyJhbGci...\nAccept: application/json\nAccept-Encoding: gzip, br\nContent-Type: application/json\nConnection: keep-alive\n\n{"itemId": 42, "qty": 2}`
      },
      {
        heading: "2. Idempotent vs Non-Idempotent & CORS Preflight Conditions",
        bullets: [
          "Idempotent Methods: GET, PUT, DELETE (calling N times leaves server state identical). Non-Idempotent: POST, PATCH (calling twice can create 2 resources or different results).",
          "Exact 3 Conditions for a CORS Preflight (OPTIONS) Request: (1) Method is NOT GET, POST, or HEAD (e.g. PUT, DELETE); OR (2) Request includes non-simple headers (Authorization, X-Custom-Header); OR (3) Content-Type is anything other than application/x-www-form-urlencoded, multipart/form-data, or text/plain.",
          "Pro Tool: Use BurpSuite to intercept and visualize raw HTTP methods, headers, and payloads."
        ]
      },
      {
        heading: "3. Complete Status Code Map & Large Payloads",
        bullets: [
          "2xx: 200 OK, 201 Created, 204 No Content (CORS preflight & DELETE).",
          "3xx: 301 Moved Permanently, 302 Temporary Redirect, 304 Not Modified (ETag/Cache-Control hit).",
          "4xx: 400 Bad Request, 401 Unauthorized, 403 Forbidden (auth'd but refused), 404 Not Found, 405 Method Not Allowed, 409 Conflict (duplicate folder/resource), 429 Too Many Requests (Rate Limiting).",
          "5xx: 500 Internal Error, 501 Not Implemented, 502 Bad Gateway (from Proxy/Load Balancer), 503 Unavailable, 504 Gateway Timeout.",
          "Large Data & Security: Multipart requests use a boundary delimiter for file chunks; Streaming uses Content-Type: text/event-stream; HTTPS = HTTP + TLS (modern replacement for outdated SSL)."
        ]
      }
    ],
    gotcha: "401 Unauthorized means Unauthenticated (missing/invalid token); 403 Forbidden means Unauthorized (logged in, but no permission)."
  },
  "routing-static-dynamic-query-versioning": {
    summary: "Routing is the dispatch table of your backend: it inspects the HTTP Method + URL Path and routes the request to the matching handler function.",
    sections: [
      {
        heading: "1. Static vs Dynamic vs Query Parameters",
        bullets: [
          "Static Routes (/api/books): Fixed path, always maps to the same collection/action.",
          "Dynamic Path Params (/api/books/:id): Identifies a specific resource. Extract :id to look up a single row.",
          "Query Params (/api/books?genre=sci-fi&page=2&limit=20): Optional modifiers for filtering, sorting, searching, and pagination."
        ]
      },
      {
        heading: "2. Route Versioning (/v1 vs /v2)",
        body: "Once mobile apps or external clients consume your API, you cannot just rename response fields without breaking old app versions. Prefix routes with /api/v1/... so you can launch /api/v2/... side-by-side while old clients migrate gracefully."
      }
    ],
    gotcha: "Route registration order matters in most routers: always define static routes (/books/featured) BEFORE dynamic wildcard routes (/books/:id), otherwise 'featured' is treated as an :id."
  },
  "serialization-and-deserialization": {
    summary: "In-memory objects (Python dicts, JS objects, Java classes) cannot travel over network cables. Serialization converts memory structures into a standard byte/text format (JSON, Protobuf); Deserialization reconstructs them on the receiving side.",
    sections: [
      {
        heading: "1. JSON vs Binary Formats (Protobuf / MessagePack)",
        bullets: [
          "JSON: Human-readable, language-agnostic, great for browser/public REST APIs. Downside: repeats key names on every object and is slower to parse at high throughput.",
          "Protobuf (gRPC): Uses a strict .proto schema to encode fields as compact binary tags. 3-10x smaller and faster — ideal for internal service-to-service communication."
        ]
      },
      {
        heading: "2. Mental Model Across the Wire",
        body: "Client serializes object -> UTF-8 bytes -> TCP packets -> Server deserializes bytes -> validates schema -> runs business logic -> serializes response -> Client deserializes."
      }
    ],
    gotcha: "Never send raw DB models directly to JSON serialization — you risk leaking sensitive columns (password_hash, internal_notes) and hitting circular-reference crashes."
  },
  "authentication-and-authorization": {
    summary: "Authentication (AuthN) proves 'Who are you?'; Authorization (AuthZ) proves 'What can you do?'. Choosing between Stateful Sessions, Stateless JWTs, API Keys, and OAuth 2.0 / OIDC depends on whether you're serving web browsers, mobile APIs, or third-party integrations.",
    diagram: `<svg viewBox="0 0 740 155" class="w-full max-w-3xl h-auto" font-family="JetBrains Mono, monospace" font-size="11">
      <rect x="12" y="15" width="335" height="125" rx="6" fill="#1c1b1d" stroke="#4edea3"/>
      <text x="25" y="36" fill="#4edea3" font-weight="700">STATEFUL (Web + HttpOnly Cookie)</text>
      <text x="25" y="56" fill="#e5e1e4">1. Login -&gt; Server stores sessionId in Redis</text>
      <text x="25" y="74" fill="#c4c7c9">2. Browser gets Set-Cookie (HttpOnly)</text>
      <text x="25" y="92" fill="#c4c7c9">3. Every req checks Redis -&gt; instant logout</text>
      <text x="25" y="116" fill="#ffb95f">Cons: Redis lookup latency + replication</text>
      <rect x="375" y="15" width="350" height="125" rx="6" fill="#1c1b1d" stroke="#ffb95f"/>
      <text x="388" y="36" fill="#ffb95f" font-weight="700">STATELESS (APIs / Mobile + JWT)</text>
      <text x="388" y="56" fill="#e5e1e4">1. Login -&gt; Server signs Header.Payload.Sig</text>
      <text x="388" y="74" fill="#c4c7c9">2. Client sends Authorization: Bearer &lt;jwt&gt;</text>
      <text x="388" y="92" fill="#c4c7c9">3. Server verifies sig locally (no DB hit)</text>
      <text x="388" y="116" fill="#ffb4ab">Hybrid: Short-lived JWT + Blacklist in Redis</text>
    </svg>`,
    sections: [
      {
        heading: "1. All 4 Authentication Models",
        bullets: [
          "Stateful (Web): Server stores random sessionId in Redis and sets an HttpOnly cookie (JS cannot read it). Pros: centralized control, instant logout/revocation. Cons: Redis dependency & distributed latency.",
          "Stateless (APIs & Mobile): Signed Base64 JWT (Header: algo/type, Payload: sub/iat/exp, Signature: secret key). Pros: zero DB lookup, portable. Cons: hard to revoke before expiry (solve with Hybrid Blacklist + short expiry).",
          "API Key Based (Server-to-Server): Easy to generate, machine-to-machine programmatic access, scoped permissions + expiry.",
          "OAuth 2.0 & OIDC (Third-Party Integrations): Born in 2007 (Google/Twitter) for Delegation — share scoped tokens instead of passwords!"
        ]
      },
      {
        heading: "2. OAuth 2.0 Flows & OpenID Connect (OIDC)",
        bullets: [
          "Authorization Code Flow -> Server-side apps.",
          "Implicit Flow -> Browser-based apps (legacy).",
          "Client Credentials Flow -> Machine-to-Machine interaction.",
          "Device Code Flow -> Limited-input devices (Smart TVs).",
          "OIDC (2014): OAuth 2.0 only handled Authorization, not Authentication. OIDC extended OAuth 2.0 by adding an ID Token (JWT containing userId, login time, issuer)."
        ]
      },
      {
        heading: "3. Critical Security Defenses: Generic Errors & Timing Attacks",
        bullets: [
          "Generic Auth Errors: NEVER return 'User not found' vs 'Incorrect password' — that tells attackers which usernames exist! Always return generic 'Authentication failed'.",
          "Timing Attacks: Checking password hash (bcrypt/Argon2) takes ~100ms, while 'user not found' returns in 1ms. Attackers measure response time to enumerate valid usernames! Defend with constant-time comparison and dummy password hashing when the user doesn't exist.",
          "AuthZ (RBAC + Ownership): Always verify resource ownership (IDOR prevention) on every query."
        ]
      }
    ],
    gotcha: "JWT payloads are Base64-encoded, NOT encrypted. Anyone can decode them with atob() — never put secrets or PII inside a JWT payload."
  },
  "validations-and-transformations": {
    summary: "Data integrity and security start at the API boundary. Validations reject bad data early; Transformations normalize messy client inputs before business logic touches them.",
    sections: [
      {
        heading: "1. Syntactic vs Semantic Validation",
        bullets: [
          "Syntactic (Shape/Format): Is email a valid regex? Is age an integer between 18 and 120? Is name 5–100 chars? Handled cleanly in a schema layer (Pydantic, Zod, Joi).",
          "Semantic (Business Rules): Does this coupon code exist? Is it expired? Does the user have enough wallet balance? Handled in the Service layer."
        ]
      },
      {
        heading: "2. Input Transformation / Normalization",
        body: "Normalize inputs in the validation layer before saving: trim whitespace (' alice@gmail.com ' -> 'alice@gmail.com'), lowercase emails, normalize phone numbers with country codes, and strip unknown extra fields (mass-assignment protection)."
      }
    ],
    gotcha: "Allowing unknown JSON fields to pass straight into ORM .update(req.body) lets attackers overwrite protected columns like isAdmin=true or balance=99999."
  },
  "controllers-services-repositories-middlewares": {
    summary: "Clean layered architecture separates HTTP transport from business rules and database SQL so your codebase stays maintainable and testable at scale.",
    diagram: `<svg viewBox="0 0 740 110" class="w-full max-w-3xl h-auto" font-family="JetBrains Mono, monospace" font-size="11">
      <rect x="10" y="25" width="115" height="55" rx="6" fill="#1c1b1d" stroke="#4edea3"/><text x="26" y="57" fill="#4edea3">Middleware</text>
      <path d="M125 52 L148 52" stroke="#8e9193" stroke-width="1.5"/>
      <rect x="150" y="25" width="115" height="55" rx="6" fill="#1c1b1d" stroke="#444749"/><text x="168" y="57" fill="#e5e1e4">Controller</text>
      <path d="M265 52 L288 52" stroke="#8e9193" stroke-width="1.5"/>
      <rect x="290" y="25" width="115" height="55" rx="6" fill="#1c1b1d" stroke="#ffb95f"/><text x="318" y="57" fill="#ffb95f">Service</text>
      <path d="M405 52 L428 52" stroke="#8e9193" stroke-width="1.5"/>
      <rect x="430" y="25" width="125" height="55" rx="6" fill="#1c1b1d" stroke="#444749"/><text x="450" y="57" fill="#e5e1e4">Repository</text>
      <path d="M555 52 L578 52" stroke="#8e9193" stroke-width="1.5"/>
      <rect x="580" y="25" width="140" height="55" rx="6" fill="#1c1b1d" stroke="#4edea3"/><text x="615" y="57" fill="#4edea3">Postgres</text>
    </svg>`,
    sections: [
      {
        heading: "1. The 4 Layers + Request Context",
        bullets: [
          "Middleware: Runs before/after handlers for cross-cutting concerns — request logging, correlation IDs, CORS, rate limiting, auth verification.",
          "Controller: Translates HTTP (extracts params/body, calls Service, maps result/errors to HTTP status codes). Zero business logic!",
          "Service: Pure business logic (calculations, workflows, orchestrating multiple repositories). Framework-agnostic.",
          "Repository: Encapsulates all DB queries/SQL. Swapping Postgres or changing table schemas stays isolated here.",
          "Request Context: Carries requestId, userId, and deadline/cancellation signal down through the call stack."
        ]
      }
    ],
    gotcha: "Putting SQL inside Controllers or HTTP status codes inside Services couples your entire app to HTTP and makes background jobs unable to reuse business logic."
  },
  "complete-rest-api-design": {
    summary: "Great REST APIs are predictable, resource-oriented, paginated, and safe under network retries.",
    sections: [
      {
        heading: "1. Resource Naming & Hierarchy",
        bullets: [
          "Use plural nouns for resources: GET /users/42/orders instead of POST /getUserOrders.",
          "Keep nesting shallow (max 2 levels). Use query filters for deeper relations."
        ]
      },
      {
        heading: "2. Pagination: Offset vs Cursor",
        bullets: [
          "Offset (?page=3&limit=20): Simple SQL OFFSET/LIMIT. Breaks on live feeds (new inserts shift rows -> duplicates) and gets slow at deep pages (OFFSET 100000 scans and discards 100k rows).",
          "Cursor (?cursor=eyJpZCI6MTAwfQ&limit=20): Uses WHERE id < last_seen_id LIMIT 20. O(log N) index seek, zero duplicates on live feeds — standard for infinite scroll."
        ]
      },
      {
        heading: "3. Idempotency Keys for Safe Retries",
        body: "On mobile networks, a client might send POST /payments, succeed on the server, but lose Wi-Fi before receiving the 200 OK. When the client retries, an Idempotency-Key header lets the server return the cached first response instead of charging the card twice."
      }
    ],
    gotcha: "Never return unbounded lists from GET endpoints. Always enforce a default and max page limit (e.g., max 100)."
  },
  "mastering-databases-with-postgres": {
    summary: "Postgres is the workhorse of backend persistence. Understanding indexes, ACID, MVCC, locks, and connection pooling separates junior CRUD devs from senior backend engineers.",
    sections: [
      {
        heading: "1. Indexes & Query Planning (B-Tree)",
        body: "Without an index, WHERE email = 'x' performs a Sequential Scan — reading every row on disk O(N). A B-Tree index keeps sorted pointers in a balanced tree for O(log N) lookups.",
        code: `EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 42 AND status = 'PAID';\n-- Look for: Index Scan vs Seq Scan, actual time, and rows scanned.`
      },
      {
        heading: "2. ACID, Isolation Levels & MVCC",
        bullets: [
          "Atomicity (all or nothing via WAL), Consistency (constraints), Isolation (concurrent txns don't corrupt each other), Durability (survives crash).",
          "MVCC (Multi-Version Concurrency Control): Readers don't block writers and writers don't block readers — Postgres keeps row snapshots per transaction ID.",
          "Isolation Levels: Read Committed (Postgres default) prevents dirty reads; Repeatable Read prevents non-repeatable reads; Serializable prevents phantom/skew anomalies."
        ]
      },
      {
        heading: "3. Connection Pooling (PgBouncer)",
        body: "Every raw Postgres connection spawns an OS process (~5–10MB RAM). 2,000 serverless/app workers opening direct connections will crash Postgres. A Connection Pooler (PgBouncer) multiplexes thousands of app requests onto ~20–50 persistent DB connections."
      }
    ],
    gotcha: "Indexes speed up reads but slow down writes (every INSERT/UPDATE must update all indexes). Never blindly index every column; always index foreign keys and hot WHERE/ORDER BY columns."
  },
  "caching-internals-and-patterns": {
    summary: "Caching stores frequently read or expensive-to-compute data in fast RAM (Redis/Memcached) to drop latency from ~50ms (disk/DB) to ~1ms and shield your database from traffic spikes.",
    sections: [
      {
        heading: "1. Core Caching Patterns",
        bullets: [
          "Cache-Aside (Lazy Loading): App checks Redis -> Hit? Return. Miss? Query DB -> Write to Redis with TTL -> Return.",
          "Write-Through: App writes to Cache and DB synchronously. Always fresh, higher write latency.",
          "Write-Behind (Write-Back): App writes to Cache immediately and flushes to DB asynchronously. Fast writes, risk of data loss if cache crashes."
        ]
      },
      {
        heading: "2. Eviction Policies & Stampede Protection",
        bullets: [
          "Always set a TTL (Time-To-Live) and an eviction policy (LRU = Least Recently Used, LFU = Least Frequently Used).",
          "Cache Stampede (Thundering Herd): When a hot key expires, 1,000 concurrent requests miss Redis and hammer the DB simultaneously. Fix with a distributed mutex lock or background refresh before expiry."
        ]
      }
    ],
    gotcha: "Two hardest things in CS: cache invalidation and naming things. Never store mutable shared state in local server RAM when running multiple backend instances — externalize it to Redis."
  },
  "task-queues-and-background-jobs": {
    summary: "A background job is any work executed outside the HTTP request-response cycle so the user gets an instant response while heavy/flaky work runs reliably in workers.",
    diagram: `<svg viewBox="0 0 740 115" class="w-full max-w-3xl h-auto" font-family="JetBrains Mono, monospace" font-size="11">
      <rect x="10" y="25" width="115" height="55" rx="6" fill="#1c1b1d" stroke="#4edea3"/><text x="32" y="57" fill="#e5e1e4">API (202)</text>
      <path d="M125 52 L160 52" stroke="#8e9193" stroke-width="1.5"/>
      <rect x="162" y="25" width="150" height="55" rx="6" fill="#1c1b1d" stroke="#ffb95f"/><text x="180" y="50" fill="#ffb95f">Queue (Redis/SQS)</text><text x="180" y="66" fill="#c4c7c9">at-least-once</text>
      <path d="M312 52 L350 52" stroke="#8e9193" stroke-width="1.5"/>
      <rect x="352" y="25" width="150" height="55" rx="6" fill="#1c1b1d" stroke="#4edea3"/><text x="372" y="50" fill="#4edea3">Worker Pool</text><text x="372" y="66" fill="#c4c7c9">backoff + jitter</text>
      <path d="M502 52 L540 52" stroke="#ffb4ab" stroke-width="1.5"/>
      <rect x="542" y="25" width="180" height="55" rx="6" fill="#1c1b1d" stroke="#ffb4ab"/><text x="562" y="50" fill="#ffb4ab">Dead Letter Queue</text><text x="562" y="66" fill="#c4c7c9">after N retries</text>
    </svg>`,
    sections: [
      {
        heading: "1. Why & How Queues Work",
        body: "Sending welcome emails, generating invoices, transcoding video, or calling slow webhooks inside an HTTP handler ties up server connections. Instead: API pushes a JSON job payload onto a queue (Redis/BullMQ, Celery, SQS, RabbitMQ) and returns 202 Accepted."
      },
      {
        heading: "2. Retries, Backoff & Dead Letter Queues (DLQ)",
        bullets: [
          "Workers pull jobs, execute them, and ACK on success.",
          "On failure, retry with Exponential Backoff + Jitter (e.g., 1s, 2s, 4s, 8s) so you don't DDoS a struggling downstream service.",
          "After N failed attempts, move the 'poison pill' job to a Dead Letter Queue (DLQ) for inspection/alerting instead of blocking the main queue forever."
        ]
      }
    ],
    gotcha: "Queues guarantee at-least-once delivery, meaning a job CAN run twice. Make every job handler idempotent (check if email/invoice was already sent before sending)."
  },
  "full-text-search-using-elasticsearch": {
    summary: "SQL LIKE '%iphone%' cannot use normal B-Tree indexes and degrades into slow full-table scans as your catalog grows. Search engines like Elasticsearch solve this using Inverted Indexes.",
    sections: [
      {
        heading: "1. How an Inverted Index Works",
        body: "Instead of mapping Document -> Words, an Inverted Index maps Word (Token) -> List of Document IDs containing it (just like the index at the back of a textbook).",
        bullets: [
          "Analyzers run on text at index time: Tokenize -> Lowercase -> Remove stop words ('the', 'is') -> Stemming ('running' -> 'run').",
          "Supports typo tolerance (fuzzy edit distance), synonyms, autocomplete, and BM25 relevance ranking."
        ]
      }
    ],
    gotcha: "Elasticsearch is eventually consistent and not built for ACID transactions. Always keep Postgres as your primary source of truth and sync changes to ES via queues or CDC."
  },
  "error-handling-fault-tolerant-systems": {
    summary: "In distributed systems, failures are normal — DBs blip, networks drop packets, third-party APIs hang. Fault tolerance ensures one failing dependency doesn't cascade and take down your entire backend.",
    sections: [
      {
        heading: "1. Operational vs Programmer Errors",
        bullets: [
          "Operational Errors: Expected runtime failures (invalid input, network timeout, DB connection drop). Handle gracefully, log, and return clean 4xx/5xx.",
          "Programmer Bugs: Undefined/null dereference, syntax/type bugs. Crash fast, restart via supervisor, and page the engineer."
        ]
      },
      {
        heading: "2. Timeouts, Retries + Jitter & Circuit Breakers",
        bullets: [
          "Timeouts: NEVER make an HTTP/DB call without a timeout. Hanging requests exhaust thread/connection pools.",
          "Circuit Breaker: If a downstream API fails 50% of requests over 10s, 'trip open' the circuit and fail fast for 30s instead of piling up timeouts."
        ]
      }
    ],
    gotcha: "Never return raw stack traces or SQL error messages to clients in production — log the full trace internally with a requestId and return a safe error message."
  },
  "production-grade-configuration-management": {
    summary: "Configuration is your app's DNA — it controls how the exact same codebase behaves across local dev, staging, and production without changing a single line of code.",
    sections: [
      {
        heading: "1. Rules of Prod Config",
        bullets: [
          "Never hardcode secrets, DB URLs, or API keys in code or commit .env files to Git.",
          "Inject config via Environment Variables or Secret Managers (AWS Secrets Manager / Vault).",
          "Fail Fast at Startup: Validate all required env vars when the process boots — crash immediately if DATABASE_URL or JWT_SECRET is missing rather than failing at 3 AM when a user hits an endpoint.",
          "Feature Flags: Decouple deploying code from releasing a feature so you can toggle broken features off in 1 second without redeploying."
        ]
      }
    ],
    gotcha: "Never write fallback secrets like process.env.JWT_SECRET || 'secret123' in production code — if the env var is missing, attackers can forge admin JWTs."
  },
  "logging-monitoring-and-observability": {
    summary: "Logging records discrete events, Monitoring tracks aggregate health metrics & alerts, and Observability lets you debug unknown unknowns across distributed services.",
    sections: [
      {
        heading: "1. The Three Pillars",
        bullets: [
          "Structured Logs (JSON): Write JSON to stdout with timestamp, level (INFO/WARN/ERROR), message, and correlationId/requestId so log aggregators (ELK/Datadog/Loki) can filter instantly.",
          "Metrics (Prometheus/Grafana): Track RED metrics — Rate (req/s), Errors (5xx %), Duration (p50, p95, p99 latency). Averages hide tail latency!",
          "Distributed Tracing (OpenTelemetry): Propagates a traceId across API Gateway -> Auth Service -> Order Service -> Postgres so you see exactly which hop took 900ms."
        ]
      }
    ],
    gotcha: "Never log passwords, tokens, credit cards, or PII. Also avoid putting unbounded values (like userId) into metric labels — it causes cardinality explosions in Prometheus."
  },
  "graceful-shutdown": {
    summary: "When deploying new code or scaling down containers, killing your server abruptly mid-request corrupts payments and drops users. Graceful shutdown drains active work cleanly.",
    sections: [
      {
        heading: "1. OS Signals & The Shutdown Sequence",
        body: "Kubernetes/Docker/PM2 sends SIGTERM before a deployment (Ctrl+C sends SIGINT). If your app ignores SIGTERM, after ~30s the OS sends SIGKILL (instant uncatchable death).",
        bullets: [
          "1. Listen for SIGTERM.",
          "2. Stop accepting new HTTP connections (and fail /readyz healthchecks so the Load Balancer stops routing traffic).",
          "3. Wait for all in-flight HTTP requests and DB transactions to finish.",
          "4. Close DB connection pools, Redis clients, and flush log buffers, then exit(0)."
        ]
      }
    ],
    gotcha: "Never leave uncommitted DB transactions hanging during shutdown — rollback or complete them cleanly before closing the pool."
  },
  "backend-security-everything-you-need": {
    summary: "Security cannot be bolted on at the end. A single missed authorization check or SQL injection can leak your entire database.",
    sections: [
      {
        heading: "1. Top Backend Vulnerabilities & Defenses",
        bullets: [
          "SQL Injection: NEVER concatenate user strings into SQL. Always use parameterized queries / prepared statements.",
          "Password Storage: NEVER store plaintext or fast MD5/SHA256 hashes (vulnerable to rainbow tables). Use Argon2 or bcrypt with per-user salt.",
          "Broken Access Control (IDOR): Always verify resource ownership on every endpoint, not just authentication.",
          "CORS & Headers: Restrict Access-Control-Allow-Origin to your trusted frontend domains; set Helmet/security headers, HTTPS-only cookies, and rate limiting on auth endpoints."
        ]
      }
    ],
    gotcha: "Testing only the 'happy path' (User A accesses User A's data) misses IDOR bugs. Always write negative security tests (User A tries to read/delete User B's data)."
  },
  "backend-scaling-performance-part-1": {
    summary: "Before adding more servers, measure where time is actually spent: DB queries, network round-trips, serialization, or CPU. Scaling starts with removing single-node bottlenecks.",
    sections: [
      {
        heading: "1. Vertical Scaling & Identifying Bottlenecks",
        bullets: [
          "Profile first: 80% of slow APIs are N+1 SQL queries, missing indexes, or synchronous external API calls — not CPU limits.",
          "Vertical Scaling (more CPU/RAM): Zero code changes needed, great up to a point, but hits hardware limits and leaves a Single Point of Failure.",
          "Compression (gzip/brotli), DB connection pooling, and pagination often give 5–10x throughput before you ever need multiple servers."
        ]
      }
    ],
    gotcha: "Adding 10 app servers to fix an unindexed Postgres query only makes your database crash 10x faster."
  },
  "backend-scaling-and-performance-engineering": {
    summary: "Scaling is handling 10x–100x traffic without latency spikes or crashes by eliminating single-machine bottlenecks.",
    sections: [
      {
        heading: "1. Vertical vs Horizontal Scaling",
        bullets: [
          "Vertical (Scale Up): Bigger CPU/RAM on one box. Simple, but hits hardware ceilings and creates a Single Point of Failure.",
          "Horizontal (Scale Out): Run N identical stateless app instances behind a Load Balancer. Requires externalizing ALL state (sessions -> Redis, files -> S3, jobs -> Queue)."
        ]
      },
      {
        heading: "2. High-Leverage Performance Wins",
        bullets: [
          "CDN: Serve static assets & cacheable responses from edge PoPs (~2ms instead of 120ms origin round-trip).",
          "Read Replicas: Route heavy read queries to Postgres read replicas while writes go to the primary.",
          "Autoscaling: Scale instances automatically on CPU/memory/queue-depth thresholds instead of over-provisioning 24/7."
        ]
      }
    ],
    gotcha: "Scaling your Node/Python app servers from 2 to 50 without pooling or scaling your database just moves the bottleneck and DDoSes your own DB."
  },
  "concurrency-and-parallelism-io-vs-cpu": {
    summary: "Concurrency is structuring a program to handle many tasks overlapping in time (ideal for I/O). Parallelism is executing multiple tasks at the exact same instant across CPU cores.",
    sections: [
      {
        heading: "1. I/O-Bound vs CPU-Bound Workloads",
        bullets: [
          "I/O-Bound (DB queries, HTTP calls, disk reads): The CPU sits idle 95% of the time waiting for network bytes. Event loops (asyncio, Node.js) or coroutines handle 10,000+ concurrent I/O tasks on a single thread.",
          "CPU-Bound (image resizing, encryption, ML inference, parsing huge files): Keeps the CPU busy 100%. Running this on an async event loop freezes ALL other users!",
          "Python GIL: Only 1 thread executes Python bytecode at a time. Use asyncio/threads for I/O-bound work, and multiprocessing / Celery worker processes for CPU-bound work."
        ]
      }
    ],
    gotcha: "Calling synchronous blocking libraries (like requests.get or time.sleep) inside an async FastAPI route blocks the entire event loop."
  },
  "object-storage-s3-internals": {
    summary: "Never store user uploads (images, PDFs, videos) on local server disk or inside Postgres BLOBs. Use Object Storage (AWS S3, GCS, Cloudflare R2).",
    diagram: `<svg viewBox="0 0 740 125" class="w-full max-w-3xl h-auto" font-family="JetBrains Mono, monospace" font-size="11">
      <rect x="12" y="25" width="130" height="70" rx="6" fill="#1c1b1d" stroke="#4edea3"/><text x="45" y="63" fill="#e5e1e4">CLIENT</text>
      <path d="M142 40 L310 40" stroke="#8e9193" stroke-width="1.5"/><text x="155" y="34" fill="#c4c7c9">1. POST /presign</text>
      <path d="M310 58 L142 58" stroke="#4edea3" stroke-width="1.5"/><text x="155" y="73" fill="#4edea3">2. Signed URL (60s)</text>
      <rect x="312" y="20" width="140" height="60" rx="6" fill="#1c1b1d" stroke="#444749"/><text x="348" y="54" fill="#e5e1e4">BACKEND</text>
      <path d="M142 90 L570 90" stroke="#ffb95f" stroke-width="1.5"/><text x="275" y="106" fill="#ffb95f">3. Direct PUT bytes (500MB) -&gt; S3</text>
      <rect x="572" y="45" width="145" height="60" rx="6" fill="#1c1b1d" stroke="#ffb95f"/><text x="605" y="79" fill="#ffb95f">S3 BUCKET</text>
    </svg>`,
    sections: [
      {
        heading: "1. The Pre-Signed URL Upload Pattern",
        body: "Streaming a 500MB video through your backend wastes RAM, CPU, and bandwidth.",
        bullets: [
          "1. Client asks backend: POST /uploads/presign (auth + file metadata checked here).",
          "2. Backend generates a short-lived cryptographic Pre-Signed S3 URL (valid 60s) and returns it.",
          "3. Client uploads bytes DIRECTLY to S3.",
          "4. S3 triggers a webhook/event (or client notifies backend) to save the object key in Postgres and kick off async processing."
        ]
      }
    ],
    gotcha: "Always validate file size, MIME type, and randomize object keys (UUID) — never trust user-supplied filenames (path traversal risk)."
  },
  "object-storage-s3-part-2": {
    summary: "Once files live in Object Storage (S3/GCS), you need lifecycle rules, CDN caching, multipart uploads for large files, and async post-processing.",
    sections: [
      {
        heading: "1. Production Object Storage Patterns",
        bullets: [
          "Multipart Uploads: Split >100MB files into chunks uploaded in parallel — if chunk 7 fails, retry only chunk 7.",
          "CDN in Front of S3: Cache public images/videos at edge PoPs so users don't hit S3 origin directly (cuts latency and egress cost).",
          "Lifecycle Policies: Auto-move old logs/backups to Glacier/Coldline after 30–90 days to slash storage bills."
        ]
      }
    ],
    gotcha: "Never make an S3 bucket completely public if it holds user-private invoices/KYC docs — use short-lived signed URLs for reads too."
  },
  "real-time-backends-websockets-sse": {
    summary: "Standard HTTP is client-initiated. When the server needs to push updates in real time (chat, live dashboards, notifications), pick the right transport.",
    sections: [
      {
        heading: "1. Choosing Between Polling, SSE & WebSockets",
        bullets: [
          "Short/Long Polling: Client repeatedly asks 'anything new?'. Simple, high overhead.",
          "SSE (Server-Sent Events): One-way server -> client stream over standard HTTP. Auto-reconnects built-in — best for AI token streaming, live feeds, notifications.",
          "WebSockets: Full-duplex bidirectional persistent TCP connection. Best for chat, multiplayer games, collaborative docs."
        ]
      },
      {
        heading: "2. Scaling Real-Time Across Multiple Servers",
        body: "If User A is connected to Server 1 and User B is on Server 2, Server 1 can't directly send a message to User B's socket. Connect all servers via a Redis Pub/Sub or Kafka fanout bus."
      }
    ],
    gotcha: "WebSockets are stateful and hold open OS file descriptors. Always implement ping/pong heartbeats to clean up dead half-open connections."
  },
  "testing-for-backend-engineers": {
    summary: "Tests let you refactor and deploy on Fridays without fear. Beyond Unit/Integration/E2E, production teams measure code quality with Cyclomatic Complexity and Maintainability Index.",
    sections: [
      {
        heading: "1. The Full Backend Testing Spectrum",
        bullets: [
          "Unit Tests: Fast, isolated tests of pure Service logic by mocking external APIs/repositories.",
          "Integration Tests: Run against real Postgres & Redis (Docker/Testcontainers) to catch SQL, migration, and serialization bugs.",
          "End-to-End (E2E) & Functional: Verify complete user workflows (signup -> checkout -> webhook).",
          "Regression, Performance/Load/Stress & Security Tests: Catch re-introduced bugs, find breaking QPS thresholds, and test IDOR/SQLi boundaries.",
          "TDD (Red -> Green -> Refactor) + CI Automation: Run linting, formatting, and test suites on every PR before merge."
        ]
      },
      {
        heading: "2. Code Quality Metrics",
        bullets: [
          "Cyclomatic Complexity: Counts the number of independent execution paths (if/else/loops) through a function. High complexity = hard to test and bug-prone.",
          "Maintainability Index: Composite score combining cyclomatic complexity, lines of code, and Halstead volume to quantify how easy code is to maintain."
        ]
      }
    ],
    gotcha: "Chasing 100% coverage by mocking everything gives false confidence — always run integration tests against a real DB engine."
  },
  "the-twelve-factor-app": {
    summary: "Twelve timeless principles for building cloud-native, portable, horizontally scalable SaaS backends.",
    sections: [
      {
        heading: "1. Key Principles Every Backend Engineer Must Know",
        bullets: [
          "Codebase & Dependencies: One repo per app, explicitly declare all dependencies (requirements.txt/poetry/package.json).",
          "Config & Backing Services: Config in env vars; treat DBs/Redis/Queues as swappable attached resources via URLs.",
          "Processes & Disposability: Processes must be stateless and share-nothing; start fast and shut down gracefully on SIGTERM.",
          "Dev/Prod Parity & Logs: Keep local dev close to prod (Docker); write logs as unbuffered event streams to stdout."
        ]
      }
    ],
    gotcha: "Writing logs to local rotating files inside ephemeral containers loses logs whenever a pod restarts."
  },
  "openapi-universal-contract": {
    summary: "OpenAPI (formerly Swagger) is a standardized JSON/YAML contract describing every endpoint, parameter, schema, and security scheme of your REST API.",
    sections: [
      {
        heading: "1. Document Structure & API-First Development",
        bullets: [
          "Swagger -> OpenAPI 3.0 & 3.1: OpenAPI 3.1 aligns fully with JSON Schema.",
          "Anatomy of an OpenAPI Doc: Metadata (info/servers) -> Paths (endpoints & methods) -> Parameters -> Request/Response Schemas -> Components (reusable models) -> Security Definitions (Bearer JWT/OAuth2).",
          "API-First Development: Write and agree on the OpenAPI spec FIRST before writing backend or frontend code — teams build in parallel using mock servers, Swagger UI, Postman, and auto-generated typed client SDKs."
        ]
      }
    ],
    gotcha: "Manually maintaining a separate YAML OpenAPI file almost always drifts from actual code — generate it from your validation schemas (e.g. FastAPI + Pydantic)."
  },
  "webhooks-how-the-server-calls-you": {
    summary: "Webhooks are 'reverse APIs' — instead of your server polling Stripe or GitHub in a loop, their server pushes an HTTP POST to your webhook URL when an event triggers.",
    diagram: `<svg viewBox="0 0 740 110" class="w-full max-w-3xl h-auto" font-family="JetBrains Mono, monospace" font-size="11">
      <rect x="10" y="25" width="150" height="55" rx="6" fill="#1c1b1d" stroke="#ffb95f"/><text x="24" y="50" fill="#ffb95f">Provider (Stripe)</text><text x="24" y="66" fill="#c4c7c9">HMAC-SHA256 sig</text>
      <path d="M160 45 L300 45" stroke="#ffb95f" stroke-width="1.5"/><text x="172" y="38" fill="#c4c7c9">POST /webhook</text>
      <path d="M300 62 L160 62" stroke="#4edea3" stroke-width="1.5"/><text x="175" y="76" fill="#4edea3">Fast 200 OK</text>
      <rect x="302" y="25" width="190" height="55" rx="6" fill="#1c1b1d" stroke="#4edea3"/><text x="320" y="50" fill="#4edea3">Verify Sig + Enqueue</text><text x="320" y="66" fill="#c4c7c9">idempotent event_id</text>
      <path d="M492 52 L540 52" stroke="#8e9193" stroke-width="1.5"/>
      <rect x="542" y="25" width="180" height="55" rx="6" fill="#1c1b1d" stroke="#444749"/><text x="562" y="57" fill="#e5e1e4">Async Worker</text>
    </svg>`,
    sections: [
      {
        heading: "1. Key Components & Production Best Practices",
        bullets: [
          "Polling (client-initiated, wastes requests) vs Webhooks (server-initiated push).",
          "Verify Signatures: Compute HMAC-SHA256 over the raw request body bytes using your webhook secret.",
          "Fast 200 OK + Retry Logic: Respond 200 OK immediately and push heavy work to a queue; store event_id to handle duplicate retries idempotently.",
          "Local Testing: Use ngrok (or Cloudflare Tunnel) to expose localhost to Stripe, GitHub, Slack, Discord, or Twilio webhooks."
        ]
      }
    ],
    gotcha: "Parsing JSON and re-stringifying it before HMAC verification breaks signature checks due to whitespace/key-order changes — always verify against the raw body bytes."
  },
  "devops-for-backend-engineers": {
    summary: "Shipping code reliably from your laptop to users: Docker containers, Kubernetes orchestration, IaC, CI/CD, health probes, and zero-downtime deployment strategies.",
    diagram: `<svg viewBox="0 0 740 110" class="w-full max-w-3xl h-auto" font-family="JetBrains Mono, monospace" font-size="11">
      <rect x="10" y="25" width="120" height="55" rx="6" fill="#1c1b1d" stroke="#444749"/><text x="26" y="57" fill="#e5e1e4">Git Push / PR</text>
      <path d="M130 52 L165 52" stroke="#8e9193" stroke-width="1.5"/>
      <rect x="167" y="25" width="150" height="55" rx="6" fill="#1c1b1d" stroke="#4edea3"/><text x="182" y="50" fill="#4edea3">CI: Lint &amp; Test</text><text x="182" y="66" fill="#c4c7c9">Build Docker Image</text>
      <path d="M317 52 L352 52" stroke="#8e9193" stroke-width="1.5"/>
      <rect x="354" y="25" width="170" height="55" rx="6" fill="#1c1b1d" stroke="#ffb95f"/><text x="368" y="50" fill="#ffb95f">CD: Blue-Green /</text><text x="368" y="66" fill="#c4c7c9">Rolling / Canary</text>
      <path d="M524 52 L558 52" stroke="#8e9193" stroke-width="1.5"/>
      <rect x="560" y="25" width="165" height="55" rx="6" fill="#1c1b1d" stroke="#4edea3"/><text x="576" y="50" fill="#4edea3">Prod (K8s/ALB)</text><text x="576" y="66" fill="#c4c7c9">/healthz &amp; /readyz</text>
    </svg>`,
    sections: [
      {
        heading: "1. CI/CD, IaC & Deployment Strategies",
        bullets: [
          "CI vs Continuous Delivery vs Continuous Deployment: CI tests/builds on every PR; Delivery prepares prod-ready artifacts; Deployment ships automatically on green builds.",
          "Containers & IaC: Docker packages app + runtime; Kubernetes orchestrates containers; Infrastructure-as-Code (Terraform) versions cloud resources.",
          "Deployment Strategies: Rolling (replace pods gradually), Blue-Green (two identical envs, instant LB switch & instant rollback), Canary (route 5% traffic first).",
          "Health Probes: Liveness (/healthz: is process alive?) vs Readiness (/readyz: is DB connected and ready for traffic?)."
        ]
      }
    ],
    gotcha: "If your /readyz endpoint doesn't check DB connectivity, the load balancer will route live user traffic to a newly booted container before it can query Postgres."
  }
};
