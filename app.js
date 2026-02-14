// ─── DATA ──────────────────────────────────────────────────────────────────── unable to move to sep files cs i accidentally committed some data changes in this file. will split into separate files in next iteration
const META_THEMES = [ // Big geneal 1-wod themes, if click will show claims in that cluster
  { id: "m0", name: "Cognition", color: "#7b6fff", cx: .30, cy: .28, r: 130, count: 312 },
  { id: "m1", name: "Systems", color: "#ff6b9d", cx: .63, cy: .22, r: 120, count: 287 },
  { id: "m2", name: "Language", color: "#4fd9c8", cx: .70, cy: .58, r: 110, count: 198 },
  { id: "m3", name: "Society", color: "#f0a04b", cx: .28, cy: .65, r: 115, count: 241 },
  { id: "m4", name: "Science", color: "#a8c7ff", cx: .55, cy: .72, r: 105, count: 176 },
  { id: "m5", name: "Self", color: "#d4a8ff", cx: .47, cy: .40, r: 125, count: 228 },
];

const CLAIMS = [ // Specific claims that can be clicked for pop-ups of evidence
  { id: "c0", l: "Consciousness is not reducible to behavior", meta: "m0", evidence: 8, def: "The hard problem: phenomenal experience can't be explained by functional descriptions alone." },
  { id: "c1", l: "Attention is selective and trainable", meta: "m0", evidence: 6, def: "Cognitive resources are finite and can be directed — meditation and practice reshape attentional habits." },
  { id: "c2", l: "Prediction is the brain's primary function", meta: "m0", evidence: 7, def: "The brain models the world and corrects errors, not merely reacting to stimuli." },
  { id: "c3", l: "Emergence cannot be explained bottom-up", meta: "m1", evidence: 9, def: "Upper-level properties have genuine causal powers not present at lower levels." },
  { id: "c4", l: "Systems self-organize without central control", meta: "m1", evidence: 5, def: "Order arises from local interactions; there is no commander in complex adaptive systems." },
  { id: "c5", l: "Language shapes thought, not just expresses it", meta: "m2", evidence: 7, def: "Framing and metaphor are constitutive of cognition — they precede and structure reasoning." },
  { id: "c6", l: "Narrative constructs the self", meta: "m3", evidence: 10, def: "Identity is a story told to oneself and others — continuous yet radically constructable." },
  { id: "c7", l: "Power is embedded in institutions", meta: "m3", evidence: 6, def: "Power does not reside in individuals but in rules, norms, and structures that organize social life." },
  { id: "c8", l: "Scientific paradigms resist falsification", meta: "m4", evidence: 5, def: "Normal science protects its framework — anomalies accumulate until revolution becomes unavoidable." },
  { id: "c9", l: "Agency is distributed, not purely individual", meta: "m5", evidence: 7, def: "Self-determination is always embedded in structures that enable or constrain choices." },
  { id: "c10", l: "Identity is constructed, not discovered", meta: "m5", evidence: 8, def: "The self is not a pre-given entity but an ongoing project — performed, narrated, and revised." },
];

const CLAIM_EDGES = [ // Edge width = strength of co-mention in episodes (for now, just raw count of co-mentions, but could be weighted by recency or something in future iterations)
  { s: "c0", t: "c2", shared: 5 }, { s: "c0", t: "c9", shared: 3 }, { s: "c1", t: "c2", shared: 4 },
  { s: "c2", t: "c3", shared: 2 }, { s: "c3", t: "c4", shared: 6 }, { s: "c5", t: "c6", shared: 5 },
  { s: "c6", t: "c7", shared: 4 }, { s: "c6", t: "c10", shared: 8 }, { s: "c7", t: "c8", shared: 3 },
  { s: "c8", t: "c3", shared: 2 }, { s: "c9", t: "c10", shared: 6 }, { s: "c9", t: "c7", shared: 4 },
  { s: "c0", t: "c10", shared: 3 }, { s: "c5", t: "c10", shared: 3 },
];

const OBJECTS = [ // Mentioned entities and concepts that can be clicked for definitions and episode mentions
  { id: "o0", l: "Qualia", meta: "m0", sz: 5, def: "The raw 'what it is like' of experience — redness of red, pain of pain." },
  { id: "o1", l: "Working Memory", meta: "m0", sz: 4, def: "Cognitive workspace for temporarily holding and manipulating information." },
  { id: "o2", l: "Mirror Neurons", meta: "m0", sz: 4, def: "Neural systems that activate during both action and observation." },
  { id: "o3", l: "Ant Colony", meta: "m1", sz: 5, def: "Canonical example of emergence — colony intelligence from local rules." },
  { id: "o4", l: "Feedback Loop", meta: "m1", sz: 4, def: "Output becomes input; circular causality in complex systems." },
  { id: "o5", l: "Phase Transition", meta: "m1", sz: 4, def: "Qualitative shift at critical thresholds — water to ice, disorder to order." },
  { id: "o6", l: "Metaphor", meta: "m2", sz: 5, def: "Conceptual mappings between domains — constitutive of thought, not rhetorical." },
  { id: "o7", l: "Trolley Problem", meta: "m5", sz: 4, def: "Thought experiment exposing intuitions about agency and moral responsibility." },
  { id: "o8", l: "H.M. Case", meta: "m3", sz: 5, def: "Patient who lost episodic memory — showed narrative continuity is identity." },
  { id: "o9", l: "Kuhn Paradigms", meta: "m4", sz: 5, def: "Structures of Scientific Revolutions — normal science and anomaly accumulation." },
  { id: "o10", l: "Replication Crisis", meta: "m4", sz: 4, def: "Widespread failure to reproduce published findings under identical conditions." },
  { id: "o11", l: "Ego", meta: "m5", sz: 4, def: "Mediating structure between drives and reality — narrative self." },
  { id: "o12", l: "Stigmergy", meta: "m1", sz: 3, def: "Coordination through environmental traces — no direct communication required." },
  { id: "o13", l: "Double Bind", meta: "m5", sz: 3, def: "Contradictory demands that are mutually constraining — Bateson's paradox." },
  { id: "o14", l: "Symbol Grounding", meta: "m2", sz: 3, def: "How words connect to world — the problem of meaning in physical systems." },
  { id: "o15", l: "Social Capital", meta: "m3", sz: 3, def: "Networks, norms, and trust that enable collective action." },
  { id: "o16", l: "Meme", meta: "m3", sz: 3, def: "Unit of cultural transmission — ideas that replicate through minds." },
];

const OBJECT_EDGES = [ //Edge opacity = strength of co-mention in episodes
  ["o0", "o2"], ["o0", "o1"], ["o1", "o2"],
  ["o3", "o4"], ["o3", "o12"], ["o4", "o5"], ["o4", "o12"],
  ["o6", "o14"], ["o6", "o8"], ["o7", "o11"], ["o7", "o13"],
  ["o8", "o11"], ["o8", "o16"], ["o9", "o10"], ["o9", "o5"],
  ["o11", "o13"], ["o15", "o16"],
  ["o0", "o7"], ["o3", "o9"], ["o6", "o8"], ["o4", "o9"],
];

const QUOTES = [
  { id: "q0", meta: "m0", preview: "\"The hard problem isn't explaining behavior…\"", ep: "Ep. 89", ts: "8:34", title: "What is Consciousness, Really?", pct: 14 },
  { id: "q1", meta: "m0", preview: "\"Attention is the master resource of mind.\"", ep: "Ep. 77", ts: "12:10", title: "The Attentive Mind", pct: 22 },
  { id: "q2", meta: "m0", preview: "\"The brain is a prediction machine…\"", ep: "Ep. 103", ts: "4:55", title: "The Self-Modeling Brain", pct: 9 },
  { id: "q3", meta: "m0", preview: "\"Qualia cannot be described, only had.\"", ep: "Ep. 89", ts: "31:20", title: "What is Consciousness, Really?", pct: 55 },
  { id: "q4", meta: "m1", preview: "\"Emergence isn't magic — it's a level problem.\"", ep: "Ep. 112", ts: "14:22", title: "The Adjacent Possible", pct: 34 },
  { id: "q5", meta: "m1", preview: "\"No ant understands the nest.\"", ep: "Ep. 112", ts: "6:14", title: "The Adjacent Possible", pct: 15 },
  { id: "q6", meta: "m1", preview: "\"Local rules, global intelligence.\"", ep: "Ep. 98", ts: "22:05", title: "Against Reductionism", pct: 42 },
  { id: "q7", meta: "m2", preview: "\"Metaphors aren't decoration — they're architecture.\"", ep: "Ep. 55", ts: "9:40", title: "How Language Thinks", pct: 19 },
  { id: "q8", meta: "m2", preview: "\"Every frame excludes as much as it includes.\"", ep: "Ep. 74", ts: "15:30", title: "The Politics of Framing", pct: 29 },
  { id: "q9", meta: "m3", preview: "\"The story isn't about the self — it is the self.\"", ep: "Ep. 51", ts: "22:10", title: "Stories We Live By", pct: 40 },
  { id: "q10", meta: "m3", preview: "\"Power lives in institutions, not individuals.\"", ep: "Ep. 62", ts: "18:44", title: "Structures of Control", pct: 35 },
  { id: "q11", meta: "m3", preview: "\"H.M. lost the thread — and the self dissolved.\"", ep: "Ep. 51", ts: "12:30", title: "Stories We Live By", pct: 23 },
  { id: "q12", meta: "m4", preview: "\"Normal science is puzzle-solving inside a cage.\"", ep: "Ep. 73", ts: "31:02", title: "Paradigm Shifts in Practice", pct: 53 },
  { id: "q13", meta: "m4", preview: "\"The new paradigm is a bet on the future.\"", ep: "Ep. 73", ts: "39:15", title: "Paradigm Shifts in Practice", pct: 67 },
  { id: "q14", meta: "m5", preview: "\"Agency isn't about having no causes.\"", ep: "Ep. 134", ts: "5:55", title: "The Problem of Agency", pct: 12 },
  { id: "q15", meta: "m5", preview: "\"There's no self underneath the performance.\"", ep: "Ep. 61", ts: "31:00", title: "The Constructed Self", pct: 56 },
  { id: "q16", meta: "m5", preview: "\"Personal identity is a pragmatic construction.\"", ep: "Ep. 82", ts: "17:30", title: "Who Are You, Really?", pct: 32 },
  { id: "q17", meta: "m0", preview: "\"Global workspace theory is about access, not consciousness.\"", ep: "Ep. 89", ts: "54:20", title: "What is Consciousness, Really?", pct: 88 },
  { id: "q18", meta: "m1", preview: "\"Self-organization needs no conductor.\"", ep: "Ep. 98", ts: "34:15", title: "Against Reductionism", pct: 64 },
  { id: "q19", meta: "m3", preview: "\"Every political battle is a narrative battle.\"", ep: "Ep. 74", ts: "9:20", title: "The Politics of Framing", pct: 17 },
  { id: "q20", meta: "m5", preview: "\"Grief reorganizes identity completely.\"", ep: "Ep. 61", ts: "9:14", title: "The Constructed Self", pct: 18 },
  { id: "q21", meta: "m4", preview: "\"Replication failure is a feature, not a bug.\"", ep: "Ep. 88", ts: "41:05", title: "Against Reductionism", pct: 74 },
];

const CLAIM_EXAMPLES = {
  c0: [
    { type: "quote", text: "\"The hard problem isn't explaining behavior — it's explaining why there's something it's like to have behavior. A zombie could do everything you do and feel nothing.\"", ep: "Ep. 89", ts: "8:34", title: "What is Consciousness, Really?", pct: 14 },
    { type: "story", text: "Chalmers' zombie thought experiment: an entity physically identical to a human but with no inner experience. Your host used this to argue that physicalism alone can't close the explanatory gap.", ep: "Ep. 89", ts: "22:10", title: "What is Consciousness, Really?", pct: 36 },
    { type: "claim", text: "Guest (neuroscientist): 'Global workspace theory is not a theory of consciousness — it's a theory of access. The two problems are being systematically conflated in the literature.'", ep: "Ep. 89", ts: "54:20", title: "What is Consciousness, Really?", pct: 88 },
    { type: "bridge", text: "The moment where Consciousness connected to Predictive Processing — the guest argued phenomenal experience might be the brain's model of itself.", ep: "Ep. 103", ts: "41:05", title: "The Self-Modeling Brain", pct: 68 },
  ],
  c3: [
    { type: "story", text: "Ant colonies as the canonical example: no single ant understands the nest. The colony's intelligence — foraging routes, temperature regulation — emerges from local rules and stigmergy.", ep: "Ep. 112", ts: "6:14", title: "The Adjacent Possible", pct: 15 },
    { type: "quote", text: "\"Emergence isn't magic. It's what happens when you stop looking for the explanation at the wrong level.\"", ep: "Ep. 112", ts: "14:22", title: "The Adjacent Possible", pct: 34 },
    { type: "claim", text: "Guest: 'The mistake is thinking emergence means we don't know the mechanism yet. Strong emergence means the upper level has causal powers the lower level genuinely lacks.'", ep: "Ep. 112", ts: "28:55", title: "The Adjacent Possible", pct: 68 },
    { type: "bridge", text: "The pivot where Emergence connected to Paradigm Shift — the host argued scientific revolutions are themselves emergent: individual anomalies tipping a field into collective reorganization.", ep: "Ep. 118", ts: "33:40", title: "How Fields Change Their Minds", pct: 58 },
  ],
  c6: [
    { type: "story", text: "The patient H.M., who lost the ability to form new episodic memories after surgery. Without narrative continuity, self dissolves — not personality, but the thread.", ep: "Ep. 51", ts: "12:30", title: "Stories We Live By", pct: 23 },
    { type: "quote", text: "\"We don't just use narrative to describe our lives. We use it to construct them. The story isn't about the self — the story is the self.\"", ep: "Ep. 51", ts: "22:10", title: "Stories We Live By", pct: 40 },
    { type: "bridge", text: "The moment Narrative crossed into Power — discussing how dominant narratives about economic mobility suppress the stories of those for whom mobility is structurally blocked.", ep: "Ep. 67", ts: "18:45", title: "Whose Story Gets Told", pct: 34 },
    { type: "claim", text: "Guest (cognitive linguist): 'Every political battle is at bottom a narrative battle. Policy doesn't move people. Stories about what kind of people we are — those move people.'", ep: "Ep. 74", ts: "9:20", title: "The Politics of Framing", pct: 17 },
  ],
  c9: [
    { type: "quote", text: "\"Agency isn't about having no causes. It's about being the right kind of cause — one that acts for reasons, not just from reasons.\"", ep: "Ep. 134", ts: "5:55", title: "The Problem of Agency", pct: 12 },
    { type: "story", text: "The trolley problem variants — your host used them not to settle ethics but to expose how intuitions about agency shift based on directness, distance, and effort.", ep: "Ep. 134", ts: "19:20", title: "The Problem of Agency", pct: 39 },
    { type: "bridge", text: "The pivot where Agency connected to Power — structural conditions constrain choice-space so severely for some that 'agency' becomes a cruel fiction.", ep: "Ep. 141", ts: "28:10", title: "Freedom and Its Conditions", pct: 48 },
    { type: "claim", text: "Guest: 'The self-help industry is predicated on maximal agency. It converts structural problems into personal failures — that's ideology.'", ep: "Ep. 141", ts: "41:55", title: "Freedom and Its Conditions", pct: 72 },
  ],
  c10: [
    { type: "story", text: "Returning veterans who find that 'the same person' never comes home — identity is conditional on context, role, and relationship.", ep: "Ep. 61", ts: "9:14", title: "The Constructed Self", pct: 18 },
    { type: "quote", text: "\"There's no self underneath the performance. There's only the performance. But that doesn't make it fake — it makes it all the more real.\"", ep: "Ep. 61", ts: "31:00", title: "The Constructed Self", pct: 56 },
    { type: "bridge", text: "Identity and Narrative collapsed into each other — the host quoted Ricoeur: narrative identity is not what you are but what you can coherently tell yourself you have been.", ep: "Ep. 61", ts: "44:10", title: "The Constructed Self", pct: 80 },
    { type: "claim", text: "Guest (philosopher): 'Personal identity over time is not a metaphysical fact. It is a pragmatic construction — and it can be reconstructed.'", ep: "Ep. 82", ts: "17:30", title: "Who Are You, Really?", pct: 32 },
  ],
};
const FALLBACK_EX = (c) => ([
  { type: "quote", text: `"${c.l} keeps surfacing across the archive — usually means it's pointing at something structural."`, ep: "Ep. 88", ts: "12:40", title: "Recurring Themes", pct: 25 },
  { type: "story", text: `The host used this claim to explain a guest's argument — noting the same dynamic appeared in three prior episodes without being named.`, ep: "Ep. 92", ts: "27:10", title: "Pattern Recognition", pct: 46 },
  { type: "claim", text: `Guest: "Once you see this pattern, you can't stop seeing it everywhere."`, ep: "Ep. 101", ts: "8:55", title: "Conceptual Lenses", pct: 17 },
]);

// Synthesis DB (v2 compat)
const CLUSTERS = [
  { id: 0, name: "Cognition", color: "#7b6fff", cx: .30, cy: .28, count: 312 },
  { id: 1, name: "Systems", color: "#ff6b9d", cx: .62, cy: .22, count: 287 },
  { id: 2, name: "Language", color: "#4fd9c8", cx: .70, cy: .58, count: 198 },
  { id: 3, name: "Society", color: "#f0a04b", cx: .28, cy: .65, count: 241 },
  { id: 4, name: "Science", color: "#a8c7ff", cx: .55, cy: .72, count: 176 },
  { id: 5, name: "Self", color: "#d4a8ff", cx: .47, cy: .40, count: 228 },
];
const NODES = [
  { id: "n0", l: "Consciousness", c: 0, sz: 7, def: "The 'what it is like' quality of experience." },
  { id: "n2", l: "Attention", c: 0, sz: 5, def: "Selective allocation of cognitive resources." },
  { id: "n4", l: "Emergence", c: 1, sz: 8, def: "Properties arising from component interactions." },
  { id: "n7", l: "Complexity", c: 1, sz: 6, def: "Systems producing unpredictable behavior." },
  { id: "n9", l: "Framing", c: 2, sz: 5, def: "Cognitive scaffolding determining interpretation." },
  { id: "n11", l: "Narrative", c: 3, sz: 6, def: "Structure through which humans organize experience." },
  { id: "n12", l: "Power", c: 3, sz: 4, def: "Capacity to influence behavior and conditions." },
  { id: "n15", l: "Paradigm Shift", c: 4, sz: 5, def: "Revolutionary transformations in scientific assumptions." },
  { id: "n17", l: "Identity", c: 5, sz: 5, def: "The self-conception that defines who one is." },
  { id: "n25", l: "Agency", c: 5, sz: 5, def: "The capacity to act intentionally." },
];
const SYNTH_DB = { // some words that might work in the search chat
  "consciousness": { type: "exact", node: "n0", conf: 1.0, why: "This concept exists explicitly as a primary node with 19 episode appearances." },
  "emergence": { type: "exact", node: "n4", conf: 1.0, why: "Emergence is a structural anchor in the Systems cluster — one of the most-connected nodes." },
  "narrative": { type: "exact", node: "n11", conf: 1.0, why: "Narrative is a high-centrality node bridging Society and Self." },
  "agency": { type: "exact", node: "n25", conf: 1.0, why: "Agency is explicitly addressed in the Self cluster, with direct citations in Ep. 134." },
  "free will": {
    type: "thematic", nodes: ["n0", "n25"], conf: 0.82,
    why: [{ n: "n0", c: .88, w: "Free will is entangled with consciousness — can a determined system produce genuine choice?" }, { n: "n25", c: .84, w: "Agency is the closest node; free will is the philosophical intensification of agency." }]
  },
  "meditation": {
    type: "thematic", nodes: ["n0", "n2"], conf: 0.76,
    why: [{ n: "n0", c: .82, w: "Meditation is centrally a practice of attending to consciousness." }, { n: "n2", c: .79, w: "Attention is mechanistically what meditation trains." }]
  },
  "grief": {
    type: "speculative", nodes: ["n17", "n11"], conf: 0.41,
    why: [{ n: "n17", c: .48, w: "Grief fundamentally reorganizes identity — inferred, not archive-confirmed." }, { n: "n11", c: .43, w: "Narrative disruption is the dominant framework for grief in psychology." }]
  },
};

// Explicit node -> related claims/objects/quotes mapping for exact highlighting
const RELATIONS = {
  // Consciousness
  n0: {
    claims: ['c0'],
    objects: ['o0', 'o1'],
    quotes: ['q0', 'q3', 'q17']
  },
  // Narrative
  n11: {
    claims: ['c6'],
    objects: ['o8'],
    quotes: ['q9', 'q11']
  },
  // Paradigm Shift
  n15: {
    claims: ['c8'],
    objects: ['o9', 'o10'],
    quotes: ['q12', 'q13']
  }
};

// Abstraction levels, assumed to be linear for now but could be more complex (multi-dimensional???)
const ABST_LEVELS = [
  { v: [0, 25], name: "Quotes", sub: "Direct quotes — literal evidence layer. Click any star.", color: "rgba(79,217,200,.9)" },
  { v: [25, 58], name: "Objects", sub: "Entities and concepts from the radio — mostly edge-driven.", color: "rgba(236,234,246,.9)" },
  { v: [58, 82], name: "Claims", sub: "General claims across episodes · click for evidence.", color: "rgba(212,168,255,.9)" },
  { v: [82, 100], name: "Meta-themes", sub: "Cluster-level patterns · click to navigate to claims.", color: "rgba(255,107,157,.9)" },
];
// END DATA





// ─── STATE ───────────────────────────────────────────────────────────────────
let mode = "map", altVal = 50;
let simPlaying = false, simTimer = null, simPct = 0;
let currentExNode = null, currentExTab = "all";
let byId = {};

// ─── GRAPH ───────────────────────────────────────────────────────────────────
let W, H, svg;
let metaBlobGroup, quotesGroup, claimLinkGroup, claimGroup, objectLinkGroup, objectGroup;
let claimLinkSel, claimNodeSel, claimLabelSel;
let objectLinkSel, objectNodeSel, objectLabelSel;
let quoteSel;
let claimSim, objectSim;
const QPOS = {};
const rng = () => Math.random();

function initGraph() {
  const el = document.getElementById("canvas");
  W = el.clientWidth; H = el.clientHeight;
  svg = d3.select("#svg").attr("viewBox", `0 0 ${W} ${H}`);
  NODES.forEach(n => byId[n.id] = n);

  // Filters
  const defs = svg.append("defs");
  const mkBlur = (id, s) => { const f = defs.append("filter").attr("id", id); f.append("feGaussianBlur").attr("stdDeviation", s); };
  const mkGlow = (id, color, s) => {
    const f = defs.append("filter").attr("id", id);
    f.append("feGaussianBlur").attr("stdDeviation", s).attr("result", "b");
    f.append("feFlood").attr("flood-color", color).attr("flood-opacity", .8).attr("result", "c");
    f.append("feComposite").attr("in", "c").attr("in2", "b").attr("operator", "in").attr("result", "sh");
    f.append("feMerge").html(`<feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/>`);
  };
  mkBlur("blur-meta", 42);
  mkGlow("glow-exact", "#7effd4", 4);
  mkGlow("glow-spec", "#b06fff", 5);

  // Faint bg halos,
  svg.append("g").attr("id", "halos").selectAll("circle").data(META_THEMES).enter().append("circle")
    .attr("cx", m => m.cx * W).attr("cy", m => m.cy * H).attr("r", m => m.r * 1.6)
    .attr("fill", m => m.color).attr("opacity", .008).attr("filter", "url(#blur-meta)");

  //!!! LAYER 3: Meta-theme blobs
  metaBlobGroup = svg.append("g").attr("id", "meta-blobs").attr("opacity", 0);
  META_THEMES.forEach(m => {
    const g = metaBlobGroup.append("g").attr("class", "meta-blob").attr("id", "mb-" + m.id)
      .on("click", () => onMetaClick(m))
      .on("mouseover", (evt) => showTip(evt, m.name + " — " + m.count + " moments · click to explore claims"))
      .on("mouseout", hideTip);
    g.append("circle").attr("cx", m.cx * W).attr("cy", m.cy * H).attr("r", m.r)
      .attr("fill", m.color).attr("opacity", .16).attr("filter", "url(#blur-meta)");
    g.append("circle").attr("cx", m.cx * W).attr("cy", m.cy * H).attr("r", m.r)
      .attr("fill", "none").attr("stroke", m.color).attr("stroke-width", .7).attr("stroke-opacity", .2);
    g.append("circle").attr("cx", m.cx * W).attr("cy", m.cy * H).attr("r", 3.5)
      .attr("fill", m.color).attr("opacity", .55);
    g.append("text").attr("class", "meta-lbl-count").attr("x", m.cx * W + 10).attr("y", m.cy * H + 4).text(m.count);
    g.append("text").attr("class", "meta-lbl-name").attr("x", m.cx * W + 10).attr("y", m.cy * H + 19)
      .attr("fill", m.color).text(m.name);
  });

  //!!! LAYER 0: Quote scatter within meta blobs
  QUOTES.forEach(q => {
    const m = META_THEMES.find(x => x.id === q.meta);
    const angle = rng() * Math.PI * 2;
    const dist = (0.25 + rng() * 0.65) * m.r;
    QPOS[q.id] = { x: m.cx * W + Math.cos(angle) * dist, y: m.cy * H + Math.sin(angle) * dist };
  });
  quotesGroup = svg.append("g").attr("id", "quotes").attr("opacity", 0);
  quoteSel = quotesGroup.selectAll("g.quote-star").data(QUOTES).enter().append("g")
    .attr("class", "quote-star")
    .attr("transform", q => `translate(${QPOS[q.id].x},${QPOS[q.id].y})`)
    .style("cursor", "pointer")
    .on("click", (evt, q) => { evt.stopPropagation(); openQuoteFocus(q); })
    .on("mouseover", (evt, q) => showTip(evt, q.preview.substring(0, 55) + "…"))
    .on("mouseout", hideTip);
  quoteSel.append("circle").attr("r", 2.2)
    .attr("fill", q => { const m = META_THEMES.find(x => x.id === q.meta); return m ? m.color : "#fff"; })
    .attr("opacity", .88);
  quoteSel.append("circle").attr("r", 4.5)
    .attr("fill", q => { const m = META_THEMES.find(x => x.id === q.meta); return m ? m.color : "#fff"; })
    .attr("opacity", .1);
  // stagger twinkle timing
  quoteSel.each(function (q, i) { d3.select(this).select("circle:first-child").style("animation-delay", (i * 0.13) % 2.5 + "s"); });

  //!!! LAYER 2: Claims
  const claimById = {};
  CLAIMS.forEach(c => {
    const m = META_THEMES.find(x => x.id === c.meta);
    const a = rng() * Math.PI * 2, d = (0.12 + rng() * 0.52) * m.r * 0.9;
    c.x = m.cx * W + Math.cos(a) * d; c.y = m.cy * H + Math.sin(a) * d; c.vx = 0; c.vy = 0;
    claimById[c.id] = c;
  });
  claimLinkGroup = svg.
    append("g")
    .attr("id", "claim-links")
    .attr("opacity", 0);

  claimGroup = svg.append("g").attr("id", "claim-nodes").attr("opacity", 0);
  const claimLinks = CLAIM_EDGES.map(e => ({ source: e.s, target: e.t, shared: e.shared }));
  claimLinkSel = claimLinkGroup.selectAll("line").data(claimLinks).enter().append("line")
    .attr("stroke", d => {
      const sc = META_THEMES.find(m => m.id === claimById[typeof d.source === "object" ? d.source.id : d.source]?.meta);
      const tc = META_THEMES.find(m => m.id === claimById[typeof d.target === "object" ? d.target.id : d.target]?.meta);
      return sc && tc && sc.id === tc.id ? sc.color : "rgba(200,200,255,.3)";
    })
    .attr("stroke-width", d => 0.4 + d.shared * 0.18)
    .attr("stroke-opacity", d => 0.07 + d.shared * 0.045);
  claimNodeSel = claimGroup.selectAll("circle").data(CLAIMS).enter().append("circle")
    .attr("r", c => 4 + Math.sqrt(c.evidence) * 1.5)
    .attr("fill", c => { const m = META_THEMES.find(x => x.id === c.meta); return m ? m.color : "#fff"; })
    .attr("opacity", .75).attr("cursor", "pointer")
    .on("click", (evt, c) => { evt.stopPropagation(); onClaimClick(c); })
    .on("mouseover", (evt, c) => showTip(evt, c.l))
    .on("mouseout", hideTip);
  // data attributes for selection/highlighting
  claimNodeSel.attr("data-node-id", d => d.id).attr("id", d => d.id);
  claimLabelSel = claimGroup.selectAll("text.claim-lbl").data(CLAIMS).enter().append("text")
    .attr("class", "claim-lbl").attr("pointer-events", "none").attr("opacity", 0)
    .text(d => d.l.length > 30 ? d.l.substring(0, 29) + "…" : d.l);
  claimSim = d3.forceSimulation(CLAIMS)
    .force("link", d3.forceLink(claimLinks).id(d => d.id).distance(72).strength(.2))
    .force("charge", d3.forceManyBody().strength(-55))
    .force("cluster", () => { CLAIMS.forEach(c => { const m = META_THEMES.find(x => x.id === c.meta); if (!m) return; c.vx -= (c.x - m.cx * W) * .04; c.vy -= (c.y - m.cy * H) * .04; }); })
    .force("collide", d3.forceCollide().radius(d => 4 + Math.sqrt(d.evidence) * 1.5 + 10))
    .alphaDecay(.018).on("tick", tickClaims);

  //!!! LAYER 1: Objects
  const objById = {};
  OBJECTS.forEach(o => {
    const m = META_THEMES.find(x => x.id === o.meta);
    const a = rng() * Math.PI * 2, d = (0.08 + rng() * 0.46) * m.r * 0.8;
    o.x = m.cx * W + Math.cos(a) * d; o.y = m.cy * H + Math.sin(a) * d; o.vx = 0; o.vy = 0;
    objById[o.id] = o;
  });
  objectLinkGroup = svg.append("g").attr("id", "obj-links").attr("opacity", 0);
  objectGroup = svg.append("g").attr("id", "obj-nodes").attr("opacity", 0);
  const objLinks = OBJECT_EDGES.map(([s, t]) => ({ source: s, target: t }));
  objectLinkSel = objectLinkGroup.selectAll("line").data(objLinks).enter().append("line")
    .attr("stroke", d => {
      const s = objById[typeof d.source === "object" ? d.source.id : d.source];
      const t = objById[typeof d.target === "object" ? d.target.id : d.target];
      const sm = META_THEMES.find(m => m.id === s?.meta);
      const tm = META_THEMES.find(m => m.id === t?.meta);
      return sm && tm && sm.id === tm.id ? sm.color : "rgba(200,200,255,.22)";
    })
    .attr("stroke-width", .5).attr("stroke-opacity", .22);
  objectNodeSel = objectGroup.selectAll("circle").data(OBJECTS).enter().append("circle")
    .attr("r", o => o.sz).attr("fill", o => { const m = META_THEMES.find(x => x.id === o.meta); return m ? m.color : "#fff"; })
    .attr("opacity", .82).attr("cursor", "pointer")
    .on("click", (evt, o) => { evt.stopPropagation(); onObjectClick(o); })
    .on("mouseover", (evt, o) => showTip(evt, o.l))
    .on("mouseout", hideTip);
  // add data attributes for programmatic selection/highlighting
  objectNodeSel.attr("data-node-id", d => d.id).attr("id", d => d.id);
  objectLabelSel = objectGroup.selectAll("text.obj-lbl").data(OBJECTS).enter().append("text")
    .attr("class", "obj-lbl").attr("pointer-events", "none").attr("opacity", 0).text(d => d.l);
  objectSim = d3.forceSimulation(OBJECTS)
    .force("link", d3.forceLink(objLinks).id(d => d.id).distance(52).strength(.25))
    .force("charge", d3.forceManyBody().strength(-48))
    .force("cluster", () => { OBJECTS.forEach(o => { const m = META_THEMES.find(x => x.id === o.meta); if (!m) return; o.vx -= (o.x - m.cx * W) * .05; o.vy -= (o.y - m.cy * H) * .05; }); })
    .force("collide", d3.forceCollide().radius(d => d.sz + 8))
    .alphaDecay(.018).on("tick", tickObjects);

  document.getElementById("stat").textContent = `${META_THEMES.length} meta-themes · ${CLAIMS.length} claims · ${OBJECTS.length} objects · ${QUOTES.length} quotes`;
}

function tickClaims() {
  claimLinkSel.attr("x1", d => d.source.x || 0).attr("y1", d => d.source.y || 0).attr("x2", d => d.target.x || 0).attr("y2", d => d.target.y || 0);
  claimNodeSel.attr("cx", d => d.x).attr("cy", d => d.y);
  claimLabelSel.attr("x", d => d.x + 4 + Math.sqrt(d.evidence) * 1.5).attr("y", d => d.y + 4);
}
function tickObjects() {
  objectLinkSel.attr("x1", d => d.source.x).attr("y1", d => d.source.y).attr("x2", d => d.target.x).attr("y2", d => d.target.y);
  objectNodeSel.attr("cx", d => d.x).attr("cy", d => d.y);
  objectLabelSel.attr("x", d => d.x + d.sz + 3).attr("y", d => d.y + 4);
}

// ─── ABSTRACTION SLIDER ──────────────────────────────────────────────────────
function setAlt(v) { document.getElementById("alt").value = v; onAltChange(v); }
document.getElementById("alt").addEventListener("input", function () { onAltChange(parseInt(this.value)); });

function onAltChange(v) {
  altVal = v;
  const lv = ABST_LEVELS.find(a => v >= a.v[0] && v < a.v[1]) || ABST_LEVELS[3];
  document.getElementById("alt-name").textContent = lv.name;
  document.getElementById("alt-name").style.color = lv.color;
  document.getElementById("alt-desc").textContent = lv.sub;
  document.getElementById("abst-level").textContent = lv.name;
  document.getElementById("abst-level").style.color = lv.color;
  document.getElementById("abst-sub").textContent = lv.sub;

  const ticks = document.querySelectorAll(".alt-tick");
  const tv = [95, 68, 50, 10];
  ticks.forEach((el, i) => el.classList.toggle("active", Math.abs(v - tv[i]) < 18));

  // Layer opacities — all always visible, focus layer brightest
  // Meta: home=90, Claims: home=68, Objects: home=40, Quotes: home=10
  const mF = Math.max(.06, Math.min(1, (v - 72) / 20));
  const cF = Math.max(.06, 1 - Math.abs(v - 68) / 28);
  const oF = Math.max(.06, 1 - Math.abs(v - 40) / 26);
  const qF = Math.max(.06, Math.min(1, (28 - v) / 24 + .06));

  metaBlobGroup.transition().duration(500).attr("opacity", mF);
  claimGroup.transition().duration(500).attr("opacity", cF * .95);
  claimLinkGroup.transition().duration(500).attr("opacity", cF * .8);
  objectGroup.transition().duration(500).attr("opacity", oF);
  objectLinkGroup.transition().duration(500).attr("opacity", oF * .7);
  quotesGroup.transition().duration(500).attr("opacity", qF);

  const objLblAlpha = oF > .5 ? Math.min((oF - .5) * 2, .65) : 0;
  const clmLblAlpha = cF > .5 ? Math.min((cF - .5) * 2, .65) : 0;
  objectLabelSel?.attr("opacity", objLblAlpha);
  claimLabelSel?.attr("opacity", clmLblAlpha);
}

// ─── MODE TOGGLE ─────────────────────────────────────────────────────────────
function setMode(m) {
  mode = m;
  document.querySelectorAll(".mode-btn").forEach(b => b.classList.toggle("active", b.dataset.mode === m));
  const dot = document.getElementById("mode-dot"), dlbl = document.getElementById("mode-dot-label");
  const si = document.getElementById("synth-input-wrap"), leg = document.getElementById("conn-legend");
  const st = document.getElementById("synth-title-txt");
  if (m === "synth") {
    dot.className = "mode-dot synth"; dlbl.textContent = "Synthesis";
    si.style.display = "block"; leg.style.display = "flex"; st.textContent = "Connections";
    document.getElementById("synth-results").innerHTML = `<div class="synth-empty"><span style="color:var(--dimmer);">Enter an idea below</span><span style="margin-top:4px;color:var(--dimmest);">Atlas will find how it connects</span><span style="color:var(--dimmest);">to the knowledge map.</span></div>`;
  } else {
    dot.className = "mode-dot map"; dlbl.textContent = "Mind Map";
    si.style.display = "none"; leg.style.display = "none"; st.textContent = "Map Mode";
    onAltChange(altVal);
    document.getElementById("synth-results").innerHTML =
      `<div id="map-episodes" class="map-hint collapsed" aria-live="polite">
  <div id="map-episodes-header">
    <strong>Recommended episodes</strong>
    <button id="map-hide-btn" class="small">×</button>
  </div>
  <div id="episodes-list">
    <!-- JS will populate episode cards here -->
    <div class="episode-empty">Loading recommendations…</div>
  </div>
</div>`;
  }
}

// ─── INTERACTIONS ────────────────────────────────────────────────────────────
function onMetaClick(m) {
  setAlt(68);
  claimNodeSel?.attr("opacity", c => c.meta === m.id ? 1 : .08);
  claimLabelSel?.attr("opacity", c => c.meta === m.id ? .8 : 0);
  claimLinkSel?.attr("stroke-opacity", d => {
    const s = d.source?.meta || d.source; const t = d.target?.meta || d.target;
    const sc = CLAIMS.find(c => c.id === (typeof d.source === "object" ? d.source.id : d.source));
    const tc = CLAIMS.find(c => c.id === (typeof d.target === "object" ? d.target.id : d.target));
    return (sc?.meta === m.id || tc?.meta === m.id) ? .55 : .02;
  });
  const insp = document.getElementById("inspect");
  insp.classList.remove("empty");
  insp.innerHTML = `<div class="insp-name" style="color:${m.color}">${m.name}</div>
    <div class="insp-cluster" style="color:${m.color}">Meta-theme · ${m.count} source moments</div>
    <div class="insp-def">Cluster-level pattern. Highlighted claims belong to this theme. Click any claim for evidence.</div>
    <div class="tags"><span class="tag" onclick="setAlt(40)">↓ Objects</span><span class="tag" onclick="setAlt(10)">↓ Quotes</span></div>`;
}

function onClaimClick(c) {
  const m = META_THEMES.find(x => x.id === c.meta);
  currentExNode = c; currentExTab = "all";
  document.getElementById("ex-concept-name").textContent = c.l;
  document.getElementById("ex-concept-cluster").textContent = (m?.name || "") + " · " + c.evidence + " evidence items · click outside to close";
  document.getElementById("ex-concept-cluster").style.color = m?.color || "var(--dim)";
  document.querySelectorAll(".ex-tab").forEach(t => t.classList.remove("active"));
  document.querySelector(".ex-tab").classList.add("active");
  renderExamples(c, "all");
  document.getElementById("focus-overlay").classList.add("active");
  document.getElementById("example-panel").classList.add("open");
  const insp = document.getElementById("inspect");
  insp.classList.remove("empty");
  const ex = (CLAIM_EXAMPLES[c.id] || FALLBACK_EX(c));
  insp.innerHTML = `<div class="insp-name">${c.l}</div>
    <div class="insp-cluster" style="color:${m?.color || 'var(--dim)'}">${m?.name || ''} · ${c.evidence} evidence items</div>
    <div class="insp-def">${c.def}</div>
    <div class="tags"><span class="tag" style="border-color:rgba(79,217,200,.2);color:rgba(79,217,200,.7)">◈ ${ex.length} examples</span><span class="tag" onclick="setAlt(95)">↑ Meta-themes</span></div>`;
}

function onObjectClick(o) {
  const m = META_THEMES.find(x => x.id === o.meta);
  const insp = document.getElementById("inspect");
  insp.classList.remove("empty");
  insp.innerHTML = `<div class="insp-name">${o.l}</div>
    <div class="insp-cluster" style="color:${m?.color || 'var(--dim)'}">${m?.name || ''} · Object / Entity</div>
    <div class="insp-def">${o.def}</div>
    <div class="tags"><span class="tag" onclick="setAlt(68)">↑ Claims</span><span class="tag" onclick="setAlt(95)">↑ Meta-themes</span></div>`;
  const conn = new Set([o.id]);
  OBJECT_EDGES.forEach(([s, t]) => { if (s === o.id) conn.add(t); if (t === o.id) conn.add(s); });
  objectNodeSel?.attr("opacity", n => conn.has(n.id) ? 1 : .07);
  objectLinkSel?.attr("stroke-opacity", d => {
    const sid = typeof d.source === "object" ? d.source.id : d.source;
    const tid = typeof d.target === "object" ? d.target.id : d.target;
    return (sid === o.id || tid === o.id) ? .7 : .03;
  });
}

function openQuoteFocus(q) {
  const m = META_THEMES.find(x => x.id === q.meta);
  document.getElementById("ex-concept-name").textContent = q.ep + " · " + q.ts;
  document.getElementById("ex-concept-cluster").textContent = (m?.name || "") + " · " + q.title + " · click outside to close";
  document.getElementById("ex-concept-cluster").style.color = m?.color || "var(--dim)";
  document.querySelectorAll(".ex-tab").forEach(t => t.classList.remove("active"));
  document.querySelector(".ex-tab").classList.add("active");
  const body = document.getElementById("ex-body"); body.innerHTML = "";
  const card = document.createElement("div"); card.className = "ex-card quote";
  card.innerHTML = `<div class="ex-type">Direct Quote</div><div class="ex-text">${q.preview}</div>
    <div class="ex-meta"><span class="ex-source">${q.ep} · ${q.ts} · ${q.title}</span>
    <button class="ex-play" onclick='openAudio(${JSON.stringify(q)})'>▶ Play segment</button></div>`;
  body.appendChild(card);
  document.getElementById("focus-overlay").classList.add("active");
  document.getElementById("example-panel").classList.add("open");
}

function renderExamples(c, tab) {
  const examples = CLAIM_EXAMPLES[c.id] || FALLBACK_EX(c);
  const filtered = tab === "all" ? examples : examples.filter(e => e.type === tab);
  const body = document.getElementById("ex-body"); body.innerHTML = "";
  if (!filtered.length) { body.innerHTML = `<div style="font-family:'DM Mono',monospace;font-size:9px;color:var(--dimmest);text-align:center;margin-top:20px;">No ${tab} examples yet.</div>`; return; }
  const tl = { quote: "Direct Quote", story: "Case / Story", claim: "Guest Claim", bridge: "Concept Bridge" };
  filtered.forEach((ex, i) => {
    const card = document.createElement("div"); card.className = `ex-card ${ex.type}`; card.style.animationDelay = `${i * .08}s`;
    card.innerHTML = `<div class="ex-type">${tl[ex.type] || ex.type}</div><div class="ex-text">${ex.text}</div>
      <div class="ex-meta"><span class="ex-source">${ex.ep} · ${ex.ts} · ${ex.title}</span>
      <button class="ex-play" onclick='openAudio(${JSON.stringify({ title: ex.title, ep: ex.ep, ts: ex.ts, pct: ex.pct })})'>▶ Play</button></div>`;
    body.appendChild(card);
  });
}

function switchExTab(type, btn) {
  currentExTab = type; document.querySelectorAll(".ex-tab").forEach(t => t.classList.remove("active")); btn.classList.add("active");
  if (currentExNode && currentExNode.evidence !== undefined) renderExamples(currentExNode, type);
}
function closeFocus(evt) { if (evt.target === document.getElementById("focus-overlay")) closeFocusForce(); }
function closeFocusForce() { document.getElementById("focus-overlay").classList.remove("active"); document.getElementById("example-panel").classList.remove("open"); currentExNode = null; }

const tip = document.getElementById("tip");
function showTip(evt, text) { tip.textContent = text; tip.classList.add("on"); tip.style.left = (evt.offsetX + 14) + "px"; tip.style.top = (evt.offsetY - 14) + "px"; }
function hideTip() { tip.classList.remove("on"); }

document.getElementById("canvas").addEventListener("click", () => {
  objectNodeSel?.attr("opacity", .82); objectLinkSel?.attr("stroke-opacity", .22);
  claimNodeSel?.attr("opacity", .75);
  claimLinkSel?.attr("stroke-opacity", d => 0.07 + (d.shared || 1) * 0.045);
  onAltChange(altVal);
  document.getElementById("inspect").classList.add("empty");
  document.getElementById("inspect").innerHTML = `<div class="insp-hint">← click a node to inspect</div>`;
});

// ─── AUDIO ───────────────────────────────────────────────────────────────────
function openAudio(m) {
  if (!m) return;
  document.getElementById("aud-title").textContent = m.title || m.ep || "—";
  document.getElementById("aud-ep").textContent = `${m.ep || ""} · scrubbed to ${m.ts}`;
  simPct = m.pct || 0; document.getElementById("prog-fill").style.width = simPct + "%";
  document.getElementById("aud-time").textContent = m.ts || "0:00";
  document.getElementById("audio-dock").classList.add("visible");
}
function closeAudio() { document.getElementById("audio-dock").classList.remove("visible"); clearInterval(simTimer); simPlaying = false; document.getElementById("play-btn").textContent = "▶"; }
function togglePlay() {
  simPlaying = !simPlaying; document.getElementById("play-btn").textContent = simPlaying ? "⏸" : "▶";
  if (simPlaying) { simTimer = setInterval(() => { simPct = Math.min(100, simPct + .12); document.getElementById("prog-fill").style.width = simPct + "%"; if (simPct >= 100) { clearInterval(simTimer); simPlaying = false; document.getElementById("play-btn").textContent = "▶"; } }, 200); }
  else clearInterval(simTimer);
}
function seekAudio(e) { const r = document.getElementById("prog").getBoundingClientRect(); simPct = Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)); document.getElementById("prog-fill").style.width = simPct + "%"; }

// ─── SYNTHESIS PROBE ─────────────────────────────────────────────────────────
function fireSynth() {
  const raw = document.getElementById("synth-input").value.trim(); if (!raw) return;
  document.getElementById("synth-input").value = "";
  const key = raw.toLowerCase().replace(/[^a-z ]/g, "").trim();

  // improved matching: exact includes first, then fuzzy (Levenshtein)
  const keys = Object.keys(SYNTH_DB);
  let match = keys.find(k => key === k || key.includes(k) || k.includes(key));
  if (!match) {
    // Levenshtein distance implementation
    function levenshtein(a, b) {
      if (!a.length) return b.length;
      if (!b.length) return a.length;
      const matrix = Array.from({ length: b.length + 1 }, (_, i) => new Array(a.length + 1));
      for (let i = 0; i <= b.length; i++) matrix[i][0] = i;
      for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
      for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
          const cost = b[i - 1] === a[j - 1] ? 0 : 1;
          matrix[i][j] = Math.min(
            matrix[i - 1][j] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j - 1] + cost
          );
        }
      }
      return matrix[b.length][a.length];
    }

    let best = { k: null, d: Infinity };
    keys.forEach(k => {
      const d = levenshtein(key, k);
      if (d < best.d) best = { k, d };
    });
    const maxLen = Math.max(key.length, (best.k || '').length, 1);
    const ratio = 1 - best.d / maxLen; // similarity ratio
    if (best.d <= 2 || ratio >= 0.6) match = best.k;
  }
  const data = match ? SYNTH_DB[match] : null;
  const ps = document.getElementById("probe-status");
  document.getElementById("ps-text").textContent = `"${raw}"`;
  ps.classList.add("show"); setTimeout(() => ps.classList.remove("show"), 3500);
  const results = document.getElementById("synth-results"); results.innerHTML = "";
  if (!data) {
    const card = document.createElement("div"); card.className = "conn-card speculative";
    card.innerHTML = `<div class="cc-header"><div class="cc-node" style="color:var(--speculative)">No direct match</div><div class="cc-badge">Speculative</div></div>
      <div class="cc-why">"<strong>${raw}</strong>" does not appear in the current knowledge map. New source material would be needed.</div>
      <div class="cc-footer"><div class="cc-conf"><span class="cc-conf-label">relevance</span><div class="conf-bar"><div class="conf-fill" style="width:0%"></div></div></div>
      <div class="cc-actions"><button class="cc-act accept" onclick="this.textContent='Added ✓';this.disabled=true">+ Add Node</button></div></div>`;
    results.appendChild(card); setTimeout(() => card.querySelector(".conf-fill").style.width = "18%", 200); return;
  }
  if (data.type === "exact") {
    const node = NODES.find(n => n.id === data.node); const c = CLUSTERS[node?.c];
    const banner = document.createElement("div"); banner.className = "aha-banner";
    banner.innerHTML = `<span style="font-size:16px;flex-shrink:0;">◎</span><span><strong>"${raw}"</strong> lives in your map as <strong style="color:${c?.color || 'var(--exact)'}">${node?.l}</strong></span>`;
    results.appendChild(banner);
    const card = document.createElement("div"); card.className = "conn-card exact";
    card.innerHTML = `<div class="cc-header"><div class="cc-node">${node?.l}</div><div class="cc-badge">Exact Match</div></div>
      <div class="cc-why">${data.why}</div>
      <div class="cc-footer"><div class="cc-conf"><span class="cc-conf-label">match</span><div class="conf-bar"><div class="conf-fill" style="width:0%"></div></div></div></div>`;
    results.appendChild(card); setTimeout(() => card.querySelector(".conf-fill").style.width = "100%", 200);

    // Exact-node highlighting: use RELATIONS mapping when available
    try {
      const nodeId = data.node;
      const rel = RELATIONS[nodeId] || { claims: [], objects: [], quotes: [] };

      // Highlight claims
      if (rel.claims && rel.claims.length) {
        claimNodeSel?.attr('opacity', cl => rel.claims.includes(cl.id) ? 1 : 0.08);
        claimLabelSel?.attr('opacity', cl => rel.claims.includes(cl.id) ? 0.8 : 0);
        claimLinkSel?.attr('stroke-opacity', d => {
          const sid = typeof d.source === 'object' ? d.source.id : d.source;
          const tid = typeof d.target === 'object' ? d.target.id : d.target;
          return (rel.claims.includes(sid) || rel.claims.includes(tid)) ? 0.55 : 0.02;
        });
      }

      // Highlight objects
      if (rel.objects && rel.objects.length) {
        objectNodeSel?.attr('opacity', o => rel.objects.includes(o.id) ? 1 : 0.08);
        objectLinkSel?.attr('stroke-opacity', d => {
          const s = typeof d.source === 'object' ? d.source.id : d.source;
          const t = typeof d.target === 'object' ? d.target.id : d.target;
          return (rel.objects.includes(s) || rel.objects.includes(t)) ? 0.7 : 0.03;
        });
      }

      // Build timestamp list from explicit quote ids if provided, otherwise fallback to quotes matching cluster
      const quoteIds = (rel.quotes && rel.quotes.length) ? rel.quotes : (QUOTES || []).filter(q => q.meta === CLUSTERS[node?.c]?.id).map(q => q.id).slice(0, 6);
      if (quoteIds && quoteIds.length) {
        const tsBlock = document.createElement('div'); tsBlock.className = 'ts-block';
        tsBlock.style.cssText = 'margin-top:8px;font-family:DM Mono,monospace;color:var(--dimmest);';
        tsBlock.innerHTML = '<div style="font-size:11px;margin-bottom:6px;color:var(--dimmer);">Related timestamps</div>';
        quoteIds.forEach(qid => {
          const q = (QUOTES || []).find(x => x.id === qid);
          if (!q) return;
          const a = document.createElement('a'); a.href = '#'; a.textContent = `${q.ep} · ${q.ts} · ${q.title}`;
          a.style.cssText = 'display:block;color:var(--dimmer);text-decoration:none;margin-bottom:4px;font-size:12px;';
          a.addEventListener('click', (ev) => { ev.preventDefault(); openAudio(q); });
          tsBlock.appendChild(a);
        });
        results.appendChild(tsBlock);
      }
    } catch (e) { console.warn('exact-node highlight failed', e); }
  } else {
    const hdr = document.createElement("div");
    hdr.style.cssText = "font-family:'DM Mono',monospace;font-size:8.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--dimmest);padding:2px 0 4px;";
    hdr.textContent = data.type === "thematic" ? `Thematic connections (${data.nodes.length})` : "Speculative connections";
    results.appendChild(hdr);
    data.why.forEach((item, i) => {
      const node = NODES.find(n => n.id === item.n); const c = CLUSTERS[node?.c];
      const card = document.createElement("div"); card.className = `conn-card ${data.type}`; card.style.animationDelay = `${i * .12}s`;
      const isSpec = data.type === "speculative";
      card.innerHTML = `<div class="cc-header"><div class="cc-node">${node?.l || "—"}</div><div class="cc-badge">${isSpec ? "Speculative" : "Thematic"}</div></div>
        <div class="cc-why" style="color:${c?.color || 'var(--dim)'};opacity:.7;font-size:8px;letter-spacing:.06em;text-transform:uppercase;margin-bottom:3px;">${c?.name || ""}</div>
        <div class="cc-why">${item.w}</div>
        <div class="cc-footer"><div class="cc-conf"><span class="cc-conf-label">${isSpec ? "speculation" : "relevance"}</span><div class="conf-bar"><div class="conf-fill" style="width:0%"></div></div></div>
        <div class="cc-actions">${isSpec ? `<button class="cc-act accept" onclick="this.textContent='Accepted ✓';this.disabled=true">Accept</button>` : ""}</div></div>`;
      results.appendChild(card); setTimeout(() => card.querySelector(".conf-fill").style.width = (item.c * 100) + "%", 200 + i * 120);
    });
  }
}

// ─── INIT ────────────────────────────────────────────────────────────────────
window.addEventListener("load", () => { initGraph(); onAltChange(50); });
window.addEventListener("resize", () => { const el = document.getElementById("canvas"); W = el.clientWidth; H = el.clientHeight; svg.attr("viewBox", `0 0 ${W} ${H}`); });
document.getElementById("synth-input").addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); fireSynth(); } });

// Helper to find datasets
function getDataset(name) {
  return window[name] || (typeof window !== 'undefined' && window[name.toUpperCase()]) || [];
}

function buildEpisodeList(limit = 6) {
  const episodesList = document.getElementById('episodes-list');
  const quotes = getDataset('QUOTES'); // QUOTES expected as array with ep and id and ts fields
  episodesList.innerHTML = '';

  if (!Array.isArray(quotes) || quotes.length === 0) {
    episodesList.innerHTML = '<div class="episode-empty">No episode data found.</div>';
    return;
  }

  // Group quotes by episode id (ep)
  const byEp = {};
  quotes.forEach(q => {
    const ep = q.ep || q.episode || 'unknown';
    if (!byEp[ep]) byEp[ep] = [];
    byEp[ep].push(q);
  });

  // Convert to array and sort by number of quotes (descending) or by ts
  const eps = Object.keys(byEp).map(ep => ({
    id: ep,
    quotes: byEp[ep].sort((a, b) => (a.ts || 0) - (b.ts || 0))
  })).sort((a, b) => b.quotes.length - a.quotes.length).slice(0, limit);

  eps.forEach(ep => {
    const card = document.createElement('div');
    card.className = 'episode-card';
    card.innerHTML = `
      <div class="episode-meta">
        <div class="episode-title">Episode ${ep.id} — ${ep.quotes.length} quotes</div>
        <div class="episode-sub">${(ep.quotes[0] && ep.quotes[0].title) || (ep.quotes[0] && ep.quotes[0].preview) || ''}</div>
      </div>
      <div class="episode-controls">
        <button class="play-ep" data-ep="${ep.id}">Play</button>
      </div>
    `;
    episodesList.appendChild(card);
  });

  // wire play buttons
  episodesList.querySelectorAll('.play-ep').forEach(btn => {
    btn.addEventListener('click', e => {
      const ep = e.currentTarget.dataset.ep;
      playEpisode(ep, { playbackSpeed: 1.0 });
    });
  });
}

// Return a list of node ids (or claim ids) related to an episode
// Strategy: for each quote in the episode, find referenced claim/node via meta fields,
// or match claim evidence lists referencing that quote id.
function getNodesForEpisode(epId) {
  const quotes = getDataset('QUOTES') || [];
  const claims = getDataset('CLAIMS') || [];
  const nodes = getDataset('NODES') || [];

  // find quotes for this episode
  const epQuotes = quotes.filter(q => (q.ep || q.episode || '') == epId)
    .sort((a, b) => (a.ts || 0) - (b.ts || 0));

  // Build steps: each step will contain a timestamp and an array of node/claim ids to highlight
  const steps = [];

  if (epQuotes.length === 0) {
    // fallback: maybe episodes stored keyed in a different dataset
    return steps;
  }

  epQuotes.forEach(q => {
    const ts = q.ts || q.t || null;
    const related = new Set();

    // common patterns: quote.meta points to claim ID / node ID
    if (q.meta) {
      if (Array.isArray(q.meta)) q.meta.forEach(x => related.add(x));
      else related.add(q.meta);
    }

    // ++++ claims that include this quote id in evidence
    claims.forEach(c => {
      if (Array.isArray(c.evidence) && c.evidence.includes(q.id)) related.add(c.id);
      // also check claim.preview or claim.consult fields if any
    });

    // match nodes that reference this quote
    nodes.forEach(n => {
      if (n.references && Array.isArray(n.references) && n.references.includes(q.id)) related.add(n.id);
      // or if node has a claim pointer
      if (n.c && typeof n.c !== 'undefined') related.add(n.c);
    });

    steps.push({
      ts: ts,
      quoteId: q.id,
      nodes: Array.from(related)
    });
  });

  return steps;
}

// Animate highlight sequence. Each step: {ts, quoteId, nodes: [id,...]}
function animateTimeline(steps, opts = {}) {
  const delay = opts.delayMs || 800; // ms per step
  const slider = document.getElementById('time-slider');
  let i = 0;

  // clear any previous highlights
  function clearHighlights() {
    document.querySelectorAll('.node.highlight').forEach(n => n.classList.remove('highlight'));
  }

  clearHighlights();

  if (!steps || steps.length === 0) {
    console.warn('No steps to animate');
    return;
  }

  // we'll use an interval but ensure we can cancel it:
  const token = { cancelled: false };
  function step() {
    if (token.cancelled || i >= steps.length) {
      clearHighlights();
      return;
    }
    const s = steps[i];
    clearHighlights();
    s.nodes.forEach(nodeId => {
      // try multiple selectors to find the node element in DOM
      let el = document.querySelector(`[data-node-id="${nodeId}"]`)
        || document.getElementById(nodeId)
        || document.querySelector(`.node[data-id="${nodeId}"]`)
        || document.querySelector(`.node[data-node="${nodeId}"]`);
      if (el) el.classList.add('highlight');
    });

    // update the slider if present: set slider value to current step index or timestamp
    if (slider) { // If slider is timestamp-based, set value to s.ts; if index-based, set to i
      const isTimestamp = typeof s.ts !== 'undefined' && s.ts !== null;
      slider.value = isTimestamp ? s.ts : i;
      // also trigger any slider change listeners
      slider.dispatchEvent(new Event('input', { bubbles: true }));
    }

    i++;
    if (!token.cancelled && i < steps.length) {
      setTimeout(step, delay / (opts.playbackSpeed || 1));
    } else {
      // final clear after small pause
      setTimeout(clearHighlights, 400);
    }
  }

  setTimeout(step, 0);
  return {
    cancel() { token.cancelled = true; }
  };
}

// Top-level: play an episode id by building steps and animating
function playEpisode(epId, opts = {}) {
  // optional: if you have real audio urls, set audio.src here:
  const audioEl = document.getElementById('episode-audio');
  if (audioEl && opts.audioUrl) {
    audioEl.src = opts.audioUrl;
    audioEl.play().catch(() => { /* ignore autoplay block */ });
  }

  const steps = getNodesForEpisode(epId);
  if (!steps || steps.length === 0) {
    alert('No timeline found for that episode.');
    return;
  }
  const controller = animateTimeline(steps, opts);

  // return controller so caller can stop it if needed
  return controller;
}

/* --- UI Boostttttttt --- */
document.addEventListener('DOMContentLoaded', () => {
  // build the list immediately if the map panel is visible
  buildEpisodeList(8);

  // example: toggle panel close
  document.getElementById('map-hide-btn')?.addEventListener('click', () => {
    document.getElementById('map-episodes').classList.toggle('collapsed');
  });

//Map: not done
  document.getElementById('map-btn')?.addEventListener('click', () => {
    buildEpisodeList(8);
  });
});