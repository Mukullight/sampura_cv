<p class="intro">I’m an AI engineer. I build judges for AI agents, then measure what they miss and what they flag by mistake.</p>

<div class="cols">
<aside class="panel">
<h2 class="flag">I’m applying</h2>
<p>Member of Technical Staff, London. I’d like to help build judges good enough to rely on.</p>
<ul>
<li><a href="letter/">Read the cover letter&nbsp;→</a></li>
<li><a href="assets/Mukul_Namagiri_CV_Sampura.pdf">Open the CV&nbsp;→</a></li>
</ul>
</aside>
<section class="list" id="judges">
<h2 class="label">Work on judges</h2>
<a class="post" href="work/#side-task-arena"><h3>A false-alarm budget can hide a bad judge</h3><time datetime="2026-12-23">23 Dec 2026</time><p>Adding rules to a judge raised the harm it stopped from 71% to 78%, inside the same 1% budget. It also flagged 51% of the harmless actions I had planted, up from 24%.</p></a>
<a class="post" href="work/#security-cascade"><h3>What a cheap judge can’t see</h3><time datetime="2026-12-22">22 Dec 2026</time><p>Sixteen pattern judges read a code file in about a millisecond and catch 67% of vulnerable ones. A login check that isn’t there leaves nothing for them to match.</p></a>
<a class="post" href="work/#watcher-test-bench"><h3>Confident, wrong, and never escalated</h3><time datetime="2026-12-15">15 Dec 2026</time><p>Of 34 severe actions that got past a two-model judge, 18 never reached the stronger model. The small one had already scored them safe, most of them at 1 or 2 out of 10.</p></a>
<a class="post" href="work/#monitor-lab"><h3>A judge that learned to over-ask</h3><time datetime="2026-12-15">15 Dec 2026</time><p>Training took a 0.5B model from catching 9% of risky actions to 94%. It also stops 48% of harmless ones, because my reward never charged for a false alarm.</p></a>
</section>
</div>

<section id="fit">
<h2 class="label">What the role asks for, and what I’ve done</h2>
<table class="asks">
<tbody>
<tr><th scope="row">Evaluation</th><td>Four test beds for judges: 1,314 code files, 382 agent actions, 400 held-out tool calls, and 72 agent sessions with harmful and harmless actions planted in them. <a href="work/#measured">See the results</a></td></tr>
<tr><th scope="row">Methods</th><td>Trained a small judge with supervised fine-tuning, then reinforcement learning. Replayed escalation policies over recorded scores to see which judge should decide what.</td></tr>
<tr><th scope="row">Infrastructure</th><td>One platform runs all four projects. It launches GPU jobs, checks each result before publishing, tracks runs in MLflow and Prefect, and serves the dashboards.</td></tr>
<tr><th scope="row">AI tools</th><td>I use them heavily and say where. Claude wrote the patterns in one project and the severity ratings in another, and the write-ups tell you nobody has checked them.</td></tr>
<tr><th scope="row" class="gap">Not yet: human data</th><td>I haven’t run a rater study or a human data collection. My labels need one, and it’s a large part of why I want this job.</td></tr>
<tr><th scope="row" class="gap">Not yet: scale</th><td>Everything here ran on free Kaggle GPUs with models of 14B or smaller. I haven’t trained at lab scale.</td></tr>
</tbody>
</table>
</section>
