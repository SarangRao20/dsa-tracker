add("object-storage-2.html","multipart",sequence(["Browser","Backend API","S3 / MinIO"],[
 (0,1,"POST /uploads/init (name, size, type)",""),
 (1,2,"CreateMultipartUpload -> uploadId",""),
 ("note",1,"DB row pending + presign parts",""),
 (1,0,"uploadId + partSize + presigned URLs",""),
 (0,2,"4-6 parallel PUT part (1..N) -> ETags","acc"),
 ("note",0,"Blob.slice() lazy memory; retry failed part only",""),
 (0,1,"POST /uploads/complete (uploadId, parts + ETags)",""),
 (1,2,"CompleteMultipartUpload (metadata-only!)","acc"),
 (1,2,"HeadObject verify size + type",""),
 ("note",1,"DB row -> ready + emit file.uploaded","")
]),
 "Multipart upload 3 calls mein chalta hai: init, parallel parts aur instant metadata-only complete.",
 "Multipart upload runs in three stages: init, parallel part uploads and an instant metadata-only complete.")

add("object-storage-2.html","downloads",svg(206,
 box(4,12,212,82,"1. Public + CDN","Private bucket, CDN reads","Content-addressed keys","+ max Cache-Control",c="acc")
 +box(234,12,212,82,"2. Pre-signed GET","Unique timestamp = 0% CDN hit","Fix: round expiry to hour","or use CDN signed cookies")
 +box(464,12,212,82,"3. Range requests","Bytes 1M-3M -> 206 Partial","Video seek, resume, 6x","parallel streams (416 bad)",c="acc")
 +T(340,126,"Never proxy downloads through your backend server (wastes workers + egress bill)","b")
 +box(4,142,212,48,"Storage","per GB / month")
 +box(234,142,212,48,"Operations","PUT/DELETE ~10x GET")
 +box(464,142,212,48,"Egress","data out (Cloudflare R2 = $0)",c="acc")),
 "Downloads seedha CDN ya bucket se do; range requests aur CDN caching egress aur latency dono bachate hain.",
 "Serve downloads directly via CDN or pre-signed URLs; range requests and CDN caching cut both latency and egress bills.")
