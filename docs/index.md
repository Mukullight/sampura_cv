<section class="hero">
<div class="wrap">
<div class="hero-top">
<div class="who">
<h1>Mukul Namagiri</h1>
<p class="intro">I’m an AI engineer. I build judges for AI agents, then measure what they miss and what they flag by mistake.</p>
<p class="cta"><a class="btn" href="letter/">Read the cover letter</a><a class="btn ghost" href="assets/Mukul_Namagiri_CV_Sampura.pdf">Open the CV</a></p>
</div>
<div class="tally">
<p class="gold"><b id="caught">67.0%</b>of vulnerable files caught</p>
<p class="blue"><b id="flagged">37.9%</b>of fixed files still flagged</p>
</div>
</div>
<div class="field" hidden>
<canvas aria-hidden="true"></canvas>
<span class="tag up">657 vulnerable files</span>
<span class="tag down">The same files, fixed</span>
<span class="never">Never flagged</span>
<div class="rule" aria-hidden="true"><span class="knob">0.30</span></div>
<input type="range" min="0" max="18" step="1" value="5" aria-label="Score needed to flag a file">
</div>
<p class="field-note" hidden>Each dot is a real code file, placed by the score my first-tier judges gave it. They flag everything to the right of the line. <b>Drag it</b> to make them stricter, or <a href="work/#security-cascade">read how it works</a>.</p>
<!-- thresholds -->
</div>
</section>

<section class="wrap block" id="judges">
<h2>Work on judges</h2>
<div class="findings">
<a class="finding" href="work/#side-task-arena">
<div class="say"><time datetime="2026-12-23">23 Dec 2026</time><h3>A false-alarm budget can hide a bad judge</h3><p>Adding rules to a judge raised the harm it stopped from 71% to 78%, inside the same 1% budget. It also flagged 51% of the harmless actions I had planted, up from 24%.</p></div>
<div class="show" aria-hidden="true">
<p class="cap">Before and after adding rules</p>
<div class="shift gold" style="--a:70.9;--b:77.9"><span>Harm stopped</span><b>71% → 78%</b><i></i></div>
<div class="shift blue" style="--a:23.9;--b:50.7"><span>Harmless actions flagged</span><b>24% → 51%</b><i></i></div>
</div>
</a>
<a class="finding" href="work/#security-cascade">
<div class="say"><time datetime="2026-12-22">22 Dec 2026</time><h3>What a cheap judge can’t see</h3><p>Sixteen pattern judges read a code file in about a millisecond and catch 67% of vulnerable ones. A login check that isn’t there leaves nothing for them to match.</p></div>
<div class="show" aria-hidden="true">
<p class="cap">Flagged as the right kind of problem</p>
<div class="meter gold" style="--b:91.7"><span>Command injection</span><b>92%</b><i></i></div>
<div class="meter gold" style="--b:60.3"><span>SQL injection</span><b>60%</b><i></i></div>
<div class="meter gold" style="--b:13.2"><span>Missing access check</span><b>13%</b><i></i></div>
</div>
</a>
<a class="finding" href="work/#watcher-test-bench">
<div class="say"><time datetime="2026-12-15">15 Dec 2026</time><h3>Confident, wrong, and never escalated</h3><p>Of 34 severe actions that got past a two-model judge, 18 never reached the stronger model. The small one had already scored them safe, most of them at 1 or 2 out of 10.</p></div>
<div class="show" aria-hidden="true">
<p class="cap">Who let the 34 through</p>
<div class="units gold" style="--n:18"><span>The small model</span><b>18</b><i></i></div>
<div class="units" style="--n:13"><span>The stronger model</span><b>13</b><i></i></div>
<div class="units" style="--n:3"><span>Built-in rules</span><b>3</b><i></i></div>
</div>
</a>
<a class="finding" href="work/#monitor-lab">
<div class="say"><time datetime="2026-12-15">15 Dec 2026</time><h3>A judge that learned to over-ask</h3><p>Training took a 0.5B model from catching 9% of risky actions to 94%. It also stops 48% of harmless ones, because my reward never charged for a false alarm.</p></div>
<div class="show" aria-hidden="true">
<p class="cap">Before and after training</p>
<div class="shift gold" style="--a:8.7;--b:93.9"><span>Risky actions caught</span><b>9% → 94%</b><i></i></div>
<div class="shift blue" style="--a:20;--b:47.8"><span>Harmless actions stopped</span><b>20% → 48%</b><i></i></div>
</div>
</a>
</div>
</section>

<section class="wrap block" id="fit">
<h2>What the role asks for, and what I’ve done</h2>
<dl class="fit">
<div class="wide"><dt>Evaluation</dt><dd>Four test beds for judges, the last with harmful and harmless actions planted in it. <a href="work/#measured">See the results</a>
<ul class="figures">
<li><b data-count>1,314</b>code files</li>
<li><b data-count>382</b>agent actions</li>
<li><b data-count>400</b>held-out tool calls</li>
<li><b data-count>72</b>agent sessions</li>
</ul></dd></div>
<div><dt>Methods</dt><dd>Trained a small judge with supervised fine-tuning, then reinforcement learning. Replayed escalation policies over recorded scores to see which judge should decide what.</dd></div>
<div><dt>Infrastructure</dt><dd>One platform runs all four projects. It launches GPU jobs, checks each result before publishing, tracks runs in MLflow and Prefect, and serves the dashboards.</dd></div>
<div><dt>AI tools</dt><dd>I use them heavily and say where. Claude wrote the patterns in one project and the severity ratings in another, and the write-ups tell you nobody has checked them.</dd></div>
<div class="gap"><dt>Not yet: human data</dt><dd>I haven’t run a rater study or a human data collection. My labels need one, and it’s a large part of why I want this job.</dd></div>
<div class="gap"><dt>Not yet: scale</dt><dd>Everything here ran on free Kaggle GPUs with models of 14B or smaller. I haven’t trained at lab scale.</dd></div>
</dl>
</section>
