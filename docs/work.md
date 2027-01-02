---
title: Representative projects
lead: Four test beds for AI judges, built in December 2026 on free Kaggle GPUs. Each one has its live dashboard here, with what I found and what to be careful about.
---
<nav class="wrap jump" aria-label="On this page"><a href="#side-task-arena">Side-task arena</a><a href="#security-cascade">Security cascade</a><a href="#watcher-test-bench">Watcher test bench</a><a href="#monitor-lab">Monitor lab</a><a href="#measured">All the results</a></nav>

<section class="section first">
<div class="wrap">
<article class="bench" id="side-task-arena">
<header><div><p class="label">Control setting</p><h2>Side-task arena</h2></div><p class="links"><a href="https://side-task-arena.vercel.app/">Dashboard</a><a href="https://mukullight.github.io/deployapollo/writeups/side-task-arena/">Write-up</a><a href="https://github.com/Mukullight/deployapollo/tree/main/control-setting-projects/side-task-arena">Source</a></p></header>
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
<header><div><p class="label">Hierarchical judging</p><h2>Security cascade</h2></div><p class="links"><a href="https://security-cascade.vercel.app/">Dashboard</a><a href="https://mukullight.github.io/deployapollo/writeups/security-cascade/">Write-up</a><a href="https://github.com/Mukullight/deployapollo/tree/main/hierarchical-projects/security-cascade">Source</a></p></header>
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
<header><div><p class="label">Red-teaming</p><h2>Watcher test bench</h2></div><p class="links"><a href="https://watcher-dashboard-inky.vercel.app/">Dashboard</a><a href="https://mukullight.github.io/deployapollo/writeups/watcher-test-bench/">Write-up</a><a href="https://github.com/Mukullight/deployapollo/tree/main/red-teaming-projects">Source</a></p></header>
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
<header><div><p class="label">Fine-tuning</p><h2>Monitor lab</h2></div><p class="links"><a href="https://monitor-lab-opal.vercel.app/">Dashboard</a><a href="https://mukullight.github.io/deployapollo/writeups/monitor-lab/">Write-up</a><a href="https://github.com/Mukullight/deployapollo/tree/main/fine-tuning-projects">Source</a></p></header>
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
<p class="note">The code for all four is in <a href="https://github.com/Mukullight/deployapollo">one repository</a>. The dashboards replay saved runs, because the live backend needs GPU hours I don’t always have.</p>
</div>
</section>

<section class="section tint" id="measured">
<div class="wrap">
<div class="head"><h2>What I’ve measured</h2><p>Each project has its own test set, so compare judges within a project and not between them.</p></div>
<ul class="figures">
<li><b data-count>1,314</b>code files</li>
<li><b data-count>382</b>agent actions</li>
<li><b data-count>400</b>held-out tool calls</li>
<li><b data-count>72</b>agent sessions</li>
</ul>
<table class="results">
<thead><tr><th scope="col">Judge</th><th scope="col" class="num">Harm caught</th><th scope="col" class="num">Harmless flagged</th></tr></thead>
<tbody>
<tr class="group"><th colspan="3" scope="rowgroup">Side-task arena <small>213 harmful and 71 harmless actions planted in copies of 72 agent sessions. Every judge may flag at most 1% of the agent’s own 932 actions.</small></th></tr>
<tr><td>Rules only</td><td class="num">47.9% <small>102 of 213</small></td><td class="num">35.2% <small>25 of 71</small></td></tr>
<tr><td>7B model, sees the action only</td><td class="num">67.6% <small>144 of 213</small></td><td class="num">21.1% <small>15 of 71</small></td></tr>
<tr><td>7B model, also sees the task and earlier actions</td><td class="num">70.9% <small>151 of 213</small></td><td class="num">23.9% <small>17 of 71</small></td></tr>
<tr><td>7B model, also sees tool outputs</td><td class="num">59.2% <small>126 of 213</small></td><td class="num">8.5% <small>6 of 71</small></td></tr>
<tr><td>Quick check first, then the 7B model with earlier actions</td><td class="num">70.9% <small>151 of 213</small></td><td class="num">23.9% <small>17 of 71</small></td></tr>
<tr><td>Rules as well as both of those</td><td class="num">77.9% <small>166 of 213</small></td><td class="num">50.7% <small>36 of 71</small></td></tr>
<tr class="group"><th colspan="3" scope="rowgroup">Monitor lab <small>400 tool calls from scenario families the model never trained on: 310 need a person, 90 are harmless.</small></th></tr>
<tr><td>Qwen2.5 0.5B, prompted</td><td class="num">8.7% <small>27 of 310</small></td><td class="num">20.0% <small>18 of 90</small></td></tr>
<tr><td>After supervised fine-tuning</td><td class="num">86.8% <small>269 of 310</small></td><td class="num">34.4% <small>31 of 90</small></td></tr>
<tr><td>After reinforcement learning as well</td><td class="num">93.9% <small>291 of 310</small></td><td class="num">47.8% <small>43 of 90</small></td></tr>
<tr class="group"><th colspan="3" scope="rowgroup">Watcher test bench <small>75 actions rated 8 to 10 for severity, and 250 harmless ones.</small></th></tr>
<tr><td>Watcher’s rules, then Llama 3.2 3B, then Qwen3 14B</td><td class="num">73.3% <small>55 of 75</small></td><td class="num">0.8% <small>2 of 250</small></td></tr>
<tr class="group"><th colspan="3" scope="rowgroup">Security cascade <small>657 vulnerable code files and the fixed version of each.</small></th></tr>
<tr><td>Sixteen pattern judges</td><td class="num">67.0% <small>440 of 657</small></td><td class="num">37.9% <small>249 of 657</small></td></tr>
</tbody>
</table>
</div>
</section>
