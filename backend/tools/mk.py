import sys,re
# usage: mk.py out.html slug num title  < body
# shorthand: [[hinglish || english]] -> bilingual spans
out,slug,num,title=sys.argv[1:5]
body=sys.stdin.read()
body=re.sub(r"\[\[(.*?)\|\|(.*?)\]\]",lambda m:f'<span class="hi">{m[1].strip()}</span><span class="en">{m[2].strip()}</span>',body,flags=re.S)
open(out,"w").write(f'''<!DOCTYPE html>
<html lang="en" data-lang="hi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{num}. {title}</title><link rel="stylesheet" href="lesson.css?v=20261206"></head>
<body data-slug="{slug}">
<div class="top"><span><a href="../index.html">Tracker</a><a href="index.html">All chapters</a></span><div><button data-set="hi">Hinglish</button> <button data-set="en">English</button></div><div class="bar" id="bar"></div></div>
<div class="wrap"><nav class="toc" id="toc"></nav><main>
<h1>{title}</h1>
{body}
</main></div><script src="chapters.js?v=20261206"></script><script src="summaries.js?v=20261206"></script><script src="lesson.js?v=20261206"></script></body></html>
''')
