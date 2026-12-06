add("devops.html","ci",svg(198,
 box(4,24,116,54,"Commit","trunk-based",c="acc")
 +arrow(122,51,148,51)
 +box(152,24,120,54,"Test + Lint","unit (fast)")
 +arrow(274,51,300,51)
 +box(304,24,126,54,"Build image","multi-stage +","commit hash",c="acc")
 +arrow(432,51,458,51)
 +box(462,24,110,54,"Registry","OIDC auth")
 +arrow(574,51,600,51)
 +box(604,24,72,54,"Deploy","prod",c="acc")
 +T(340,114,"Fast &amp; cheap stages run first; OIDC issues short-lived cloud tokens per job.","m")
 +box(4,132,324,52,"Continuous Delivery",("Har commit deployable (manual)","Every commit deployable (manual)"))
 +box(352,132,324,52,"Continuous Deployment",("Checks pass hote hi auto-deploy to prod","Auto-deploy to prod on passing checks"),c="acc")),
 "Commit se production tak pipeline fast checks pehle chalati hai aur OIDC se short-lived credentials leti hai.",
 "From commit to production, pipelines run fast checks first and authenticate to cloud providers via short-lived OIDC tokens.")

add("devops.html","containers",svg(206,
 '<rect x="4" y="10" width="324" height="184" rx="12" class="zone"/>'
 +T(166,30,"Container (shared host kernel)","b")
 +box(20,46,140,42,"Namespaces","PID, UTS, mnt, net",c="acc")
 +box(172,46,140,42,"cgroups","memory.max, cpu.max",c="acc")
 +box(20,100,292,42,"OverlayFS","read-only layers + writable top")
 +T(166,170,"docker -> dockerd -> containerd -> runc","m")
 +'<rect x="352" y="10" width="324" height="184" rx="12" class="zone"/>'
 +T(514,30,"Dockerfile layer caching","b")
 +box(368,46,292,38,"1. FROM pinned base (not :latest)")
 +box(368,92,292,38,"2. COPY lockfile + install deps")
 +box(368,138,292,38,"3. COPY source + multi-stage build",c="acc")),
 "Containers VMs nahi hain: woh host kernel ke namespaces, cgroups aur OverlayFS se isolation banate hain.",
 "Containers are not VMs: they isolate processes on the host kernel using namespaces, cgroups and OverlayFS.")

add("devops.html","k8s",svg(206,
 box(4,62,104,54,"Internet")+arrow(110,89,144,89)
 +box(148,62,126,54,"Ingress / GW","TLS + routes")+arrow(276,89,310,89)
 +box(314,62,120,54,"Service","fixed VIP/DNS",c="acc")
 +arrow(436,74,484,42)+arrow(436,89,484,89)+arrow(436,104,484,136)
 +box(488,16,188,36,"Pod 1 (readiness OK)",c="acc")
 +box(488,68,188,36,"Pod 2 (readiness OK)",c="acc")
 +box(488,120,188,36,"Pod 3 (rolling new)",c="acc")
 +T(340,184,"Deployment -> ReplicaSet -> Pods; Argo CD / Flux sync desired state from Git (GitOps).", "m")),
 "Kubernetes mein Deployment ReplicaSet ko manage karta hai aur Service stable DNS/IP se healthy Pods ko traffic deta hai.",
 "In Kubernetes, Deployments manage ReplicaSets while Services route traffic across healthy Pods behind a fixed virtual IP.")

add("devops.html","ops",svg(198,
 box(4,16,210,74,"SLI -> SLO -> SLA","99.9% = 43m/mo budget","99.99% = 4.5m/mo",c="acc")
 +box(234,16,210,74,"On-call &amp; Incident","Commander + Communicator","Mitigate/rollback first",c="bad")
 +box(464,16,212,74,"Blameless Postmortem","Timeline + root cause","Fix systems, not humans",c="acc")
 +box(4,114,324,68,"IaC: Terraform, Ansible, Packer","Remote locked state; plan catches drift")
 +box(352,114,324,68,"Supply Chain &amp; Chaos","Pin &amp; scan images (XZ backdoor)","Chaos: kill pods on purpose")),
 "Production operations SLIs/error budgets, blameless postmortems, IaC state aur chaos testing se reliable bante hain.",
 "Reliable operations combine SLIs/error budgets, blameless postmortems, locked IaC state and chaos testing.")
