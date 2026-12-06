add("elasticsearch.html","problem",svg(196,
 T(4,18,("SQL ILIKE '%laptop%': har row scan hoti hai","SQL ILIKE '%laptop%': scans every row"),"b","start")
 +box(4,28,120,44,"Query","'%laptop%'")+box(164,28,130,44,"Row 1","Harry Potter",c="bad")
 +box(324,28,130,44,"Row 2","Game of Thrones",c="bad")+box(484,28,192,44,"Row ... million",("har text column check","checks every text col"),c="bad")
 +arrow(126,50,160,50)+arrow(296,50,320,50)+arrow(456,50,480,50)
 +T(4,108,("5,000 rows: ~50 ms  |  Millions of rows: ~30 s  |  Koi relevance order nahi","5,000 rows: ~50 ms  |  Millions of rows: ~30 s  |  No relevance order"),"m","start")
 +box(4,126,320,58,"Slow scan",("%...% wildcard index use nahi kar paata","%...% wildcard cannot use B-tree index"),c="bad")
 +box(356,126,320,58,"No relevance",("last page pe mention bhi top pe aa sakta hai","a last-page mention can rank at the top"),c="bad")),
 "ILIKE '%...%' har row padhta hai aur results ko bina relevance rank ke deta hai.",
 "ILIKE '%...%' scans every row and returns matches without ranking relevance.")

add("elasticsearch.html","inverted",svg(220,
 T(4,18,"Forward (table): Doc -> Words","b","start")
 +box(4,28,290,46,"Book 1","Introduction to Machine Learning")
 +box(4,84,290,46,"Book 2","The Machine Age")
 +box(4,140,290,46,"Book 3","Coffee Machine Manual")
 +arrow(300,107,366,107,"invert")
 +T(372,18,"Inverted index: Word -> Docs + pages","b","start")
 +box(372,28,304,54,"machine","Book 1 (1,15,23), Book 2 (5,89), Book 3 (1)",c="acc")
 +box(372,94,304,54,"learning","Book 1 (1,16,24), Deep Learning (3x)",c="acc")
 +T(372,174,("Apache Lucene is par chalta hai","Apache Lucene runs on this"),"m","start")),
 "Inverted index ulta mapping rakhta hai: shabd se seedha matching documents milte hain.",
 "An inverted index flips the lookup: from each term straight to matching documents.")

add("elasticsearch.html","relevance",svg(194,
 T(4,18,"BM25 relevance signals","b","start")
 +box(4,30,158,64,"Term frequency","count in document")
 +box(174,30,158,64,"Doc frequency","rarity across all docs")
 +box(344,30,158,64,"Doc length","short vs long doc")
 +box(514,30,162,64,"Field boosting","title > desc > body",c="acc")
 +arrow(83,96,340,128)+arrow(253,96,340,128)+arrow(423,96,340,128)+arrow(595,96,340,128)
 +box(190,130,300,52,"Ranked search results",("sabse relevant sabse upar","most relevant at top"),c="acc")),
 "BM25 term frequency, rarity, document length aur field weight milake rank nikalta hai.",
 "BM25 combines term frequency, rarity, document length and field weights to rank results.")
