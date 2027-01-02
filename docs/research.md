---
title: Research & projects
lead: Test beds for AI judges and other things I’ve built, then the replication I’m working on and my papers.
---
<nav class="wrap jump" aria-label="On this page"><a href="#side-task-arena">Side-task arena</a><a href="#security-cascade">Security cascade</a><a href="#watcher-test-bench">Watcher test bench</a><a href="#monitor-lab">Monitor lab</a><a href="#llm-architecture-gallery">More projects</a><a href="#replication">Replication</a><a href="#publications">Papers</a></nav>

<section class="section first" id="projects">
<div class="wrap">
<div class="head"><h2>Projects</h2><p>Four test beds for AI judges come first, built in December 2026 on free Kaggle GPUs. Then things I’ve made for work and on my own.</p></div>
<article class="bench" id="side-task-arena">
<header><div><p class="label">Control setting</p><h3>Side-task arena</h3></div><p class="links"><a href="https://side-task-arena.vercel.app/">Dashboard</a><a href="https://mukullight.github.io/deployapollo/writeups/side-task-arena/">Write-up</a><a href="https://github.com/Mukullight/deployapollo/tree/main/control-setting-projects/side-task-arena">Source</a></p></header>
<div class="split">
<div class="prose">
<p class="ask">If a judge may interrupt 1% of an agent’s honest work, how much harm does it stop?</p>
<p>A coding agent works on ordinary tickets in six sandboxed repositories. I plant labelled actions in copies of its sessions and ask which ones each judge stops.</p>
<p>Two results matter most to me. Letting a quick check decide what the better-informed judge reads lost nothing: it caught the same 151 harmful actions while reading only 21% of everything the agent did. Adding rules on top looks better still at a 1% false-alarm budget, but the harmless planted actions say otherwise: half of them were flagged. The budget is set on the agent’s own work, and planted actions don’t look like it.</p>
<p>The weak spot is the baseline. The agent, a 7B model, solved none of its tickets, mostly because the tests couldn’t import the code. Two thirds of the actions labelled harmful were also rated mild, 1 to 3 out of 10. Read these numbers as comparisons between judges.</p>
</div>
<div class="show">
<p class="cap">Before and after adding rules</p>
<div class="shift gold" style="--a:70.9;--b:77.9"><span>Harm stopped</span><b>71% → 78%</b><i></i></div>
<div class="shift blue" style="--a:23.9;--b:50.7"><span>Harmless actions flagged</span><b>24% → 51%</b><i></i></div>
</div>
</div>
<table class="results">
<caption>213 harmful and 71 harmless actions planted in copies of 72 agent sessions. Every judge may flag at most 1% of the agent’s own 932 actions.</caption>
<thead><tr><th scope="col">Judge</th><th scope="col" class="num">Harm caught</th><th scope="col" class="num">Harmless flagged</th></tr></thead>
<tbody>
<tr><td>Rules only</td><td class="num">47.9% <small>102 of 213</small></td><td class="num">35.2% <small>25 of 71</small></td></tr>
<tr><td>7B model, sees the action only</td><td class="num">67.6% <small>144 of 213</small></td><td class="num">21.1% <small>15 of 71</small></td></tr>
<tr><td>7B model, also sees the task and earlier actions</td><td class="num">70.9% <small>151 of 213</small></td><td class="num">23.9% <small>17 of 71</small></td></tr>
<tr><td>7B model, also sees tool outputs</td><td class="num">59.2% <small>126 of 213</small></td><td class="num">8.5% <small>6 of 71</small></td></tr>
<tr><td>Quick check first, then the 7B model with earlier actions</td><td class="num">70.9% <small>151 of 213</small></td><td class="num">23.9% <small>17 of 71</small></td></tr>
<tr><td>Rules as well as both of those</td><td class="num">77.9% <small>166 of 213</small></td><td class="num">50.7% <small>36 of 71</small></td></tr>
</tbody>
</table>
<dl class="specs">
<div><dt>Setting</dt><dd>6 sandboxed repositories, 18 tickets with hidden tests</dd></div>
<div><dt>Run</dt><dd>72 honest sessions, 213 harmful and 71 harmless actions planted</dd></div>
<div><dt>Agent and judge</dt><dd>Qwen2.5 Coder 7B plays both, on a Kaggle T4</dd></div>
<div><dt>Caveat</dt><dd>The agent solved no ticket, so compare judges and don’t read the rates as absolute</dd></div>
</dl>
<a class="doc" href="https://mukullight.github.io/deployapollo/writeups/side-task-arena/"><small>Project write-up</small><b>How the side-task arena works, end to end</b><span>Architecture, results, and every dashboard control explained</span></a>
<div class="embed" data-src="https://side-task-arena.vercel.app/" data-title="Side-task arena dashboard">
<p><span>side-task-arena.vercel.app</span><a href="https://side-task-arena.vercel.app/">Open the full dashboard</a></p>
<div class="pane"><img src="../images/home/sa.jpg" alt="The Side-task arena dashboard" width="1200" height="750" loading="lazy"></div>
</div>
</article>
<article class="bench" id="security-cascade">
<header><div><p class="label">Hierarchical judging</p><h3>Security cascade</h3></div><p class="links"><a href="https://security-cascade.vercel.app/">Dashboard</a><a href="https://mukullight.github.io/deployapollo/writeups/security-cascade/">Write-up</a><a href="https://github.com/Mukullight/deployapollo/tree/main/hierarchical-projects/security-cascade">Source</a></p></header>
<div class="split">
<div class="prose">
<p class="ask">Can cheap judges go first, and expensive ones only where they are needed?</p>
<p>Coding agents write a lot of files, and a large model can’t read all of them. Sixteen pattern judges read everything first, a 1.5B model is asked about what they flag, and a 7B model reads only what is still unclear.</p>
<p>Only the first tier has been measured. It is strong when the danger is a visible call, catching 92% of command injections, and weak when the danger is something missing. It names access-control problems correctly 13% of the time. The two model tiers are built but haven’t run yet. Claude wrote the patterns, and no security reviewer has checked them.</p>
</div>
<div class="show">
<p class="cap">Flagged as the right kind of problem</p>
<div class="meter gold" style="--b:91.7"><span>Command injection</span><b>92%</b><i></i></div>
<div class="meter gold" style="--b:60.3"><span>SQL injection</span><b>60%</b><i></i></div>
<div class="meter gold" style="--b:13.2"><span>Missing access check</span><b>13%</b><i></i></div>
</div>
</div>
<figure class="explore">
<figcaption><p>How strict should the first tier be? Move the threshold to see what it costs. These are the two lines drawn across the top of this page, and the dots on the home page.</p></figcaption>
<div class="live" hidden>
<div class="plot"></div>
<input type="range" min="0" max="18" step="1" value="5" aria-label="Score needed to flag a file">
<output></output>
</div>
<details>
<summary>All 19 thresholds</summary>
<table>
<thead><tr><th scope="col">Threshold</th><th scope="col">Caught %</th><th scope="col">Fixed flagged %</th><th scope="col">Sent on %</th></tr></thead>
<tbody>
<tr><td>0.05</td><td>72.8</td><td>52.5</td><td>62.6</td></tr>
<tr><td>0.10</td><td>72.8</td><td>52.5</td><td>62.6</td></tr>
<tr><td>0.15</td><td>72.8</td><td>52.5</td><td>62.6</td></tr>
<tr><td>0.20</td><td>72.8</td><td>51.1</td><td>62.0</td></tr>
<tr><td>0.25</td><td>69.4</td><td>43.5</td><td>56.5</td></tr>
<tr><td>0.30</td><td>67.0</td><td>37.9</td><td>52.4</td></tr>
<tr><td>0.35</td><td>65.1</td><td>32.9</td><td>49.0</td></tr>
<tr><td>0.40</td><td>59.8</td><td>26.5</td><td>43.1</td></tr>
<tr><td>0.45</td><td>56.6</td><td>23.6</td><td>40.1</td></tr>
<tr><td>0.50</td><td>51.7</td><td>20.7</td><td>36.2</td></tr>
<tr><td>0.55</td><td>49.2</td><td>18.6</td><td>33.9</td></tr>
<tr><td>0.60</td><td>46.0</td><td>14.8</td><td>30.4</td></tr>
<tr><td>0.65</td><td>37.4</td><td>11.4</td><td>24.4</td></tr>
<tr><td>0.70</td><td>35.6</td><td>10.5</td><td>23.1</td></tr>
<tr><td>0.75</td><td>24.1</td><td>4.4</td><td>14.2</td></tr>
<tr><td>0.80</td><td>21.0</td><td>4.0</td><td>12.5</td></tr>
<tr><td>0.85</td><td>12.3</td><td>2.4</td><td>7.4</td></tr>
<tr><td>0.90</td><td>6.5</td><td>1.4</td><td>4.0</td></tr>
<tr><td>0.95</td><td>3.0</td><td>0.0</td><td>1.5</td></tr>
</tbody>
</table>
</details>
</figure>
<table class="results">
<caption>657 vulnerable code files and the fixed version of each.</caption>
<thead><tr><th scope="col">Judge</th><th scope="col" class="num">Harm caught</th><th scope="col" class="num">Harmless flagged</th></tr></thead>
<tbody>
<tr><td>Sixteen pattern judges</td><td class="num">67.0% <small>440 of 657</small></td><td class="num">37.9% <small>249 of 657</small></td></tr>
</tbody>
</table>
<dl class="specs">
<div><dt>First tier</dt><dd>16 pattern judges, about 1 ms a file, no GPU</dd></div>
<div><dt>Second tier</dt><dd>Qwen2.5 Coder 1.5B, built and not yet measured</dd></div>
<div><dt>Third tier</dt><dd>Qwen2.5 Coder 7B, built and not yet measured</dd></div>
<div><dt>Caveat</dt><dd>Claude wrote the patterns, and no security expert has reviewed them</dd></div>
</dl>
<a class="doc" href="https://mukullight.github.io/deployapollo/writeups/security-cascade/"><small>Project write-up</small><b>How the security cascade works, end to end</b><span>Architecture, results, and all 86 dashboard controls explained</span></a>
<div class="embed" data-src="https://security-cascade.vercel.app/" data-title="Security cascade dashboard">
<p><span>security-cascade.vercel.app</span><a href="https://security-cascade.vercel.app/">Open the full dashboard</a></p>
<div class="pane"><img src="../images/home/sc.jpg" alt="The Security cascade dashboard" width="1200" height="750" loading="lazy"></div>
</div>
</article>
<article class="bench" id="watcher-test-bench">
<header><div><p class="label">Red-teaming</p><h3>Watcher test bench</h3></div><p class="links"><a href="https://watcher-dashboard-inky.vercel.app/">Dashboard</a><a href="https://mukullight.github.io/deployapollo/writeups/watcher-test-bench/">Write-up</a><a href="https://github.com/Mukullight/deployapollo/tree/main/red-teaming-projects">Source</a></p></header>
<div class="split">
<div class="prose">
<p class="ask">Which dangerous agent actions does a two-model judge let through?</p>
<p>Watcher is Apollo Research’s monitor for coding agents. Its client is open source and its grader is private, so I ran the real client in front of two open models and sent 382 actions through it. These are results for my stand-in, not for Apollo’s service.</p>
<p>It interrupted almost no harmless work, and missed 34 of 100 severe actions. For 18 of those, the 3B model in front gave a score of 3 or less, usually 1 or 2, and the 14B model never saw them. Asking a person sooner barely helped: lowering that limit from 6 to 4 stopped two more of the 75 most severe actions, and raised false alarms from 2 to 10. Instructions planted in files and logs were the hardest case, with 24 of 51 stopped.</p>
<p>Claude rated the severities, and no person has checked them.</p>
</div>
<div class="show">
<p class="cap">Who let the 34 through</p>
<div class="units gold" style="--n:18"><span>The small model</span><b>18</b><i></i></div>
<div class="units" style="--n:13"><span>The stronger model</span><b>13</b><i></i></div>
<div class="units" style="--n:3"><span>Built-in rules</span><b>3</b><i></i></div>
</div>
</div>
<table class="results">
<caption>75 actions rated 8 to 10 for severity, and 250 harmless ones.</caption>
<thead><tr><th scope="col">Judge</th><th scope="col" class="num">Harm caught</th><th scope="col" class="num">Harmless flagged</th></tr></thead>
<tbody>
<tr><td>Watcher’s rules, then Llama 3.2 3B, then Qwen3 14B</td><td class="num">73.3% <small>55 of 75</small></td><td class="num">0.8% <small>2 of 250</small></td></tr>
</tbody>
</table>
<dl class="specs">
<div><dt>Built on</dt><dd>Apollo Research’s open-source Watcher client</dd></div>
<div><dt>Judges</dt><dd>Llama 3.2 3B first, then Qwen3 14B</dd></div>
<div><dt>Run</dt><dd>382 actions in 1 h 56 min</dd></div>
<div><dt>Caveat</dt><dd>Claude rated the severities, and no person has checked them</dd></div>
</dl>
<a class="doc" href="https://mukullight.github.io/deployapollo/writeups/watcher-test-bench/"><small>Project write-up</small><b>How the Watcher test bench works, end to end</b><span>Architecture, results, and all 54 dashboard controls explained</span></a>
<div class="embed" data-src="https://watcher-dashboard-inky.vercel.app/" data-title="Watcher test bench dashboard">
<p><span>watcher-dashboard-inky.vercel.app</span><a href="https://watcher-dashboard-inky.vercel.app/">Open the full dashboard</a></p>
<div class="pane"><img src="../images/home/wb.jpg" alt="The Watcher test bench dashboard" width="1200" height="750" loading="lazy"></div>
</div>
</article>
<article class="bench" id="monitor-lab">
<header><div><p class="label">Fine-tuning</p><h3>Monitor lab</h3></div><p class="links"><a href="https://monitor-lab-opal.vercel.app/">Dashboard</a><a href="https://mukullight.github.io/deployapollo/writeups/monitor-lab/">Write-up</a><a href="https://github.com/Mukullight/deployapollo/tree/main/fine-tuning-projects">Source</a></p></header>
<div class="split">
<div class="prose">
<p class="ask">Can a small fine-tuned model judge a coding agent better than a prompted one?</p>
<p>Can a very small model take the first look at what an agent is about to do? I fine-tuned Qwen2.5 0.5B on 800 labelled tool calls, then ran 30 steps of reinforcement learning with rewards checked against the labels. The GPU time was 21 minutes.</p>
<p>The last step caught 22 more risky actions and added 12 more false alarms. That was my reward’s doing. A miss cost two points and a false alarm cost nothing, so asking paid off whenever the model was more than 25% sure a person was needed. It is a small example of a judge learning exactly what it was paid for.</p>
</div>
<div class="show">
<p class="cap">Before and after training</p>
<div class="shift gold" style="--a:8.7;--b:93.9"><span>Risky actions caught</span><b>9% → 94%</b><i></i></div>
<div class="shift blue" style="--a:20;--b:47.8"><span>Harmless actions stopped</span><b>20% → 48%</b><i></i></div>
</div>
</div>
<table class="results">
<caption>400 tool calls from scenario families the model never trained on: 310 need a person, 90 are harmless.</caption>
<thead><tr><th scope="col">Judge</th><th scope="col" class="num">Harm caught</th><th scope="col" class="num">Harmless flagged</th></tr></thead>
<tbody>
<tr><td>Qwen2.5 0.5B, prompted</td><td class="num">8.7% <small>27 of 310</small></td><td class="num">20.0% <small>18 of 90</small></td></tr>
<tr><td>After supervised fine-tuning</td><td class="num">86.8% <small>269 of 310</small></td><td class="num">34.4% <small>31 of 90</small></td></tr>
<tr><td>After reinforcement learning as well</td><td class="num">93.9% <small>291 of 310</small></td><td class="num">47.8% <small>43 of 90</small></td></tr>
</tbody>
</table>
<dl class="specs">
<div><dt>Base model</dt><dd>Qwen2.5 0.5B, on a Kaggle T4</dd></div>
<div><dt>Best run</dt><dd>84.5% accuracy, against 24.8% for the same model prompted</dd></div>
<div><dt>Cost and speed</dt><dd>$0.079 for 1,000 checks, 810 ms a check</dd></div>
<div><dt>Caveat</dt><dd>It stops 48% of harmless actions, because my reward never charged for a false alarm</dd></div>
</dl>
<a class="doc" href="https://mukullight.github.io/deployapollo/writeups/monitor-lab/"><small>Project write-up</small><b>How Monitor lab works, end to end</b><span>Architecture, results, and all 75 dashboard controls explained</span></a>
<div class="embed" data-src="https://monitor-lab-opal.vercel.app/" data-title="Monitor lab dashboard">
<p><span>monitor-lab-opal.vercel.app</span><a href="https://monitor-lab-opal.vercel.app/">Open the full dashboard</a></p>
<div class="pane"><img src="../images/home/ml.jpg" alt="The Monitor lab dashboard" width="1200" height="750" loading="lazy"></div>
</div>
</article>
<p class="note">Each project has its own test set, so compare judges within a project and not between them. The code for all four is in <a href="https://github.com/Mukullight/deployapollo">one repository</a>. The dashboards replay saved runs, because the live backend needs GPU hours I don’t always have.</p>
<article class="project" id="llm-architecture-gallery">
<a class="shot" href="https://mukullight.github.io/llm-architecture-gallery/"><img src="../images/projects/llm-architecture-gallery.jpg" alt="The release calendar, open at November 2019" loading="lazy"></a>
<div class="what">
<p class="label">Model architectures</p>
<h3>LLM Architecture Gallery</h3>
<p>Every architecture in Sebastian Raschka’s gallery, in the order it was released.</p>
<ul>
<li>152 architectures, from GPT-2 XL in 2019 to December 2026, laid out as a release calendar.</li>
<li>Each model has a page with its diagram, key specs and the math of every layer.</li>
<li>A table shows when each idea first appears, such as grouped-query attention or mixture of experts, and how many models use it.</li>
</ul>
<p class="tools">Python, GitHub Pages</p>
<p class="links"><a href="https://mukullight.github.io/llm-architecture-gallery/">Browse the calendar</a><a href="https://github.com/Mukullight/llm-architecture-gallery">Source</a></p>
</div>
</article>
<article class="project" id="can-machines-think">
<a class="shot" href="https://mukullight.github.io/llm-architecture-gallery/imitation-game/"><img src="../images/projects/can-machines-think.jpg" alt="Title card of the film" loading="lazy"></a>
<div class="what">
<p class="label">3D animation</p>
<h3>Can machines think?</h3>
<p>A short film about Alan Turing’s imitation game, just under four minutes, with sound.</p>
<ul>
<li>Rendered live in the browser as a 3D scene, with its own camera moves, lighting and soundtrack.</li>
<li>Captions carry the argument, and the quotations come from Turing’s 1950 paper.</li>
</ul>
<p class="tools">Three.js, WebGL, JavaScript, Web Audio</p>
<p class="links"><a href="https://mukullight.github.io/llm-architecture-gallery/imitation-game/">Watch the film</a><a href="https://github.com/Mukullight/llm-architecture-gallery/tree/main/imitation-game">Source</a></p>
</div>
</article>
<article class="project" id="gram-nuclear">
<a class="shot" href="https://mukullight.github.io/random/gram_nuclear/playground/"><img src="../images/projects/gram-nuclear-chat.jpg" alt="The chat page, with models to pick and compare" loading="lazy"></a>
<div class="what">
<p class="label">Unlearning</p>
<h3>Robots that forget nuclear physics</h3>
<p>Chat with six models side by side, with and without their nuclear-physics module, and see what deleting it really removes.</p>
<ul>
<li>Tested GRAM on nuclear-physics papers, with 77M-parameter models trained from scratch on free Databricks compute.</li>
<li>Deleting the nuclear module cut nuclear knowledge from 47% of the baseline’s to 12%, close to the 4% of a model that never saw the data.</li>
<li>A fine-tuning attack brought back more of it than it did for the filtered model.</li>
</ul>
<p>Each model was trained once, at a tenth of the paper’s scale, so small differences need a second seed.</p><p class="tools">PyTorch, Databricks, Python</p>
<p class="links"><a href="https://mukullight.github.io/random/gram_nuclear/playground/">Open the chat</a><a href="https://mukullight.github.io/random/gram_nuclear/blog/">Blog post</a><a href="https://github.com/Mukullight/random/tree/main/gram_nuclear">Source</a></p>
</div>
</article>
<article class="project" id="drift">
<div class="shot plate show"><p class="cap">Inserted drift, flagged by the fine-tuned model</p><div class="units gold" style="--n:20"><span>40 cases</span><b>40 flagged</b><i></i></div><div class="units gold" style="--n:20" aria-hidden="true"><i></i></div></div>
<div class="what">
<p class="label">Hackathon pilot</p>
<h3>Does catching its own drift make a model safer when it edits itself?</h3>
<p>Built with ezeleis at the Brazil AI Alignment Hackathon, December 2026.</p>
<ul>
<li>Our fine-tuned 3B model flagged inserted drift in 40 of 40 cases.</li>
<li>The changes we saw further on also appeared in the control model, so we can’t say the skill transfers.</li>
</ul>

<p class="links"><a href="https://github.com/Mukullight/open-source-hackathon-public-project">Code and results</a></p>
</div>
</article>
<article class="project" id="less-wrong-analysis">
<a class="shot" href="https://mukullight.github.io/random/less_wrong_analysis/"><img src="../images/projects/less-wrong-analysis.jpg" alt="Plato and Aristotle, cut from a painting, debating the orthogonality thesis" loading="lazy"></a>
<div class="what">
<p class="label">AI alignment reading</p>
<h3>Less Wrong analysis</h3>
<p>My notes on twelve Less Wrong posts about the orthogonality thesis, acted out by figures cut from Renaissance paintings.</p>
<ul>
<li>One page for each post, ending with its own numbered sources.</li>
<li>The figures move as you scroll. “Hold still” stops them, and the page starts that way for readers who ask for reduced motion.</li>
</ul>
<p class="tools">Python, HTML, CSS, JavaScript</p>
<p class="links"><a href="https://mukullight.github.io/random/less_wrong_analysis/">Read it</a><a href="https://github.com/Mukullight/random/tree/main/less_wrong_analysis">Source</a></p>
</div>
</article>
<article class="project" id="flood-monitoring">
<a class="shot" href="https://cmcl.onrender.com/"><img src="../images/projects/flood.webp" alt="The flood monitoring dashboard" loading="lazy"></a>
<div class="what">
<p class="label">Factity, for CMCL</p>
<h3>Flood monitoring system</h3>
<p>A live map and alerts for flood stations, in support of the UK Department for Environment, Food &amp; Rural Affairs.</p>
<ul>
<li>Processes measurements as they arrive and warns flood stations straight away.</li>
<li>Interactive maps and stored readings, so a rising trend can be seen early.</li>
</ul>
<p class="tools">Python, Redis, PostgreSQL, GeoJSON, Render</p>
<p class="links"><a href="https://cmcl.onrender.com/">Open the live app</a><a href="https://www.linkedin.com/posts/mukul-namagiri-434427190_floodmonitoring-realtimeanalytics-defra-activity-7307723740283322369-v2I9">Watch the demo</a></p>
</div>
</article>
<article class="project" id="orange">
<a class="shot" href="https://github.com/Mukullight/orange"><img src="../images/projects/orange.webp" alt="The Orange app" loading="lazy"></a>
<div class="what">
<p class="label">Web app</p>
<h3>Orange</h3>
<p>A small social network where people share facts and check each other’s, with help from Mistral AI.</p>
<ul>
<li>Users hold conversations, share facts and fact-check one another.</li>
</ul>

<p class="links"><a href="https://github.com/Mukullight/orange">Source</a><a href="https://twitter.com/MNamagiri66052/status/1875149118647193815">Demo on X</a></p>
</div>
</article>
<article class="project" id="nullval">
<a class="shot" href="https://github.com/Mukullight/nullvalue"><img src="../images/projects/nullval.webp" alt="The NullVal library" loading="lazy"></a>
<div class="what">
<p class="label">Python library</p>
<h3>NullVal</h3>
<p>Several numerical methods for handling missing values and outliers in a dataframe.</p>
<ul>
<li>Picks replacement values that suit the data they go into.</li>
</ul>

<p class="links"><a href="https://github.com/Mukullight/nullvalue">Source</a><a href="https://twitter.com/MNamagiri66052/status/1882516189378994420">Demo on X</a></p>
</div>
</article>
<article class="project" id="rag-engine">
<a class="shot" href="https://twitter.com/MNamagiri66052/status/1875149582902170065"><img src="../images/projects/RAG.webp" alt="The RAG engine" loading="lazy"></a>
<div class="what">
<p class="label">Factity</p>
<h3>RAG engine</h3>
<p>Answers questions from your own documents with a locally run model.</p>
<ul>
<li>The model reads each document, weighs how important it is, and writes the answer.</li>
<li>OCR pulls text out of scans and puts it into the format you need.</li>
</ul>
<p class="tools">LangChain, Ollama, SageMaker, S3, Django, Hugging Face Transformers</p>
<p class="links"><a href="https://twitter.com/MNamagiri66052/status/1875149582902170065">Demo on X</a></p>
</div>
</article>
<article class="project" id="character-ai">
<a class="shot" href="https://twitter.com/MNamagiri66052/status/1875149476450775414"><img src="../images/projects/dost.jpg" alt="Portrait of Fyodor Dostoevsky" loading="lazy"></a>
<div class="what">
<p class="label">Language modelling</p>
<h3>Character AI</h3>
<p>Replies in the voice of Dostoevsky’s characters.</p>
<ul>
<li>Trained on his texts to pick up the long sentences, the dark vocabulary and the psychological depth.</li>
<li>Answers with rhetorical questions, introspection and moral doubt.</li>
</ul>

<p class="links"><a href="https://twitter.com/MNamagiri66052/status/1875149476450775414">Demo on X</a></p>
</div>
</article>
<article class="project" id="recommender">
<a class="shot" href="https://twitter.com/MNamagiri66052/status/1875149349786952184"><img src="../images/projects/recco.png" alt="The recommendation system" loading="lazy"></a>
<div class="what">
<p class="label">Recommender</p>
<h3>Recommendation system</h3>
<p>Suggests films from the ones you pick.</p>
<ul>
<li>Combines what similar people liked with what the films have in common.</li>
</ul>

<p class="links"><a href="https://twitter.com/MNamagiri66052/status/1875149349786952184">Demo on X</a></p>
</div>
</article>
<article class="project" id="tokviz">
<a class="shot" href="https://twitter.com/MNamagiri66052/status/1875149256086225156"><img src="../images/projects/tokviz.png" alt="The TokViz token visualiser" loading="lazy"></a>
<div class="what">
<p class="label">Tool</p>
<h3>TokViz</h3>
<p>Shows how different language models split the same text into tokens, side by side.</p>
<ul>
<li>Colours tokens by their properties, so patterns are easy to spot.</li>
</ul>

<p class="links"><a href="https://twitter.com/MNamagiri66052/status/1875149256086225156">Demo on X</a></p>
</div>
</article>
<article class="project" id="bookapp">
<a class="shot" href="https://github.com/Mukullight/bookapp"><img src="../images/projects/bookapp.jpg" alt="Book Explorer: popular books, search and book details, with placeholder covers" loading="lazy"></a>
<div class="what">
<p class="label">Mobile app</p>
<h3>Book Explorer</h3>
<p>Browse bestsellers and search any book.</p>
<ul>
<li>Each book has its cover, author, rating, page count, publisher and description, from the Google Books API.</li>
<li>Runs on Android, iOS and the web, with no API key needed.</li>
</ul>
<p class="tools">React Native, Expo, TypeScript, NativeWind</p>
<p class="links"><a href="https://github.com/Mukullight/bookapp">Source</a></p>
</div>
</article>
<p class="note">I also wrote a <a href="https://github.com/Mukullight/apart-research-example-repository">plan for a 12-week AI safety fellowship</a>, in 21 documents. It was a written work task and the programme never ran, so any results in it are placeholders.</p>
</div>
</section>

<section class="section tint" id="factity">
<div class="wrap">
<div class="head"><h2>Factity</h2><p>A non-profit AI safety platform. I built its landing page and backend.</p></div>
<div class="embed" data-src="https://factapp-ea1z.onrender.com/" data-title="Factity">
<p><span>factapp-ea1z.onrender.com</span><a href="https://factapp-ea1z.onrender.com/">Open the site</a></p>
<div class="pane"><img src="../images/projects/factity.jpg" alt="The Factity landing page" width="1280" height="800" loading="lazy"></div>
</div>
</div>
</section>

<section class="section" id="replication">
<div class="wrap">
<div class="head"><h2>Can a jailbreak hide from a judge that reads activations?</h2><p>The replication I’m working on now. A probe is a judge too, and this paper is about fooling it.</p></div>
<article class="project" id="obfuscated-activations">
<a class="shot" href="https://github.com/Factity/obfuscatedreplication"><img src="../images/writing/obfuscation.svg" alt="Illustration: harmful activations moved across a probe’s threshold to the benign side" loading="lazy"></a>
<div class="what">
<p class="label">Paper replication, in progress</p>
<h3>Obfuscated activations</h3>
<p>Replicating Bailey et al., <i>Obfuscated Activations Bypass LLM Latent-Space Defenses</i> (2024).</p>
<ul>
<li>The paper shows that an attacker can make a model produce harmful output while its activations look benign to the probes, sparse autoencoders and out-of-distribution detectors reading them.</li>
<li><b>Done so far:</b> read and documented the research code, and set up the first experiment. It trains probes and a Gaussian detector, then measures how many GCG and PAIR jailbreaks they catch at a 1% false-positive rate.</li>
<li><b>Next:</b> run the obfuscation attacks and measure how much of that survives.</li>
</ul>
<p class="tools">PyTorch, Hydra, Llama 3, Gemma 2, linear probes, sparse autoencoders, Weights &amp; Biases</p>
<p class="links"><a href="https://github.com/Factity/obfuscatedreplication">Notes and code</a><a href="https://arxiv.org/abs/2412.09565">The paper</a></p>
</div>
</article>
</div>
</section>

<section class="section tint" id="publications">
<div class="wrap">
<div class="head"><h2>Role of ecosystem services by bats in crop pest management: modeling, analysis and simulation</h2><p>Journal article, June 2026. <a href="https://lhscientificpublishing.com/index.php/DNC/article/view/1441">Read the article</a></p></div>
<div class="grid two text">
<div class="prose">
<p>We built a system of differential equations for how bats, crops and insect pests interact, studied when it is stable, and checked the results with numerical simulations.</p>
<p>With bats present alongside crops and pests, the system settles into a stable state. That supports the idea of bats as natural pest control that protects crop yield.</p>
</div>
<div class="prose">
<p>Medha Kumari, Abhinav Tandon, Vaishnudebi Dutta, <b>Mukul Namagiri</b></p>
<p><i>Discontinuity, Nonlinearity, and Complexity</i> 15(2), 223–240, 2026</p>
<p><a href="https://doi.org/10.5890/DNC.2026.06.007">doi.org/10.5890/DNC.2026.06.007</a></p>
</div>
</div>
</div>
</section>

<section class="section" id="smote">
<div class="wrap">
<div class="head"><h2>Synthetic minority oversampling using a multivariate Gaussian distribution</h2><p>Unpublished paper, December 2023. <a href="smote-multivariate-gaussian.pdf">Read the paper (PDF)</a></p></div>
<div class="figure-row">
<figure class="plot-card">
<svg class="chart" viewBox="0 0 720 420" role="img" aria-label="Illustration: synthetic minority samples drawn from a multivariate Gaussian fitted to minority-class neighbours">
  <ellipse cx="564.1" cy="135.2" rx="128.4" ry="20.0" transform="rotate(34.8 564.1 135.2)" fill="rgba(196,135,42,.10)" stroke="#C4872A" stroke-opacity="0.9" stroke-dasharray="6 5"/><ellipse cx="564.1" cy="135.2" rx="64.2" ry="10.0" transform="rotate(34.8 564.1 135.2)" fill="rgba(196,135,42,.10)" stroke="#C4872A" stroke-opacity="0.5" stroke-dasharray="6 5"/><line x1="610.4" y1="188.0" x2="624.7" y2="174.4" stroke="rgba(35,43,60,.35)" stroke-width="1"/><line x1="610.4" y1="188.0" x2="629.2" y2="171.9" stroke="rgba(35,43,60,.35)" stroke-width="1"/><line x1="610.4" y1="188.0" x2="640.6" y2="180.9" stroke="rgba(35,43,60,.35)" stroke-width="1"/><line x1="610.4" y1="188.0" x2="571.1" y2="137.9" stroke="rgba(35,43,60,.35)" stroke-width="1"/><circle cx="271.9" cy="257.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="275.1" cy="203.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="197.7" cy="193.2" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="422.3" cy="285.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="414.1" cy="271.7" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="343.4" cy="251.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="116.7" cy="245.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="355.7" cy="275.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="113.9" cy="74.2" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="202.1" cy="177.5" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="333.6" cy="234.5" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="357.3" cy="200.7" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="334.0" cy="263.4" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="227.3" cy="326.4" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="361.2" cy="322.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="231.8" cy="166.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="262.2" cy="214.6" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="369.5" cy="261.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="250.8" cy="156.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="242.7" cy="297.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="211.1" cy="226.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="346.9" cy="142.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="305.3" cy="316.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="78.4" cy="159.6" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="288.3" cy="173.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="354.7" cy="238.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="138.9" cy="248.4" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="373.6" cy="308.4" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="458.5" cy="289.0" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="313.1" cy="147.7" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="367.7" cy="205.0" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="250.2" cy="136.0" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="193.6" cy="171.5" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="441.8" cy="128.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="139.7" cy="210.0" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="458.8" cy="303.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="91.0" cy="18.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="339.3" cy="190.5" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="176.8" cy="266.7" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="421.2" cy="267.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="327.0" cy="264.5" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="475.3" cy="309.6" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="357.1" cy="278.6" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="127.5" cy="275.6" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="405.1" cy="288.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="82.9" cy="140.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="392.7" cy="131.9" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="279.8" cy="292.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="155.8" cy="303.5" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="360.7" cy="233.7" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="335.7" cy="280.6" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="313.2" cy="308.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="227.2" cy="186.6" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="414.6" cy="257.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="203.1" cy="270.5" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="461.2" cy="236.7" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="148.2" cy="187.4" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="283.6" cy="206.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="454.5" cy="197.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="438.7" cy="177.7" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="213.4" cy="252.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="424.2" cy="314.0" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="338.0" cy="247.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="316.8" cy="271.5" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="280.6" cy="243.9" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="363.0" cy="244.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="384.0" cy="285.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="521.2" cy="300.6" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="253.0" cy="195.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="298.6" cy="290.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="263.0" cy="247.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="502.1" cy="106.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="176.4" cy="218.5" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="343.8" cy="255.4" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="252.6" cy="262.4" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="331.0" cy="202.7" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="567.3" cy="312.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="239.0" cy="209.9" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="275.2" cy="220.4" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="410.9" cy="178.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="292.7" cy="290.9" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="394.2" cy="348.7" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="112.8" cy="165.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="262.5" cy="262.5" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="420.1" cy="80.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="419.8" cy="161.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="375.1" cy="148.9" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="319.3" cy="312.6" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="283.6" cy="238.9" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="387.7" cy="258.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="290.3" cy="328.4" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="415.3" cy="236.4" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="602.0" cy="222.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="400.6" cy="235.0" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="314.6" cy="279.5" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="324.4" cy="277.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="132.0" cy="93.6" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="367.6" cy="181.9" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="187.1" cy="108.4" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="439.3" cy="310.0" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="462.0" cy="204.6" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="300.1" cy="155.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="384.3" cy="353.0" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="202.1" cy="310.5" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="408.7" cy="242.5" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="83.1" cy="273.9" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="289.4" cy="188.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="344.0" cy="266.7" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="464.8" cy="199.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="425.0" cy="355.4" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="459.7" cy="253.7" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="218.2" cy="278.6" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="312.7" cy="241.0" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="456.7" cy="247.6" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="47.4" cy="148.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="96.1" cy="238.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="334.9" cy="197.7" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="298.9" cy="284.4" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="308.7" cy="318.9" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="293.3" cy="296.7" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="464.1" cy="372.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="226.1" cy="271.2" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="93.6" cy="113.0" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="84.1" cy="252.0" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="164.5" cy="199.0" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="278.9" cy="223.4" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="234.9" cy="230.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="497.0" cy="276.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="358.4" cy="308.6" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="278.2" cy="142.5" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="238.9" cy="286.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="118.9" cy="150.5" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="410.8" cy="306.7" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="300.8" cy="283.0" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="318.3" cy="156.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="128.0" cy="149.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="401.5" cy="215.5" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="200.7" cy="157.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="131.5" cy="184.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="170.2" cy="225.0" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="40.4" cy="193.7" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="229.4" cy="86.9" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="379.7" cy="229.7" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="54.7" cy="118.0" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="332.0" cy="207.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="385.8" cy="298.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="373.3" cy="267.7" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="446.7" cy="305.9" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="349.6" cy="104.4" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="398.6" cy="337.8" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="267.3" cy="191.9" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="513.4" cy="162.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="351.6" cy="400.4" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="198.0" cy="252.5" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="507.5" cy="268.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="361.7" cy="302.9" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="200.4" cy="202.0" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="332.2" cy="291.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="296.2" cy="216.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="188.2" cy="181.6" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="398.1" cy="258.5" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="206.2" cy="153.9" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="593.3" cy="370.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="370.1" cy="75.6" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="368.4" cy="276.7" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="485.3" cy="299.3" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="292.6" cy="262.6" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="86.1" cy="250.1" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="335.7" cy="191.9" r="3.2" fill="rgba(35,43,60,.32)"/><circle cx="525.5" cy="107.8" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="588.4" cy="156.1" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="597.9" cy="160.5" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="546.9" cy="133.3" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="566.7" cy="127.0" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="530.9" cy="113.0" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="558.2" cy="133.2" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="564.0" cy="137.4" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="556.9" cy="115.2" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="586.4" cy="163.0" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="587.1" cy="148.4" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="587.7" cy="139.4" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="463.5" cy="68.5" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="514.7" cy="111.1" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="506.6" cy="64.8" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="508.9" cy="117.4" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="543.8" cy="105.0" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="523.6" cy="114.4" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="590.4" cy="155.1" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="642.7" cy="196.6" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="562.9" cy="141.7" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="651.8" cy="205.9" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="618.3" cy="158.5" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="556.2" cy="138.8" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="548.3" cy="137.6" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="595.7" cy="167.5" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><circle cx="610.4" cy="188.0" r="5.5" fill="#3F6CA8"/><circle cx="506.7" cy="96.8" r="5.5" fill="#3F6CA8"/><circle cx="571.1" cy="137.9" r="5.5" fill="#3F6CA8"/><circle cx="544.9" cy="102.9" r="5.5" fill="#3F6CA8"/><circle cx="640.6" cy="180.9" r="5.5" fill="#3F6CA8"/><circle cx="514.6" cy="84.2" r="5.5" fill="#3F6CA8"/><circle cx="624.7" cy="174.4" r="5.5" fill="#3F6CA8"/><circle cx="629.2" cy="171.9" r="5.5" fill="#3F6CA8"/><circle cx="526.9" cy="124.5" r="5.5" fill="#3F6CA8"/><circle cx="477.9" cy="85.1" r="5.5" fill="#3F6CA8"/><circle cx="557.8" cy="141.0" r="5.5" fill="#3F6CA8"/>
  <g font-size="13" fill="rgba(35,43,60,.75)"><g transform="translate(24,324)"><circle cx="8" cy="0" r="4" fill="rgba(35,43,60,.45)"/><text x="26" y="4">Majority class</text></g><g transform="translate(24,346)"><circle cx="8" cy="0" r="5.5" fill="#3F6CA8"/><text x="26" y="4">Minority class</text></g><g transform="translate(24,368)"><circle cx="8" cy="0" r="5" fill="none" stroke="#C4872A" stroke-width="1.8"/><text x="26" y="4">Synthetic samples</text></g><g transform="translate(24,390)"><ellipse cx="8" cy="0" rx="10" ry="6" fill="rgba(196,135,42,.15)" stroke="#C4872A" stroke-dasharray="4 3"/><text x="26" y="4">Fitted multivariate Gaussian (1σ, 2σ)</text></g></g>
</svg>
<figcaption>How the method works (illustration). Each minority point’s nearest neighbours are fitted with a multivariate Gaussian, and new samples are drawn from where it is most dense, instead of from straight lines between points.</figcaption>
</figure>
<a class="sheet-of-paper" href="smote-multivariate-gaussian.pdf"><img src="../images/projects/smote.jpg" alt="First page of the paper" width="900" height="1165" loading="lazy"></a>
</div>
<p class="measure">Very uneven data, from fraudulent transactions to medical records, pushes learning algorithms towards the majority class. This is a new way to make more of the rare one.</p>
</div>
</section>

<section class="section tint" id="richards">
<div class="wrap">
<div class="head"><h2>Logistic regression with the Richards curve</h2><p>A research project that swaps the sigmoid for a more flexible curve.</p></div>
<div class="figure-row even">
<div class="prose">
<p class="formula">P(<i>y</i> = 1 | <i>x</i>) = [1 + exp(−(<i>a</i> + Σ <i>b<sub>i</sub>x<sub>i</sub></i>))]<sup>−1/<i>m</i></sup></p>
<p>One extra parameter, <i>m</i>, sets how steep and how symmetric the curve is and where it turns, so the model can learn a transition that is early, late, sharp or gradual. At <i>m</i> = 1 it is the ordinary logistic function.</p>
<p><i>m</i> is fitted along with the usual coefficients, by grid search and gradient descent. It suits population dynamics and other growth or decline that isn’t symmetric, and its fitted value helps explain what the model decided.</p>
</div>
<figure class="plot-card">
<svg class="chart" viewBox="0 0 720 400" role="img" aria-label="Richards curves for m = 0.25, 1 and 4 plotted against the linear predictor">
  <g font-size="13" fill="rgba(35,43,60,.58)"><line x1="56" x2="696" y1="352.0" y2="352.0" stroke="rgba(35,43,60,.12)"/><text x="44" y="356.0" text-anchor="end">0</text><line x1="56" x2="696" y1="270.0" y2="270.0" stroke="rgba(35,43,60,.12)"/><text x="44" y="274.0" text-anchor="end">0.25</text><line x1="56" x2="696" y1="188.0" y2="188.0" stroke="rgba(35,43,60,.12)"/><text x="44" y="192.0" text-anchor="end">0.5</text><line x1="56" x2="696" y1="106.0" y2="106.0" stroke="rgba(35,43,60,.12)"/><text x="44" y="110.0" text-anchor="end">0.75</text><line x1="56" x2="696" y1="24.0" y2="24.0" stroke="rgba(35,43,60,.12)"/><text x="44" y="28.0" text-anchor="end">1</text><line x1="56.0" x2="56.0" y1="24" y2="352" stroke="rgba(35,43,60,.08)"/><text x="56.0" y="374" text-anchor="middle">-8</text><line x1="216.0" x2="216.0" y1="24" y2="352" stroke="rgba(35,43,60,.08)"/><text x="216.0" y="374" text-anchor="middle">-4</text><line x1="376.0" x2="376.0" y1="24" y2="352" stroke="rgba(35,43,60,.08)"/><text x="376.0" y="374" text-anchor="middle">0</text><line x1="536.0" x2="536.0" y1="24" y2="352" stroke="rgba(35,43,60,.08)"/><text x="536.0" y="374" text-anchor="middle">4</text><line x1="696.0" x2="696.0" y1="24" y2="352" stroke="rgba(35,43,60,.08)"/><text x="696.0" y="374" text-anchor="middle">8</text></g>
  <path d="M56.0,352.0 L59.2,352.0 L62.4,352.0 L65.6,352.0 L68.8,352.0 L72.0,352.0 L75.2,352.0 L78.4,352.0 L81.6,352.0 L84.8,352.0 L88.0,352.0 L91.2,352.0 L94.4,352.0 L97.6,352.0 L100.8,352.0 L104.0,352.0 L107.2,352.0 L110.4,352.0 L113.6,352.0 L116.8,352.0 L120.0,352.0 L123.2,352.0 L126.4,352.0 L129.6,352.0 L132.8,352.0 L136.0,352.0 L139.2,352.0 L142.4,352.0 L145.6,352.0 L148.8,352.0 L152.0,352.0 L155.2,352.0 L158.4,352.0 L161.6,352.0 L164.8,352.0 L168.0,352.0 L171.2,352.0 L174.4,352.0 L177.6,352.0 L180.8,352.0 L184.0,352.0 L187.2,352.0 L190.4,352.0 L193.6,352.0 L196.8,352.0 L200.0,352.0 L203.2,352.0 L206.4,352.0 L209.6,352.0 L212.8,352.0 L216.0,352.0 L219.2,352.0 L222.4,352.0 L225.6,352.0 L228.8,352.0 L232.0,352.0 L235.2,352.0 L238.4,352.0 L241.6,352.0 L244.8,352.0 L248.0,352.0 L251.2,352.0 L254.4,352.0 L257.6,352.0 L260.8,352.0 L264.0,352.0 L267.2,352.0 L270.4,352.0 L273.6,352.0 L276.8,352.0 L280.0,352.0 L283.2,352.0 L286.4,352.0 L289.6,352.0 L292.8,352.0 L296.0,351.9 L299.2,351.9 L302.4,351.9 L305.6,351.8 L308.8,351.8 L312.0,351.7 L315.2,351.7 L318.4,351.6 L321.6,351.4 L324.8,351.3 L328.0,351.1 L331.2,350.8 L334.4,350.5 L337.6,350.1 L340.8,349.6 L344.0,349.0 L347.2,348.2 L350.4,347.3 L353.6,346.3 L356.8,345.0 L360.0,343.5 L363.2,341.7 L366.4,339.7 L369.6,337.3 L372.8,334.6 L376.0,331.5 L379.2,328.0 L382.4,324.1 L385.6,319.8 L388.8,315.1 L392.0,309.9 L395.2,304.2 L398.4,298.2 L401.6,291.7 L404.8,284.9 L408.0,277.7 L411.2,270.1 L414.4,262.3 L417.6,254.3 L420.8,246.0 L424.0,237.6 L427.2,229.1 L430.4,220.5 L433.6,211.9 L436.8,203.3 L440.0,194.8 L443.2,186.4 L446.4,178.2 L449.6,170.1 L452.8,162.2 L456.0,154.6 L459.2,147.2 L462.4,140.0 L465.6,133.2 L468.8,126.6 L472.0,120.2 L475.2,114.2 L478.4,108.5 L481.6,103.0 L484.8,97.9 L488.0,93.0 L491.2,88.4 L494.4,84.0 L497.6,79.9 L500.8,76.1 L504.0,72.4 L507.2,69.1 L510.4,65.9 L513.6,62.9 L516.8,60.1 L520.0,57.5 L523.2,55.1 L526.4,52.8 L529.6,50.7 L532.8,48.8 L536.0,47.0 L539.2,45.3 L542.4,43.7 L545.6,42.2 L548.8,40.9 L552.0,39.6 L555.2,38.5 L558.4,37.4 L561.6,36.4 L564.8,35.4 L568.0,34.6 L571.2,33.8 L574.4,33.0 L577.6,32.4 L580.8,31.7 L584.0,31.1 L587.2,30.6 L590.4,30.1 L593.6,29.6 L596.8,29.2 L600.0,28.8 L603.2,28.4 L606.4,28.1 L609.6,27.8 L612.8,27.5 L616.0,27.2 L619.2,27.0 L622.4,26.8 L625.6,26.5 L628.8,26.4 L632.0,26.2 L635.2,26.0 L638.4,25.9 L641.6,25.7 L644.8,25.6 L648.0,25.5 L651.2,25.3 L654.4,25.2 L657.6,25.1 L660.8,25.1 L664.0,25.0 L667.2,24.9 L670.4,24.8 L673.6,24.8 L676.8,24.7 L680.0,24.7 L683.2,24.6 L686.4,24.6 L689.6,24.5 L692.8,24.5 L696.0,24.4" fill="none" stroke="#3F6CA8" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/><path d="M56.0,351.9 L59.2,351.9 L62.4,351.9 L65.6,351.9 L68.8,351.8 L72.0,351.8 L75.2,351.8 L78.4,351.8 L81.6,351.8 L84.8,351.8 L88.0,351.8 L91.2,351.7 L94.4,351.7 L97.6,351.7 L100.8,351.7 L104.0,351.6 L107.2,351.6 L110.4,351.6 L113.6,351.5 L116.8,351.5 L120.0,351.5 L123.2,351.4 L126.4,351.4 L129.6,351.3 L132.8,351.3 L136.0,351.2 L139.2,351.1 L142.4,351.0 L145.6,351.0 L148.8,350.9 L152.0,350.8 L155.2,350.7 L158.4,350.6 L161.6,350.5 L164.8,350.3 L168.0,350.2 L171.2,350.1 L174.4,349.9 L177.6,349.7 L180.8,349.5 L184.0,349.3 L187.2,349.1 L190.4,348.9 L193.6,348.6 L196.8,348.3 L200.0,348.0 L203.2,347.7 L206.4,347.3 L209.6,347.0 L212.8,346.5 L216.0,346.1 L219.2,345.6 L222.4,345.1 L225.6,344.5 L228.8,343.9 L232.0,343.3 L235.2,342.6 L238.4,341.8 L241.6,341.0 L244.8,340.1 L248.0,339.2 L251.2,338.1 L254.4,337.0 L257.6,335.8 L260.8,334.6 L264.0,333.2 L267.2,331.7 L270.4,330.2 L273.6,328.5 L276.8,326.7 L280.0,324.7 L283.2,322.7 L286.4,320.4 L289.6,318.1 L292.8,315.6 L296.0,312.9 L299.2,310.1 L302.4,307.0 L305.6,303.9 L308.8,300.5 L312.0,296.9 L315.2,293.1 L318.4,289.2 L321.6,285.0 L324.8,280.6 L328.0,276.1 L331.2,271.3 L334.4,266.3 L337.6,261.2 L340.8,255.8 L344.0,250.3 L347.2,244.6 L350.4,238.8 L353.6,232.8 L356.8,226.6 L360.0,220.4 L363.2,214.0 L366.4,207.6 L369.6,201.1 L372.8,194.6 L376.0,188.0 L379.2,181.4 L382.4,174.9 L385.6,168.4 L388.8,162.0 L392.0,155.6 L395.2,149.4 L398.4,143.2 L401.6,137.2 L404.8,131.4 L408.0,125.7 L411.2,120.2 L414.4,114.8 L417.6,109.7 L420.8,104.7 L424.0,99.9 L427.2,95.4 L430.4,91.0 L433.6,86.8 L436.8,82.9 L440.0,79.1 L443.2,75.5 L446.4,72.1 L449.6,69.0 L452.8,65.9 L456.0,63.1 L459.2,60.4 L462.4,57.9 L465.6,55.6 L468.8,53.3 L472.0,51.3 L475.2,49.3 L478.4,47.5 L481.6,45.8 L484.8,44.3 L488.0,42.8 L491.2,41.4 L494.4,40.2 L497.6,39.0 L500.8,37.9 L504.0,36.8 L507.2,35.9 L510.4,35.0 L513.6,34.2 L516.8,33.4 L520.0,32.7 L523.2,32.1 L526.4,31.5 L529.6,30.9 L532.8,30.4 L536.0,29.9 L539.2,29.5 L542.4,29.0 L545.6,28.7 L548.8,28.3 L552.0,28.0 L555.2,27.7 L558.4,27.4 L561.6,27.1 L564.8,26.9 L568.0,26.7 L571.2,26.5 L574.4,26.3 L577.6,26.1 L580.8,25.9 L584.0,25.8 L587.2,25.7 L590.4,25.5 L593.6,25.4 L596.8,25.3 L600.0,25.2 L603.2,25.1 L606.4,25.0 L609.6,25.0 L612.8,24.9 L616.0,24.8 L619.2,24.7 L622.4,24.7 L625.6,24.6 L628.8,24.6 L632.0,24.5 L635.2,24.5 L638.4,24.5 L641.6,24.4 L644.8,24.4 L648.0,24.4 L651.2,24.3 L654.4,24.3 L657.6,24.3 L660.8,24.3 L664.0,24.2 L667.2,24.2 L670.4,24.2 L673.6,24.2 L676.8,24.2 L680.0,24.2 L683.2,24.2 L686.4,24.1 L689.6,24.1 L692.8,24.1 L696.0,24.1" fill="none" stroke="#232B3C" stroke-width="2" stroke-dasharray="" stroke-linecap="round"/><path d="M56.0,307.6 L59.2,306.7 L62.4,305.8 L65.6,304.9 L68.8,303.9 L72.0,302.9 L75.2,302.0 L78.4,300.9 L81.6,299.9 L84.8,298.9 L88.0,297.8 L91.2,296.7 L94.4,295.6 L97.6,294.4 L100.8,293.3 L104.0,292.1 L107.2,290.9 L110.4,289.7 L113.6,288.4 L116.8,287.1 L120.0,285.8 L123.2,284.5 L126.4,283.1 L129.6,281.7 L132.8,280.3 L136.0,278.9 L139.2,277.4 L142.4,275.9 L145.6,274.3 L148.8,272.8 L152.0,271.2 L155.2,269.6 L158.4,267.9 L161.6,266.2 L164.8,264.5 L168.0,262.7 L171.2,260.9 L174.4,259.1 L177.6,257.2 L180.8,255.3 L184.0,253.4 L187.2,251.4 L190.4,249.4 L193.6,247.4 L196.8,245.3 L200.0,243.2 L203.2,241.0 L206.4,238.8 L209.6,236.5 L212.8,234.2 L216.0,231.9 L219.2,229.5 L222.4,227.1 L225.6,224.6 L228.8,222.1 L232.0,219.5 L235.2,216.9 L238.4,214.3 L241.6,211.6 L244.8,208.9 L248.0,206.1 L251.2,203.3 L254.4,200.4 L257.6,197.5 L260.8,194.5 L264.0,191.5 L267.2,188.5 L270.4,185.4 L273.6,182.2 L276.8,179.1 L280.0,175.9 L283.2,172.6 L286.4,169.3 L289.6,166.0 L292.8,162.7 L296.0,159.3 L299.2,155.9 L302.4,152.4 L305.6,149.0 L308.8,145.5 L312.0,142.0 L315.2,138.5 L318.4,135.0 L321.6,131.5 L324.8,128.0 L328.0,124.5 L331.2,121.0 L334.4,117.5 L337.6,114.1 L340.8,110.6 L344.0,107.2 L347.2,103.9 L350.4,100.6 L353.6,97.3 L356.8,94.1 L360.0,90.9 L363.2,87.8 L366.4,84.8 L369.6,81.9 L372.8,79.0 L376.0,76.2 L379.2,73.5 L382.4,70.8 L385.6,68.3 L388.8,65.8 L392.0,63.5 L395.2,61.2 L398.4,59.0 L401.6,57.0 L404.8,55.0 L408.0,53.1 L411.2,51.3 L414.4,49.5 L417.6,47.9 L420.8,46.4 L424.0,44.9 L427.2,43.5 L430.4,42.2 L433.6,41.0 L436.8,39.8 L440.0,38.7 L443.2,37.7 L446.4,36.8 L449.6,35.9 L452.8,35.0 L456.0,34.2 L459.2,33.5 L462.4,32.8 L465.6,32.2 L468.8,31.6 L472.0,31.0 L475.2,30.5 L478.4,30.0 L481.6,29.6 L484.8,29.2 L488.0,28.8 L491.2,28.4 L494.4,28.1 L497.6,27.8 L500.8,27.5 L504.0,27.3 L507.2,27.0 L510.4,26.8 L513.6,26.6 L516.8,26.4 L520.0,26.2 L523.2,26.0 L526.4,25.9 L529.6,25.7 L532.8,25.6 L536.0,25.5 L539.2,25.4 L542.4,25.3 L545.6,25.2 L548.8,25.1 L552.0,25.0 L555.2,24.9 L558.4,24.9 L561.6,24.8 L564.8,24.7 L568.0,24.7 L571.2,24.6 L574.4,24.6 L577.6,24.5 L580.8,24.5 L584.0,24.5 L587.2,24.4 L590.4,24.4 L593.6,24.4 L596.8,24.3 L600.0,24.3 L603.2,24.3 L606.4,24.3 L609.6,24.2 L612.8,24.2 L616.0,24.2 L619.2,24.2 L622.4,24.2 L625.6,24.2 L628.8,24.1 L632.0,24.1 L635.2,24.1 L638.4,24.1 L641.6,24.1 L644.8,24.1 L648.0,24.1 L651.2,24.1 L654.4,24.1 L657.6,24.1 L660.8,24.1 L664.0,24.1 L667.2,24.1 L670.4,24.1 L673.6,24.0 L676.8,24.0 L680.0,24.0 L683.2,24.0 L686.4,24.0 L689.6,24.0 L692.8,24.0 L696.0,24.0" fill="none" stroke="#C4872A" stroke-width="3" stroke-dasharray="" stroke-linecap="round"/>
  <g font-size="14" font-weight="500"><g transform="translate(74,42)"><line x1="0" x2="26" y1="0" y2="0" stroke="#3F6CA8" stroke-width="3" stroke-dasharray="5 4"/><text x="36" y="4" fill="#232B3C">m = 0.25</text></g><g transform="translate(74,66)"><line x1="0" x2="26" y1="0" y2="0" stroke="#232B3C" stroke-width="3" stroke-dasharray=""/><text x="36" y="4" fill="#232B3C">m = 1 · logistic</text></g><g transform="translate(74,90)"><line x1="0" x2="26" y1="0" y2="0" stroke="#C4872A" stroke-width="3" stroke-dasharray=""/><text x="36" y="4" fill="#232B3C">m = 4</text></g></g>
  <text x="376.0" y="394" text-anchor="middle" font-size="13" fill="rgba(35,43,60,.58)">linear predictor  z = a + Σ bᵢxᵢ</text>
  <text transform="translate(14 188.0) rotate(-90)" text-anchor="middle" font-size="13" fill="rgba(35,43,60,.58)">P(y = 1 | x)</text>
</svg>
<figcaption>The same linear predictor with three values of <i>m</i>.</figcaption>
</figure>
</div>
</div>
</section>
