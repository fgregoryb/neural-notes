// Neural Notes — demo dataset
// 152 notes · 8 themes · connections with AI explanations

export const CLUSTER_NAMES = [
  'Attention & Focus',   // 0
  'Habits & Systems',    // 1
  'Reading Notes',       // 2
  'Creativity',          // 3
  'Learning & Memory',   // 4
  'Writing',             // 5
  'Tech & AI',           // 6
  'Mind & Meaning',      // 7
];

const TAG_POOLS = [
  ['focus', 'attention', 'distraction', 'deep-work', 'energy'],
  ['habits', 'systems', 'behavior', 'routine', 'willpower'],
  ['books', 'reading', 'synthesis', 'skepticism', 'philosophy'],
  ['creativity', 'ideas', 'constraints', 'play', 'originality'],
  ['learning', 'memory', 'practice', 'teaching', 'retention'],
  ['writing', 'editing', 'clarity', 'voice', 'publishing'],
  ['ai', 'tools', 'software', 'plain-text', 'automation'],
  ['meaning', 'stoicism', 'identity', 'emotion', 'values'],
];

// daysAgo range per cluster — Tech & AI is recent, Reading is older
const DATE_RANGE = [[5, 420], [10, 400], [60, 440], [3, 380], [30, 420], [5, 300], [0, 180], [90, 440]];

// Format: one note per line, "Title :: snippet". Sections start with "@<clusterIndex>".
const RAW = `
@0
Attention is a budget :: Every notification spends from the same account deep work draws on. Protecting the morning protects the balance.
Deep work blocks fail at the edges :: Long sessions rarely collapse in the middle. The leaks happen in the transitions in and out.
The cost of half-attention :: Podcast while writing means neither happened. Two half-attentions do not sum to one.
Boredom as a feature :: Reaching for the phone kills the incubation time my ideas apparently need. Boredom is the cocoon.
Context switching tax :: Gloria Mark's research, roughly 23 minutes to fully recover focus after an interruption. One Slack ping costs half an hour.
Phone in another room :: Mere presence of the device reduces available working memory, even face down, even off (Ward 2017). Distance is the only setting that works.
Attention residue :: Leroy's term. Thoughts of task A linger into task B. Close loops explicitly, write the next step down, then switch.
Single-tab browsing experiment :: Week two of one-tab-only. Anxiety down, reading depth way up. The tab bar was a to-do list of guilt.
Morning pages clear the cache :: Three pages of longhand dump before work. Whatever it is, it stops circling once it lands on paper.
Flow needs a clear edge :: Same desk, same playlist, timer visible. Flow does not start without a doorway to walk through.
Meetings are attention debt :: Every accepted invite is a loan taken out against tomorrow's focus, with interest paid in residue.
Silence is not neutral :: Total silence makes me restless. Coffee-shop murmur is my actual baseline. Know your noise floor.
The two-minute trap :: Quick tasks metastasize. Six two-minute tasks cost an hour once you count the switches. Batch them at 4pm.
Focus is downstream of sleep :: Tracked 30 days. Bad sleep predicts doomscrolling better than stress does. The willpower story was a decoy.
Ultradian rhythms :: Roughly 90-minute capacity waves. Ride the wave, stop fighting the trough — the trough is when to walk.
Email is other people's priorities :: An inbox-first morning outsources my agenda to whoever wrote last night.
Digital sabbath notes :: 24 hours offline. Day one restless and twitchy. Day two, ideas started arriving unprompted, like they had been queueing.
Attention shapes identity :: What I attend to repeatedly becomes what I am. William James knew this before the feed existed.
The myth of multitasking :: It is task-switching wearing productivity clothing. The brain serializes; only the marketing is parallel.
@1
Systems over goals :: Goals set direction, systems set velocity. The goal is the compass, the system is the legs.
Habit stacking works for small things :: Anchoring flossing to coffee works. Anchoring deep work to anything has failed three times. Size matters.
Two-day rule :: Never miss twice. One miss is an accident, two is the start of a new, worse habit.
Environment beats willpower :: Guitar on a stand gets played. Guitar in a case does not. I am not stronger than my room's layout.
Friction audit :: Listed every step between me and a run, cut seven to two. Running four times a week now. Effort was never the variable.
Identity-based habits :: 'I am a writer' outperforms 'I want to write'. Every rep is a vote for the person, not the outcome.
Streaks are double-edged :: The chain motivates right up until it breaks, then it demotivates twice as hard. Plan the broken-chain protocol in advance.
Weekly review checklist :: Inbox to zero, calendar scan, pick three priorities, name one thing to drop. The drop is the important part.
Default calendar :: Pre-deciding my evenings removed the nightly negotiation with myself. The negotiation was the exhausting part.
Keystone habits :: Exercise quietly fixed diet, sleep and mood without my trying to fix any of them. Some habits are load-bearing.
Implementation intentions :: 'If situation X, then I do Y' roughly doubles follow-through (Gollwitzer). Vagueness was the failure mode all along.
Habit graveyard :: Listed every habit I have abandoned. The pattern is embarrassing — all of them needed more than 20 minutes of setup.
Tiny habits, real compounding :: One percent better daily is a cliché that happens to also be arithmetic.
The reset ritual :: Sunday desk clear. Small physical act, disproportionate psychological reboot. The desk is a state variable.
Tracking changes the behavior :: What gets measured gets gamed, including by me, against me. Choose metrics I cannot cheat.
Seasonal systems :: Winter me and summer me need different routines. I keep designing for a person who exists half the year.
Procrastination is emotion regulation :: It is not laziness, it is avoidance of a feeling. Treat the feeling, not the schedule.
Make it satisfying :: Checking the box releases more dopamine than it has any right to. Exploit the bug.
Slack in the system :: Schedule at 70 percent capacity. Planning at 100 percent guarantees failure plus self-blame as a bonus.
@2
Thinking, Fast and Slow — gut-feel hiring :: Kahneman, unstructured interviews are System 1 cosplaying as judgment. Structure or noise, pick one.
Zettelkasten principle :: Ahrens, a note should be atomic — one idea, its own address, ready to link. The system thinks in the links, not the notes.
How to Read a Book — inspectional reading :: Adler, most books deserve twenty minutes, not twenty hours. Reading everything equally is reading nothing well.
Range — sampling beats early specializing :: Epstein, breadth first, match quality later. The head start of the specialist is a loan, not a gift.
Thinking in Systems — stocks and flows :: Meadows, behavior emerges from structure, not from events. Stop blaming the event.
The Shallows :: Carr, the medium rewires the reader. Hypertext trains skimming the way the page once trained sustained thought.
Deep Work — rare and valuable :: Newport's bet, the ability to focus is becoming scarce exactly as it becomes most valuable. A market inefficiency in attention.
Seneca on time :: We guard property fiercely and squander hours freely. 'On the Shortness of Life' rereads differently every year — the essay stands still, I move.
Antifragile — via negativa :: Taleb, improvement by removal. Subtract the harmful before adding the helpful. Most optimization is addition addiction.
Mindset claims I now distrust :: Growth mindset effect sizes keep shrinking on replication. Hold the inspiring findings the loosest.
Why We Sleep — caveats :: Gripping book, contested statistics. Note to self, check primary sources before repeating the scary numbers at dinner.
Pragmatism — William James :: Truth is what works. Uncomfortable, slippery, and more useful than most comfortable definitions.
A mediocre book with one great chapter :: Permission granted to mine books for parts. The chapter was worth the cover price; the rest was packaging.
Borges — The Library of Babel :: A library containing every possible book contains no information at all. Infinite content is indistinguishable from noise.
Annual reread list :: Five books I reread beat fifty I would skim. Rereading measures my change, not the book's.
Marginalia as conversation :: Arguing in pencil with the author is the actual reading. Clean books are unread books.
Reading queues are anxiety :: The antilibrary reframe — unread books are potential, not debt. The pile is an instrument, not an accusation.
Kahneman on regression to the mean :: Praise feels like it ruins performance and criticism feels like it fixes it, because extremes regress anyway. Coaching illusions everywhere.
Summaries lie :: A book's value is the hours spent inside it, not the bullet points extracted from it. The summary is the receipt, not the meal.
@3
Ideas arrive in the shower :: The default mode network needs idle hands. Schedule the idleness like it is a meeting, because it is.
Creativity is recombination :: Nothing new under the sun, but infinite new pairings of old light. Originality is a remix with good citations hidden.
Quantity breeds quality :: The ceramics class story — the group graded on quantity made the best pots. Volume is a quality strategy.
Steal like a collector :: Keep a swipe file. Taste is curated theft with a filing system.
Constraints unlock :: The four-chord song, the haiku, the one-color painting. The box is not the enemy of the idea, it is the mold.
The adjacent possible :: Kauffman by way of Johnson — each idea unlocks the ideas next door. You cannot skip rooms, but you can walk faster.
Walks without podcasts :: Every good idea this quarter happened on a silent walk. The data is in, the input jack must sometimes be empty.
Kill your darlings, keep a graveyard :: Deleted ideas go to a file, not the void. Half of them get resurrected wearing better clothes.
Creative slumps are data :: Dry spells follow input droughts with about a three-week lag. Refill before forcing output.
Play is research :: The unscheduled tinkering produced the project that paid for the year. Play is R&D that refuses to fill in timesheets.
Originality is undetected influence :: Mix distant fields, cite obscure sources, and the blend reads as invention.
The 10th idea :: The first nine answers are everyone's answers. Force the list to ten and the strange ones surface.
Morning versus evening creativity :: Analysis sharp at 9am, weird associations loose at 11pm. Two different employees, schedule them accordingly.
Make bad things on purpose :: A deliberately lousy first draft disarms perfectionism completely. You cannot fail at making a bad thing.
Side projects as compost :: Failed projects rot down into the soil the next one grows from. Nothing shipped is wasted, it is just slow.
Inspiration is for amateurs :: Chuck Close — the rest of us just show up and get to work. The muse respects office hours.
Cross-pollination notebook :: One page where cooking notes meet code notes meet garden notes. Borders are where the interesting things grow.
Defamiliarization :: Shklovsky — art exists to make the stone stony again. Look at the familiar thing slant until it turns strange.
Group brainstorms underperform :: Alone-then-share beats the brainstorm theater every time it has been measured. The whiteboard was a stage.
@4
Spaced repetition is unreasonably effective :: Anki flattened my forgetting curve in four weeks. The algorithm knows when I will forget before I do.
Retrieval beats rereading :: The testing effect — the struggle to recall is the rep that counts. Rereading is watching someone else lift.
The Feynman filter :: Explain it to a twelve-year-old or admit I do not actually get it. The simplification is the comprehension test.
Desirable difficulties :: Bjork — learning that feels easy is learning that evaporates. Discomfort is the receipt.
Memory palace experiment :: Twenty grocery items, one walk through my childhood home, flawless recall two days later. The brain is spatial first.
Interleaving feels worse, works better :: Blocked practice flatters, mixed practice teaches. The feeling of fluency is the least trustworthy signal in learning.
Notes are not knowledge :: Collecting feels like learning and is not. Only use makes it stick — the archive must be spent, not admired.
Sleep consolidates :: Cramming steals the night that would have stored the learning. Studying against sleep is a transaction with negative interest.
Elaborative interrogation :: Asking 'why would this be true?' roughly doubles retention of facts. Curiosity is a mnemonic.
Transfer is rare :: Chess does not make generals. Learning the actual domain beats training a proxy and praying.
Learning in public :: Publishing notes forces honesty about what I actually know versus what I recognize.
The generation effect :: Guessing before seeing the answer wires it deeper, even when the guess is wrong. Especially then.
Forgetting is a feature :: Pruning is the brain's compression algorithm. A memory that kept everything would retrieve nothing.
Beginner's mind expires fast :: Write down the confusions of week one. They are incomprehensible later and they are gold — the expert cannot see the stairs anymore.
Skill stacks :: Decent at three adjacent things beats great at one, anywhere the map is incomplete.
Tutor, course, book, video :: Feedback bandwidth ranks the formats. Passive formats are entertainment wearing education's badge.
Deliberate practice is uncomfortable :: If practice feels good, it is probably performance. The edge of failure is the only gym.
The protégé effect :: Preparing to teach beats studying to learn. The imaginary student asks better questions than I do.
Knowledge compounds across notes :: An old note answered this week's question before I finished asking it. The system is starting to pay interest.
@5
Writing is thinking, slowed down :: I do not know what I think until the draft argues back. The page is the debugger.
First drafts are private :: Write to find out, rewrite to be understood. Two jobs, two drafts, never the same sitting.
Kill the throat-clearing :: Delete the first paragraph. The essay almost always starts at paragraph two. The opener was for me, not the reader.
Sentence length is rhythm :: Vary it. Short. Then long, winding, deliberate, the kind that makes the next short one land.
Subject lines are theses :: If I cannot title it, I have not thought it. The headline is a compression test for the idea.
Plain words, precise claims :: Jargon is confusion wearing a lab coat. If the simple word feels exposing, that is the point.
Daily 300 words :: A quota tiny enough to keep on the worst day. The streak feeds the book; ambition was feeding the guilt.
Editing is a different person :: Write drunk on momentum, edit sober tomorrow. The two of them should never meet in the same hour.
Verbs carry the sentence :: Nouns describe, verbs move. Audit any limp paragraph for 'is' and watch it stand up.
Write for one reader :: The imagined crowd produces mush. One specific friend produces voice.
Outline after drafting :: The reverse outline exposes the skeleton the draft actually grew, which is never the one I planned.
Publish cadence over perfection :: Weekly shipping taught more in a quarter than monthly polishing taught in a year.
Metaphors are load-bearing :: Choose them early and carefully, they steer the argument silently. A bad metaphor argues against you from inside your own essay.
The reader's working memory :: One idea per sentence. Keep pronouns next to what they point at. The reader is juggling; stop throwing extra balls.
Notes to prose pipeline :: This essay assembled itself from eleven old notes in an afternoon. The writing happened months ago, in pieces.
Writing reveals gaps :: Every 'as everyone knows' in my draft marks a spot I have never actually verified. The hedge is a flag.
Voice is consistency of choices :: Diction, rhythm, stance — repeated until recognizable. Style is just decisions with a memory.
The courage of plain claims :: 'Perhaps', 'somewhat', 'arguably' — hedging is fear wearing politeness. Say the thing or cut it.
Ship, then think in public :: The comments on the rough essay rewrote my position better than three more private drafts would have.
@6
LLMs as thought partners :: The value is not the answers, it is being asked the better question back. A mirror that talks.
Embeddings are vibes, formalized :: Semantic distance matches my intuition of relatedness eerily well. Someone measured the vibes and shipped them.
The bitter lesson :: Sutton — general methods plus compute beat clever hand-engineering, every decade, again. Painful and load-bearing.
Prompting is specification :: Vague asks get vague answers, from models and from people. The prompt is a spec, write it like one.
AI summaries versus understanding :: Outsourcing the reading outsources the thinking. The summary arrives, the comprehension does not.
Local-first software :: My notes should outlive every company that hosts them. Sync is a feature, custody is a right.
Plain text endures :: Markdown files from 2014 still open everywhere. The app that made them died years ago. Format is destiny.
Automation's second-order effects :: Every automated task quietly atrophies the skill it replaced. Keep a manual day, like a fire drill.
RAG for a second brain :: Retrieval over my own notes beats a smarter model with no context. The corpus is the moat.
The agent loop :: Plan, act, observe, revise. The same loop as deliberate practice, running at machine speed.
Latency changes behavior :: Sub-second search means I actually search. Three seconds means I do not. UX thresholds are behavior switches.
Data gravity of personal knowledge :: Switching costs grow with every note. Choose formats, not apps — apps are temporary, files are not.
AI as mirror :: The model reflects my prompt back, amplified. Sloppy thinking in, confident sloppy thinking out.
Calm technology :: The best tools disappear into use. Notification badges are the exact opposite of calm, by design.
Versioning thought :: Git for prose. Reading diffs of my own opinions across a year is the closest thing I have to a time machine.
The capability overhang :: We underuse the tools we already have. The bottleneck moved from the model to the workflow years ago.
Compression as understanding :: A good abstraction is lossy compression that keeps exactly what matters. So is a good explanation.
Digital gardens versus streams :: Feeds optimize for now, gardens optimize for accumulation. I keep planting in one and scrolling the other.
Build small tools :: The 50-line script I actually wrote beats the perfect app I kept not finding.
@7
The self is a story :: Narrative identity — I am the editor, not the events. The events are non-negotiable; the cut is mine.
Negative visualization :: The Stoic premeditatio. Imagining the loss of the ordinary renews it. Gratitude with a backbone.
What I notice, I become :: Iris Murdoch — attention is the moral act, the rest follows. Where the gaze goes, the self leaks.
Hedonic adaptation :: The new thing becomes the baseline in six weeks, every time, without exception so far.
Awe resets the scale :: Big sky, old trees, deep time. Problems do not shrink, but the denominator grows.
Journaling as therapy-lite :: Naming the feeling halves it. Pennebaker's expressive writing studies put numbers on what the notebook already knew.
The arrival fallacy :: 'I will be happy when' has survived every single arrival intact. The horizon moves at exactly walking speed.
Solitude versus loneliness :: Chosen aloneness charges the battery, imposed aloneness drains it. Same room, opposite physics.
Memento mori, practically :: Counting remaining summers reorders the todo list faster than any productivity system ever has.
Flow and the disappearing self :: The best hours are the ones I do not remember being in. Self-consciousness is overhead.
Values audit :: The calendar and the credit card statement are the real values document. The aspirational list is fan fiction.
Enough is a decision :: The treadmill only stops when I define the finish line. No external event ever volunteers to be enough.
Meaning is made, not found :: The search metaphor misleads — it is a construction site, not an Easter egg hunt.
Anger is a signal, not a strategy :: It points accurately at the violated value and then immediately starts giving terrible advice.
The gap and the gain :: Measuring backward from where I started, instead of forward to the ideal, flips the same facts from debt to progress.
Rituals manufacture meaning :: The coffee, the walk, the Sunday call. Repetition plus intention equals significance, almost mechanically.
Envy is a compass :: It points at what I actually want, minus the permission to want it. Read it, then redirect it.
The view from above :: Marcus Aurelius' exercise — zoom out until today's crisis is a dot. Perspective as a practice, not a mood.
Self-compassion outperforms self-criticism :: The inner drill sergeant gets worse results than the inner coach, in studies and in my own logs.
`;

// ---- seeded rng ----
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---- parse notes ----
const NOTES = [];
{
  const rng = mulberry32(20260611);
  let cluster = 0;
  const perClusterIdx = {};
  for (const lineRaw of RAW.split('\n')) {
    const line = lineRaw.trim();
    if (!line) continue;
    if (line.startsWith('@')) { cluster = parseInt(line.slice(1), 10); continue; }
    const sep = line.indexOf(' :: ');
    const title = line.slice(0, sep);
    const snippet = line.slice(sep + 4);
    const id = NOTES.length + 1;
    const ci = (perClusterIdx[cluster] = (perClusterIdx[cluster] || 0) + 1);
    const pool = TAG_POOLS[cluster];
    const tags = [pool[ci % pool.length], pool[(ci * 2 + 1) % pool.length]];
    if (tags[0] === tags[1]) tags[1] = pool[(ci + 3) % pool.length];
    const [dMin, dMax] = DATE_RANGE[cluster];
    const daysAgo = Math.round(dMin + rng() * (dMax - dMin));
    const srcRoll = rng();
    const source = srcRoll < 0.72 ? 'manual' : srcRoll < 0.9 ? 'web clip' : 'voice';
    NOTES.push({ id, title, snippet, cluster, tags, daysAgo, source });
  }
}

export const ORPHAN_IDS = [12, 35, 53, 94, 144]; // notes with zero connections

// ---- hand-written cross-theme bridges [a, b, strength, kind, explanation] ----
const BRIDGES = [
  [4, 66, 88, 'link', "Both notes converge on the same mechanism from different ends: unstimulated time is when the default mode network does its associative work. One protects boredom as a principle; the other documents the payoff on silent walks."],
  [18, 142, 92, 'link', "A near-perfect echo across a century: William James and Iris Murdoch both claim that attention is constitutive — what you repeatedly attend to becomes who you are. You wrote these eight months apart without noticing."],
  [25, 140, 78, 'link', "Identity appears here as both engine and narrative: habits cast votes for a self, and the self edits those votes into a story. Each note is half of a feedback loop."],
  [47, 148, 85, 'link', "Seneca's complaint and your summer-counting are the same exercise at different resolutions: making finite time feel finite enough to act on."],
  [82, 105, 81, 'link', "The Feynman filter for understanding and 'plain words' for prose are one test wearing two outfits: if it cannot be said simply, it has not been thought clearly."],
  [41, 99, 90, 'link', "The Zettelkasten principle predicted exactly the experience this note records: atomic, linkable notes eventually start answering questions on their own. Theory, meet receipt."],
  [41, 86, 74, 'tension', "These notes pull in opposite directions. One celebrates the linked archive as a thinking system; the other warns that collecting masquerades as learning. You have not resolved whether the archive thinks or just accumulates."],
  [45, 128, 84, 'link', "Carr's claim that the medium rewires the reader is generalized here to all tools, note apps included. The second note quietly raises the stakes of the first."],
  [45, 8, 76, 'link', "Theory and experiment: The Shallows predicts that hypertext trains skimming, and your single-tab experiment measured the recovery when the hypertext was removed."],
  [59, 124, 87, 'link', "The same argument, pre- and post-AI: a summary is a receipt, not a meal — and automating the summarizing only industrializes the problem."],
  [62, 111, 80, 'link', "The ceramics-class finding and your weekly shipping cadence are the same bet: volume, with feedback, beats polish. One is the study, the other is your replication."],
  [73, 101, 79, 'link', "Both notes disarm perfectionism the same way — by changing what the first draft is for. A private draft and a deliberately bad one are both rehearsals, not performances."],
  [60, 17, 72, 'link', "The digital sabbath produced exactly what the shower note predicts: remove input, and ideas start arriving as if they had been queueing. Same mechanism, different doorway."],
  [97, 130, 70, 'link', "Plan, act, observe, revise — you described deliberate practice and the AI agent loop with the same four verbs, months apart. The parallel might be worth a note of its own."],
  [100, 120, 68, 'tension', "A live tension: one note says thinking happens in the slow friction of drafting; the other delegates the drafting to a model. If the friction is where the thinking lives, what exactly is being delegated?"],
  [100, 145, 75, 'link', "Writing as debugger and journaling as therapy-lite share a mechanism: externalizing a thought changes it. The page is doing the same job in both notes — only the subject differs."],
  [5, 131, 66, 'link', "Both notes are about thresholds where small frictions flip behavior: a 23-minute recovery cost and a 3-second search latency are the same economics at different scales."],
  [23, 134, 71, 'link', "Environment-beats-willpower is the personal version of calm technology: in both, the design of the surroundings — room or interface — quietly decides the behavior."],
  [36, 145, 73, 'link', "If procrastination is emotion regulation, then naming the feeling is the fix — which is precisely what the journaling note documents. Diagnosis in one note, treatment in the other."],
  [43, 95, 83, 'link', "Range's sampling argument and your skill-stack note agree: in unmapped territory, breadth compounds. The second note reads like a field application of the first."],
  [54, 92, 82, 'link', "Borges' infinite library and the brain's pruning describe the same truth from opposite ends: without forgetting — without selection — information is indistinguishable from noise."],
  [57, 68, 64, 'link', "The antilibrary and the input-drought note both treat unconsumed material as fuel rather than failure: the pile is potential, and slumps happen when the pile stops being fed."],
  [64, 39, 62, 'link', "Constraints unlock creativity; slack rescues schedules. Together they sketch a design rule you keep circling: bind the form, loosen the plan."],
  [106, 22, 77, 'link', "A 300-word quota survives bad days, and the two-day rule catches the days it does not. One note builds the habit's floor, the other its safety net."],
  [90, 119, 80, 'link', "Learning in public and shipping rough essays are the same wager: exposure forces honesty faster than private polish ever does."],
  [137, 92, 78, 'link', "Compression appears twice in your thinking: as the brain's pruning and as the soul of a good abstraction. Forgetting and understanding may be the same operation."],
  [114, 41, 86, 'link', "The essay that assembled itself from eleven old notes is the Zettelkasten promise fulfilled: writing as retrieval from a system that was thinking all along."],
  [149, 10, 74, 'link', "Flow needs a doorway in, and once inside, the self disappears. These two notes describe the entrance and the interior of the same room."],
  [16, 150, 65, 'link', "The inbox-first morning fails the values audit: both notes measure who actually sets your agenda, and neither answer is you."],
  [34, 49, 61, 'link', "A shared skepticism connects these: metrics get gamed and inspiring effect sizes shrink. You distrust measurement most exactly where it is most comforting."],
];

// ---- connections discovered when the user runs "Discover Connections" ----
export const FRESH_BRIDGES = [
  [133, 116, 76, 'link', "Newly surfaced: both notes describe instruments that reflect the quality of your thinking back at you — the model amplifies sloppy prompts, the draft flags unverified claims. You collect mirrors."],
  [143, 26, 69, 'link', "Newly surfaced: hedonic adaptation explains the streak problem. The chain stops motivating because the chain became the baseline — the same six-week flattening you observed elsewhere."],
  [89, 43, 72, 'tension', "A real unresolved tension: Range argues breadth wins, but your transfer note says skills rarely cross domains. Either sampling works for reasons other than transfer, or one of these notes is wrong."],
];

// ---- intra-cluster connections (deterministic, seeded) ----
function buildIntra() {
  const rng = mulberry32(99173);
  const out = [];
  const orphans = new Set(ORPHAN_IDS);
  const monthsApart = (a, b) => Math.max(1, Math.round(Math.abs(a.daysAgo - b.daysAgo) / 30));
  const templates = [
    (a, b, cn, tag) => `Both notes circle ${cn.toLowerCase()} from different angles — "${a.title}" states the principle, "${b.title}" tests it against lived experience.`,
    (a, b, cn, tag) => `There is a shared thread of ${tag} here: each note quietly assumes the other's conclusion without naming it.`,
    (a, b, cn, tag) => `"${a.title}" and "${b.title}" use different vocabulary for what looks like the same underlying mechanism.`,
    (a, b, cn, tag) => `Read together, these two notes form an argument that neither quite makes alone.`,
    (a, b, cn, tag) => `Written about ${monthsApart(a, b)} month${monthsApart(a, b) > 1 ? 's' : ''} apart, both reach for the same idea — a recurring pattern in your thinking.`,
  ];
  const seen = new Set();
  const key = (a, b) => (a < b ? a + '-' + b : b + '-' + a);
  for (const [a, b] of BRIDGES) seen.add(key(a, b));
  const addLink = (a, b) => {
    if (a.id === b.id || orphans.has(a.id) || orphans.has(b.id)) return;
    const k = key(a.id, b.id);
    if (seen.has(k)) return;
    seen.add(k);
    const strength = Math.round(35 + rng() * 35);
    const cn = CLUSTER_NAMES[a.cluster];
    const shared = a.tags.find((t) => b.tags.includes(t)) || a.tags[0];
    const tpl = templates[Math.floor(rng() * templates.length)];
    out.push({ a: a.id, b: b.id, strength, kind: 'link', why: tpl(a, b, cn, shared) });
  };
  for (let c = 0; c < CLUSTER_NAMES.length; c++) {
    const list = NOTES.filter((n) => n.cluster === c && !orphans.has(n.id));
    const hub = list[0];
    const hub2 = list[Math.floor(list.length / 2)];
    for (let i = 1; i < list.length; i++) {
      const n = list[i];
      const r = rng();
      if (r < 0.4) addLink(n, hub);
      else if (r < 0.6) addLink(n, hub2);
      else addLink(n, list[Math.max(1, i - 1 - Math.floor(rng() * 3))]);
    }
    // a few extra cross pairs inside the cluster
    for (let e = 0; e < 5; e++) {
      addLink(list[Math.floor(rng() * list.length)], list[Math.floor(rng() * list.length)]);
    }
  }
  return out;
}

export const CONNECTIONS = [
  ...BRIDGES.map(([a, b, strength, kind, why]) => ({ a, b, strength, kind, why })),
  ...buildIntra(),
];

export { NOTES };

export const WEEKLY_REPORT = `This week your attention kept returning to the friction between collecting and creating. Four recent notes touch the tension first flagged between “Zettelkasten principle” and “Notes are not knowledge” — you are circling a question you have not asked directly yet: when does the archive start writing back?\n\nMeanwhile, Tech & AI is your fastest-growing theme (nine notes this month) while Reading Notes has gone quiet for nineteen days. One suggestion: “Cross-pollination notebook” has been an orphan for three months — it shares vocabulary with six other notes and may be one link away from becoming a hub.`;
