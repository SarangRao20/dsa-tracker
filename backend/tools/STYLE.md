# Writing a lesson

Reader: a developer learning backend from zero who wants to read these INSTEAD of watching the lecture.
Source of truth: the full transcript in ~/backend-transcripts/original/. Read all of it, every line.

## Content rules
- Cover every concept, example, demo, comparison and number the lecture gives, in lecture order.
- Sriniously's experiences, opinions, anecdotes and side advice are the most valued part. Put each in
  `<div class="box story">` (experience) or `<div class="box gyaan">` (advice), first child `<b>Sriniously ...</b>`.
  Never invent an opinion or story and never attribute your own additions to Sriniously.
- Your own corrections/additions go in `<div class="box fix"><b>Note</b>...`. Captions are auto-generated: fix obvious mishearings, check technical claims.
- Rewrite in your own words. Never paste transcript passages.
- Write flowing explanations in full sentences that say WHY, not telegraphic note fragments. No arrows in prose,
  no emojis, no all-caps labels, little bold (never inside paragraphs).
- Pronouns: refer to Sriniously by name or "unhone"/"they". The reader is addressed as "tu".
- Every piece of prose is bilingual: `[[ Hinglish (Latin script) || English ]]`. Do not use `||` or `]]` otherwise inside it
  (careful with JS/code containing `]]` or `||`: put code in <pre> outside [[ ]]).

## Page structure
- Sections: `<h2 id="shortid">Plain heading</h2>` (no numbers, no [[ ]] in headings). `<h3>` for subsections.
- End with `<h2 id="test">Check yourself</h2>` and 4-6 `<details><summary>Question</summary>[[answer||answer]]</details>`.
- Tables: wrap in `<div class="scroll">`. Code/HTTP examples: `<pre><code>`; escape < > &.
- Side-by-side comparison: `<div class="flow"><div><b>Title</b>text</div>...</div>`.
  Sequence: `<div class="flow seq"><div><b>Title</b>text</div><i></i><div>...</div></div>`.
- At least ONE scenario player per chapter: a concrete story that starts with a problem and fixes it step by step.
  <div class="sim" data-sim>
    <div class="frame" data-title="Problem"><div class="stats"><div class="bad">Response time<b>4 s</b></div></div>
      <div class="nodes"><span>Browser</span><i>request</i><span class="bad">API</span></div><p>[[...||...]]</p></div>
    <div class="frame" data-title="Queue">...</div>
  </div>
  3-7 frames, short data-title. Node classes: on, bad, ok. Mark invented numbers as illustrative.
- Request/response lines: `<div class="msg req">..</div>`, `<div class="msg res">..</div>`.
- Extra interactive widgets are optional; if used, inline <script> inside addEventListener("load",...) using $ and $$.

## Files you write (only these three per chapter)
1. `backend/<name>.html`, built with: `python3 -I tools/mk.py <name>.html <slug> <num> "<Title>" < body`  (run in backend/).
   Keep the body source in your scratch dir if you like.
2. `backend/tools/diag/<name>.py`: 2-6 SVG diagrams for the theory. It is exec'd inside tools/diagrams.py, so use its helpers
   directly: box(x,y,w,h,title,*subs,c=""), arrow(x1,y1,x2,y2,label,c=""), line, T(x,y,s,c,anchor), svg(height,body),
   sequence(actors,steps), chain(items), and add("<name>.html","<h2 id>",svg_string,"Hinglish caption","English caption").
   Canvas width is 680. Text must fit its box (about 7px per character). No overlaps. Define no globals that shadow helpers.
3. `backend/tools/meta/<name>.json`: {"slug":"...","file":"<name>.html","summary":[["hinglish","english"],...3 items]}

## Do not
Edit any other file (lesson.js, lesson.css, chapters.js, summaries.js, other lessons, tools/*.py), run git, push, or install anything.
Do not run tools/diagrams.py (it rewrites all lessons; the coordinator runs it). To check your diagram file, syntax-check it:
`python3 -c "compile(open('tools/diag/<name>.py').read(),'d','exec')"`.
Reference quality: read backend/auth.html and backend/tools/diagrams.py first.
