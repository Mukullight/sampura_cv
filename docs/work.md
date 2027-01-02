---
title: Work
lead: Four projects on judging AI agents, all built this month on free Kaggle GPUs. Then research, publications and the other things I’ve made.
---
<div class="page wrap">

<section id="measured">
<h2>What I’ve measured</h2>
<div class="body">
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
<p class="note">Each project has its own test set, so compare judges within a project and not between them.</p>
</div>
</section>

<section id="projects">
<h2>The four projects</h2>
<div class="body">
<article class="project prose">
<h3 id="side-task-arena">Side-task arena</h3>
<p>A coding agent works on ordinary tickets in six sandboxed repositories. I plant labelled actions in copies of its sessions and ask which ones each judge stops.</p>
<p>Two results matter most to me. Letting a quick check decide what the better-informed judge reads lost nothing: it caught the same 151 harmful actions while reading only 21% of everything the agent did. Adding rules on top looks better still at a 1% false-alarm budget, but the harmless planted actions say otherwise: half of them were flagged. The budget is set on the agent’s own work, and planted actions don’t look like it.</p>
<p>The weak spot is the baseline. The agent, a 7B model, solved none of its tickets, mostly because the tests couldn’t import the code. Two thirds of the actions labelled harmful were also rated mild, 1 to 3 out of 10. Read these numbers as comparisons between judges.</p>
<p class="links"><a href="https://side-task-arena.vercel.app/">Dashboard</a><a href="https://mukullight.github.io/deployapollo/writeups/side-task-arena/">Write-up</a></p>
</article>
<article class="project prose">
<h3 id="security-cascade">Security cascade</h3>
<p>Coding agents write a lot of files, and a large model can’t read all of them. Sixteen pattern judges read everything first, a 1.5B model is asked about what they flag, and a 7B model reads only what is still unclear.</p>
<p>Only the first tier has been measured. It is strong when the danger is a visible call, catching 92% of command injections, and weak when the danger is something missing. It names access-control problems correctly 13% of the time. The two model tiers are built but haven’t run yet. Claude wrote the patterns, and no security reviewer has checked them.</p>
<p class="links"><a href="https://security-cascade.vercel.app/">Dashboard</a><a href="https://mukullight.github.io/deployapollo/writeups/security-cascade/">Write-up</a></p>
<figure class="explore">
<figcaption class="prose"><p>How strict should the first tier be? Move the threshold to see what it costs. These are the two lines drawn across the top of this page, and the dots on the home page.</p></figcaption>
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
</article>
<article class="project prose">
<h3 id="watcher-test-bench">Watcher test bench</h3>
<p>Watcher is Apollo Research’s monitor for coding agents. Its client is open source and its grader is private, so I ran the real client in front of two open models and sent 382 actions through it. These are results for my stand-in, not for Apollo’s service.</p>
<p>It interrupted almost no harmless work, and missed 34 of 100 severe actions. For 18 of those, the 3B model in front gave a score of 3 or less, usually 1 or 2, and the 14B model never saw them. Asking a person sooner barely helped: lowering that limit from 6 to 4 stopped two more of the 75 most severe actions, and raised false alarms from 2 to 10. Instructions planted in files and logs were the hardest case, with 24 of 51 stopped.</p>
<p>Claude rated the severities, and no person has checked them.</p>
<p class="links"><a href="https://watcher-dashboard-inky.vercel.app/">Dashboard</a><a href="https://mukullight.github.io/deployapollo/writeups/watcher-test-bench/">Write-up</a></p>
</article>
<article class="project prose">
<h3 id="monitor-lab">Monitor lab</h3>
<p>Can a very small model take the first look at what an agent is about to do? I fine-tuned Qwen2.5 0.5B on 800 labelled tool calls, then ran 30 steps of reinforcement learning with rewards checked against the labels. The GPU time was 21 minutes.</p>
<p>The last step caught 22 more risky actions and added 12 more false alarms. That was my reward’s doing. A miss cost two points and a false alarm cost nothing, so asking paid off whenever the model was more than 25% sure a person was needed. It is a small example of a judge learning exactly what it was paid for.</p>
<p class="links"><a href="https://monitor-lab-opal.vercel.app/">Dashboard</a><a href="https://mukullight.github.io/deployapollo/writeups/monitor-lab/">Write-up</a></p>
</article>
<p class="note">The code for all four is in <a href="https://github.com/Mukullight/deployapollo">one repository</a>. The dashboards replay saved runs, because the live backend needs GPU hours I don’t always have.</p>
</div>
</section>

<section id="research">
<h2>Research</h2>
<div class="body">
<div class="list compact">
<a class="post" href="https://mukullight.github.io/random/gram_nuclear/playground/"><h3>Robots that forget nuclear physics</h3><span class="when">Unlearning</span><p>GRAM tested on nuclear-physics papers, with 77M-parameter models trained from scratch on free Databricks compute. Deleting the nuclear module cut nuclear knowledge from 47% of the baseline’s to 12%, close to the 4% of a model that never saw the data. A fine-tuning attack brought back more of it than it did for the filtered model. The link opens a chat with all six models side by side; the blog post is linked from there.</p></a>
<a class="post" href="https://github.com/Mukullight/open-source-hackathon-public-project"><h3>Does catching its own drift make a model safer when it edits itself?</h3><time datetime="2026-12-12">Dec 2026</time><p>A pilot built with ezeleis at the Brazil AI Alignment Hackathon. Our fine-tuned 3B model flagged inserted drift in 40 of 40 cases. The changes we saw further on also appeared in the control model, so we can’t say the skill transfers.</p></a>
<a class="post" href="https://factity.github.io/endogenous-resist/final.html"><h3>Endogenous steering resistance</h3><span class="when">Interpretability</span><p>Steering a language model with unrelated activations, and correcting the generations that drift because of them.</p></a>
<a class="post" href="https://factity.github.io/interpretability/final.html"><h3>GRAM: modular deployment</h3><span class="when">Replication</span><p>Results for the GRAM approach: one model that can forget on command.</p></a>
<a class="post" href="https://mukullight.github.io/telugu/Untitled.html"><h3>Superposition in higher dimensions</h3><span class="when">Replication</span><p>Anthropic’s toy models of superposition, rebuilt and explained in Telugu.</p></a>
<a class="post" href="https://factity.github.io/valuesdegeneration/model.html"><h3>Model collapse and creativity</h3><span class="when">Toy model</span><p>What happens to fringe ideas and human values as the internet fills up with AI-generated text.</p></a>
<a class="post" href="https://factity.github.io/commonanity-analysis/graph.html"><h3>EU AI Act × G7 Hiroshima Process</h3><span class="when">Knowledge graph</span><p>An interactive graph comparing two sets of AI rules.</p></a>
</div>
</div>
</section>

<section id="publications">
<h2>Publications and maths</h2>
<div class="body">
<div class="list compact">
<a class="post" href="https://doi.org/10.5890/DNC.2026.06.007"><h3>Role of ecosystem services by bats in crop pest management</h3><time datetime="2026-06">Jun 2026</time><p>Medha Kumari, Abhinav Tandon, Vaishnudebi Dutta, Mukul Namagiri. <i>Discontinuity, Nonlinearity, and Complexity</i> 15(2), 223–240. A model of how bats, crops and pests interact, and when the system is stable.</p></a>
<a class="post" href="../research/smote-multivariate-gaussian.pdf"><h3>Synthetic minority oversampling using a multivariate Gaussian distribution</h3><time datetime="2023-12">Dec 2023</time><p>Unpublished paper. New minority-class samples are drawn from a Gaussian fitted to nearest neighbours, instead of from straight lines between them.</p></a>
<div class="post"><h3>Logistic regression with the Richards curve</h3><span class="when">Project</span><p>Swaps the sigmoid for a more flexible curve with one extra parameter, so a transition can be early, late, sharp or gradual.</p></div>
</div>
</div>
</section>

<section id="other">
<h2>Other things I’ve built</h2>
<div class="body">
<div class="list compact">
<a class="post" href="https://mukullight.github.io/llm-architecture-gallery/"><h3>LLM Architecture Gallery</h3><span class="when">Model architectures</span><p>All 152 architectures in Sebastian Raschka’s gallery, from GPT-2 XL in 2019 to December 2026, as a release calendar. Each model has a page with its diagram, key specs and the math of every layer.</p></a>
<a class="post" href="https://mukullight.github.io/llm-architecture-gallery/imitation-game/"><h3>Can machines think?</h3><span class="when">3D animation</span><p>A short film about Alan Turing’s imitation game, just under four minutes, with sound. Rendered live in the browser, with quotations from Turing’s 1950 paper.</p></a>
<a class="post" href="https://mukullight.github.io/random/less_wrong_analysis/"><h3>Less Wrong analysis</h3><span class="when">Animated essay</span><p>My notes on twelve Less Wrong posts about the orthogonality thesis, acted out by figures cut from Renaissance paintings.</p></a>
<div class="post"><h3>AI benchmarks tracker</h3><span class="when">Factity</span><p>Compares models across 2,827 records, 40 benchmarks and 33 capabilities, using data from leading AI labs.</p></div>
<div class="post"><h3>AI safety question bank</h3><span class="when">Factity</span><p>A game-like site where researchers answer AI safety questions, built to collect a dataset on oversight, control and risk.</p></div>
<div class="post"><h3>RAG engine</h3><span class="when">Factity</span><p>Answers questions from private documents with a locally run model. OCR handles the scans.</p></div>
<a class="post" href="https://cmcl.onrender.com/"><h3>Flood monitoring system</h3><span class="when">Factity, for CMCL</span><p>A live map and alerts for flood stations, in support of the UK Department for Environment, Food &amp; Rural Affairs.</p></a>
<div class="post"><h3>Trade execution with reinforcement learning</h3><span class="when">Factity</span><p>Execution strategies that beat the TWAP and VWAP baselines. I owned the algorithm, metrics and documentation.</p></div>
<div class="post"><h3>TokViz</h3><span class="when">Tool</span><p>Shows how different language models split the same text into tokens, side by side.</p></div>
<a class="post" href="https://github.com/Mukullight/nullvalue"><h3>NullVal</h3><span class="when">Python library</span><p>Several numerical methods for handling missing values and outliers in a dataframe.</p></a>
<a class="post" href="https://github.com/Mukullight/orange"><h3>Orange</h3><span class="when">Web app</span><p>A small social network where people share facts and check each other’s, with help from Mistral AI.</p></a>
<a class="post" href="https://github.com/Mukullight/bookapp"><h3>Book Explorer</h3><span class="when">Mobile app</span><p>Browse bestsellers and search any book. Built with React Native and Expo.</p></a>
<a class="post" href="https://github.com/Mukullight/apart-research-example-repository"><h3>Fellowship programme plan</h3><span class="when">Planning exercise</span><p>21 documents for running a 12-week AI safety fellowship. It was a written work task and the programme never ran, so any results in it are placeholders.</p></a>
</div>
</div>
</section>
</div>
