export { DEFAULT_DEMO_SCREENSHOT_URI, DEFAULT_DEMO_QR_URI } from "./deckAssets";

export const STORAGE_KEYS = {
  NOTES: "rei_ph_deck_live_notes_v1",
  LOGO: "rei_ph_deck_logo_v1",
  DEMO_SCREENSHOT: "rei_ph_deck_demo_screenshot_v1",
  DEMO_QR: "rei_ph_deck_demo_qr_v1",
  DEMO_URL: "rei_ph_deck_demo_url_v1",
  COLLAGE_1: "rei_ph_deck_collage_1_v1",
  COLLAGE_2: "rei_ph_deck_collage_2_v1",
  COLLAGE_3: "rei_ph_deck_collage_3_v1",
  FIELD_CAPTION: "rei_ph_deck_field_caption_v1",
  CARD_COMMENTS: "rei_ph_deck_card_comments_v1",
} as const;

export interface CardFeedbackItem {
  id: string;
  slideIndex: number;
  cardKey: string;
  cardTitle: string;
  kind: "question" | "comment";
  author: string;
  text: string;
  createdAt: string;
  read: boolean;
}

export const DEFAULT_DEMO_URL = "https://re-compass.vercel.app/";

export const DEFAULT_FIELD_CAPTION =
  "April 2026 Learning Visit • Laguna de Bay (Bay, Laguna) — Bantay Lawa, Fisherfolk & Multi-Stakeholder Dialogue";

export interface SlideMeta {
  index: number;
  hash: string;
  navLabel: string;
  printTag: string;
  printTagClass: string;
}

export const SLIDES: SlideMeta[] = [
  {
    index: 0,
    hash: "overview",
    navLabel: "1. Overview",
    printTag: "01 / 07 · Overview & REI History",
    printTagClass: "tag-navy",
  },
  {
    index: 1,
    hash: "portfolio",
    navLabel: "2. 6 Prototypes",
    printTag: "02 / 07 · 6-Prototype Portfolio",
    printTagClass: "tag-ochre",
  },
  {
    index: 2,
    hash: "re-compass",
    navLabel: "3. RE Compass",
    printTag: "03 / 07 · RE Compass",
    printTagClass: "tag-blue",
  },
  {
    index: 3,
    hash: "re-hub",
    navLabel: "4. RE Hub",
    printTag: "04 / 07 · RE Hub",
    printTagClass: "tag-teal",
  },
  {
    index: 4,
    hash: "synergy",
    navLabel: "5. Synergy",
    printTag: "05 / 07 · Synergy & Landscapes",
    printTagClass: "tag-green",
  },
  {
    index: 5,
    hash: "plans-2027",
    navLabel: "6. 2027–2029",
    printTag: "06 / 07 · 2027–2029 Horizon",
    printTagClass: "tag-blue",
  },
  {
    index: 6,
    hash: "collaboration",
    navLabel: "7. Collaboration",
    printTag: "07 / 07 · Collaboration",
    printTagClass: "tag-green",
  },
];

export const SLIDE_MODAL_GROUPS: string[][] = [
  ["s1-gap", "s1-compass", "s1-hub"],
  ["pf-1", "pf-2", "pf-3", "pf-4", "pf-5", "pf-6"],
  ["rc-1", "rc-2", "rc-3", "rc-4", "rc-5", "rc-6"],
  ["rh-1", "rh-2", "rh-3", "rh-4", "rh-5", "rh-6"],
  ["geo-smb", "geo-guimaras", "geo-laguna", "geo-agro"],
  ["plan-rc-1", "plan-rc-2", "plan-rc-3", "plan-rh-1", "plan-rh-2", "plan-rh-3"],
  ["collab-1", "collab-2", "collab-3"],
];

export interface ModalEntry {
  tag: string;
  title: string;
  body: string;
}

export const MODAL_DATA: Record<string, ModalEntry> = {
  "s1-gap": {
    tag: "Slide 1 · REI History & Structural Gap",
    title: "Spatial Friction & Equipment Waste Slow Clean Energy",
    body: `<ul>
      <li><strong>REI Origins &amp; Regional Reach:</strong> Launched in <strong>India in 2021</strong> and the <strong>Philippines in 2023</strong>, the Philippine collaboration now unites <strong>50+ organizations</strong> across developers, financiers, manufacturers, buyers, civil society, and policymakers.</li>
      <li><strong>Philippines-First Southeast Asia Strategy:</strong> Demonstrating what works in the Philippines informs work across Southeast Asia&mdash;exploring how Singapore-based financiers, buyers, and infrastructure providers can support responsible practices, with Indonesia or Malaysia as possible future country initiatives (not confirmed launches).</li>
      <li><strong>Overlapping Mandates &amp; Waste Risks:</strong> Under PEP 2023&ndash;2050 (35% RE by 2030; 50% by 2040), ~56% of CREZ overlap ancestral domains, ~70 GW of offshore wind advance without a National MSP, and clean energy equipment waste threatens infrastructure not yet equipped to handle it.</li>
    </ul>`,
  },
  "s1-compass": {
    tag: "Slide 1 · Layer 1 Spatial Foundation",
    title: "RE Compass — Geospatial Decision Support",
    body: `<ul>
      <li><strong>Core Identity:</strong> A civil society-led, free, open-source geospatial decision-support platform with embedded data governance protocols.</li>
      <li><strong>Systemic Value:</strong> Unifies authoritative government datasets, scientific validation, and community knowledge into a shared operating picture so ecological, tenurial, and livelihood risks are visible early.</li>
    </ul>`,
  },
  "s1-hub": {
    tag: "Slide 1 · Layer 2 Site Innovation",
    title: "RE Hub — Regenerative Multi-Use Platform",
    body: `<ul>
      <li><strong>Core Identity:</strong> A pre-competitive collaborative testing ground and learning platform&mdash;neither an energy developer nor a certification scheme.</li>
      <li><strong>Systemic Value:</strong> Generates ground-truthed Philippine models proving how clean energy infrastructure, ecosystems, food production, and local livelihoods reinforce one another.</li>
    </ul>`,
  },
  "pf-1": {
    tag: "6-Prototype Portfolio · Prototype 1 of 6",
    title: "RE Hub — Shared Land & Marine Use",
    body: `<ul>
      <li><strong>Focus:</strong> Regenerative co-existence across clean energy, food production, ecosystems, and local livelihoods.</li>
      <li><strong>Early Milestone:</strong> Completed first floating-solar learning visit in Laguna de Bay; prioritized for sustained institutional use across 2027&ndash;2029.</li>
    </ul>`,
  },
  "pf-2": {
    tag: "6-Prototype Portfolio · Prototype 2 of 6",
    title: "RE Compass — Ecological & Social Risk Mapping",
    body: `<ul>
      <li><strong>Focus:</strong> Open-source geospatial decision support connecting government, scientific, and community data early in siting.</li>
      <li><strong>Early Milestone:</strong> Beta web app live; NAMRIA sees an opportunity to connect REI&rsquo;s tools to existing government data and standards rather than build another standalone platform.</li>
    </ul>`,
  },
  "pf-3": {
    tag: "6-Prototype Portfolio · Prototype 3 of 6",
    title: "Circular RE Futures — Renewable Energy Waste",
    body: `<ul>
      <li><strong>Focus:</strong> Planning for end-of-life solar, wind, and storage equipment waste before volumes outpace existing Philippine waste infrastructure.</li>
      <li><strong>Early Milestone:</strong> Published the <strong>Circular RE Futures white paper</strong>; prioritized alongside RE Hub and RE Compass for sustained use in 2027&ndash;2029.</li>
    </ul>`,
  },
  "pf-4": {
    tag: "6-Prototype Portfolio · Prototype 4 of 6",
    title: "Co-Own Energy Futures — Community Co-Ownership",
    body: `<ul>
      <li><strong>Focus:</strong> Structured community participation, local agency, and durable shared-benefit models for host communities.</li>
      <li><strong>Convergence:</strong> Proposed to meet RE Hub and RE Compass in <strong>San Miguel Bay</strong> (currently being scoped).</li>
    </ul>`,
  },
  "pf-5": {
    tag: "6-Prototype Portfolio · Prototype 5 of 6",
    title: "Catalytic Capital for Promising Innovations",
    body: `<ul>
      <li><strong>Focus:</strong> Directing capital toward high-potential responsible renewable energy innovations and multi-use business models.</li>
      <li><strong>Current Stage:</strong> Earlier in development than the three lead prototypes; has identified a first pilot opportunity in the <strong>Visayas</strong>.</li>
    </ul>`,
  },
  "pf-6": {
    tag: "6-Prototype Portfolio · Prototype 6 of 6",
    title: "Rural Bank RE Financing",
    body: `<ul>
      <li><strong>Focus:</strong> Equipping local rural banks to finance decentralized and community-aligned renewable energy projects.</li>
      <li><strong>Current Stage:</strong> Early design stage as part of the six-prototype portfolio aimed at field-testing all six and advancing at least three into pilots.</li>
    </ul>`,
  },
  "rc-1": {
    tag: "RE Compass · Card 1 of 6",
    title: "Why It Matters — Shared Operating Picture",
    body: `<ul>
      <li><strong>Bridging Agency Silos:</strong> Critical information on biodiversity (KBAs/NIPAS), ancestral domains (CADTs), municipal waters, agriculture, grid capacity, and service contracts sits across separate agencies (DOE, DENR, NAMRIA, NCIP, DA-BFAR, DAR, LGUs).</li>
      <li><strong>Upstream Clarity:</strong> Giving communities, regulators, developers, and lenders a common baseline early prevents avoidable ecological harm and late-stage permitting delays.</li>
    </ul>`,
  },
  "rc-2": {
    tag: "RE Compass · Card 2 of 6",
    title: "Navigation Over Watchdog — Collaborative Paradigm",
    body: `<ul>
      <li><strong>Proactive Decision Support:</strong> Designed as a collaborative navigation and conflict-prevention instrument rather than a reactive watchdog.</li>
      <li><strong>Multi-Stakeholder Value:</strong> Protects biodiversity and community rights upfront while helping responsible developers and financial institutions screen out high-conflict zones early.</li>
    </ul>`,
  },
  "rc-3": {
    tag: "RE Compass · Card 3 of 6",
    title: "Arch of Legitimacy — 3 Evidence Streams",
    body: `<ul>
      <li><strong>Technical Truth:</strong> Authoritative spatial layers from government agencies (NAMRIA, DOE, DENR, NCIP, DA-BFAR).</li>
      <li><strong>Lived Truth:</strong> Community-generated participatory mapping capturing artisanal fishing grounds, customary resource access, and cultural heritage often omitted from official registries.</li>
      <li><strong>Scientific Truth:</strong> Independent ground-truthing and validation by State Universities and Colleges (SUCs), conservationists, and civil society specialists.</li>
    </ul>`,
  },
  "rc-4": {
    tag: "RE Compass · Card 4 of 6",
    title: "4-Tier Confidentiality — CARE & OCAP Sovereignty",
    body: `<ul>
      <li><strong>Tier 1 (Open Public):</strong> Generalized regional sensitivity heatmaps and spatially degraded tiles protecting exact coordinates.</li>
      <li><strong>Tier 2 (Qualified Planning):</strong> Generalized polygons with buffers for vetted LGUs, researchers, and registered developers under Data Use Agreements (DUAs).</li>
      <li><strong>Tier 3 (Restricted Regulatory):</strong> Unredacted PRS92 vectors via tokenized APIs for formal statutory reviews.</li>
      <li><strong>Tier 4 (Permissioned Vaults):</strong> <em>Community Shield</em> (CARE/OCAP protection for Indigenous sacred sites and customary fishing grounds) and <em>Developer Shield</em> (commercial confidentiality).</li>
    </ul>`,
  },
  "rc-5": {
    tag: "RE Compass · Card 5 of 6",
    title: "NAMRIA GeoPH Anchor — Thematic Node Interoperability",
    body: `<ul>
      <li><strong>Data Stewardship over Ownership:</strong> Positioned as a value-adding open-source Thematic Node within NAMRIA&rsquo;s Philippine Geoportal (GeoPH / NSDI) using PRS92 / UTM Zone 51N standards, so agencies retain full custody via APIs.</li>
      <li><strong>National Policy Alignment:</strong> Aligns with DENR-BMB&rsquo;s Philippine Ecosystem and Natural Capital Accounting System (PENCAS / RA 11995), DOE&rsquo;s EVOSS/GEAP workflows, and NCIP&rsquo;s ADRES initiative.</li>
    </ul>`,
  },
  "rc-6": {
    tag: "RE Compass · Card 6 of 6",
    title: "Early-Stage Demo & Siting Matrix — Proof of Concept Live",
    body: `<ul>
      <li><strong>Interactive Web Demonstration:</strong> Early-stage proof of concept live across desktop and mobile, showcasing interactive map navigation, layer toggling, and preliminary constraint screening.</li>
      <li><strong>Technology Siting Matrix:</strong> Covers Offshore Wind (39 GIS sensitivity attributes), Floating Solar (DAO 2023-08 2% surface cap), Utility-Scale Land Solar (arable land &amp; agrivoltaics), Onshore Wind, and Run-of-River Hydro/Geothermal.</li>
    </ul>`,
  },
  "rh-1": {
    tag: "RE Hub · Card 1 of 6",
    title: "Beyond Zero-Harm — Multi-Use Co-Existence",
    body: `<ul>
      <li><strong>Systems Reframing:</strong> Moves renewable energy beyond &ldquo;least-cost&rdquo; deployment and basic &ldquo;zero-harm&rdquo; mitigation toward regenerative co-existence.</li>
      <li><strong>Four Change Pathways:</strong> (1) Community Agency &amp; Rights Literacy, (2) Philippine-Specific Standards &amp; Participatory Data, (3) Institutional Coherence &amp; LGU Capacity, and (4) Financial Incentives &amp; De-Risking.</li>
    </ul>`,
  },
  "rh-2": {
    tag: "RE Hub · Card 2 of 6",
    title: "Hybrid Learning Matrix — 4 Dimensions & 4 Stages",
    body: `<ul>
      <li><strong>Four Dimensions:</strong> Biodiversity &amp; Ecosystem Health, Food Systems &amp; Livelihoods, Social Inclusion &amp; Equity, and Participatory Governance.</li>
      <li><strong>Four Maturity Stages:</strong> Tracks evolution from <em>Emerging &rarr; Developing &rarr; Integrating &rarr; Regenerative</em>.</li>
      <li><strong>Triangulated Evidence:</strong> Combines <em>Practice Evidence</em> (on-the-ground implementation), <em>Experience Evidence</em> (lived community reality), and <em>Decision Evidence</em> (how plans adapt to feedback).</li>
    </ul>`,
  },
  "rh-3": {
    tag: "RE Hub · Card 3 of 6",
    title: "Technology Co-Use — FPV, Agrivoltaics & OSW",
    body: `<ul>
      <li><strong>Floating Solar / Aquavoltaics:</strong> DENR DAO 2023-08 2% lake surface cap, limnological monitoring, navigation corridors, and artisanal fisheries co-existence.</li>
      <li><strong>Agrivoltaics (<em>Solar Gulayan</em>):</strong> Land Equivalent Ratio (LER) &gt; 1.0 across 21 major Philippine crops to protect prime farmland and national food security.</li>
      <li><strong>Offshore Wind (OSW):</strong> 39 GIS sensitivity attributes, marine biodiversity safeguards, and turbine layouts preserving artisanal drift-net corridors.</li>
    </ul>`,
  },
  "rh-4": {
    tag: "RE Hub · Card 4 of 6",
    title: "Field Proof — Laguna de Bay Learning Visit",
    body: `<ul>
      <li><strong>First Live Matrix Application (April 2026):</strong> Field learning visit at a Laguna de Bay floating solar corridor validated RE Hub&rsquo;s pre-competitive action-learning methodology.</li>
      <li><strong>Key Insights:</strong> Highlighted the value of empirical limnological monitoring, inclusive dialogue with unregistered artisanal fishers and fisherfolk wives, durable post-construction livelihoods, and multi-stakeholder monitoring with SUCs (LSPU, URS, CBSUA), <em>Bantay Lawa</em>, and LGUs.</li>
    </ul>`,
  },
  "rh-5": {
    tag: "RE Hub · Card 5 of 6",
    title: "Local Government Leverage — LGU Negotiation Playbook",
    body: `<ul>
      <li><strong>Municipal Empowerment:</strong> Equips coastal, island, and priority RE municipalities with practical tools to align clean energy proposals with Comprehensive Land Use Plans (CLUPs), protect municipal waters, and negotiate fair community benefits (including ER 1-94).</li>
      <li><strong>Dual-Track Scope:</strong> Spans both utility-scale projects and distributed/medium-scale renewable energy systems for island resilience.</li>
    </ul>`,
  },
  "rh-6": {
    tag: "RE Hub · Card 6 of 6",
    title: "Systems Coherence — Institutionalizing Standards",
    body: `<ul>
      <li><strong>From Site Diagnostics to Planning Reform:</strong> Actively shifts top-down, single-use land and marine spatial planning toward community-inclusive, climate-resilient multi-use governance.</li>
      <li><strong>Technical Partnerships:</strong> Deepening collaboration with IUCN, State Universities, fisherfolk federations, and national agencies (DOE, DENR, DA-BFAR, NCIP).</li>
    </ul>`,
  },
  "geo-smb": {
    tag: "Priority Landscape · Offshore Wind Flagship",
    title: "San Miguel Bay (Integrated Flagship)",
    body: `<ul>
      <li><strong>Multi-Prototype Convergence (Being Scoped):</strong> Proposed meeting point uniting RE Compass participatory fisheries and coastal mapping, RE Hub regenerative marine spatial planning, and Co-Own Energy Futures benefit-sharing.</li>
      <li><strong>Local Coalition:</strong> Builds on existing local capabilities alongside NFR, ISO, host LGUs, conservation specialists, and academic partners (e.g., CBSUA).</li>
    </ul>`,
  },
  "geo-guimaras": {
    tag: "Priority Landscape · Offshore Wind Corridor",
    title: "Guimaras Strait (OSW Corridor)",
    body: `<ul>
      <li><strong>High-Sensitivity Marine Waters:</strong> Focused ecological, artisanal fisheries, and social risk mapping to guide responsible offshore wind siting and marine spatial planning.</li>
    </ul>`,
  },
  "geo-laguna": {
    tag: "Priority Landscape · Floating Solar Testbed",
    title: "Laguna de Bay (FPV & Aquavoltaics)",
    body: `<ul>
      <li><strong>Aquatic Co-Existence:</strong> Advances empirical carrying-capacity monitoring aligned with DAO 2023-08, inclusive engagement with artisanal fisherfolk and women, and SUC/IUCN scientific collaboration.</li>
    </ul>`,
  },
  "geo-agro": {
    tag: "Priority Landscape · Agro-Fishery & LGUs",
    title: "Mindanao & Coastal/Island LGUs",
    body: `<ul>
      <li><strong>Agro-Fishery &amp; Agrivoltaics:</strong> Exploring productive uses of renewable energy in Mindanao agro-fishery landscapes (via MinREACH) and community-led <em>Solar Gulayan</em> agrivoltaics in Negros Occidental.</li>
      <li><strong>Coastal &amp; Island Municipalities:</strong> Testing LGU-led planning, negotiation tools, and decentralized resilience models.</li>
    </ul>`,
  },
  "plan-rc-1": {
    tag: "RE Compass · H1 2027",
    title: "User-Validated MVP & Journey Mapping",
    body: `<ul>
      <li><strong>Decision-First Design:</strong> Conduct structured customer journey mapping across frontline communities, municipal planning offices, national agencies, and developers to anchor MVP features on real decision workflows.</li>
      <li><strong>Safeguards by Design:</strong> Validate 4-tier CARE/OCAP confidentiality controls and spatial screening usability.</li>
    </ul>`,
  },
  "plan-rc-2": {
    tag: "RE Compass · 2027",
    title: "Formalized NAMRIA & Agency Data Governance",
    body: `<ul>
      <li><strong>NSDI Integration:</strong> Advance NAMRIA Philippine Geoportal (GeoPH / NSDI) Thematic Node interoperability and PRS92 metadata alignment.</li>
      <li><strong>Cross-Agency Protocols:</strong> Deepen operational data-sharing pathways with DENR-BMB (PENCAS), DOE (EVOSS/GEAP), and NCIP (ADRES).</li>
    </ul>`,
  },
  "plan-rc-3": {
    tag: "RE Compass · H2 2027",
    title: "Priority Pilot Proof in San Miguel Bay & Corridors",
    body: `<ul>
      <li><strong>Focused Local Pilots:</strong> Deploy participatory mapping and spatial decision-support across San Miguel Bay, Guimaras Strait, and Laguna de Bay.</li>
      <li><strong>Primary Success Metric:</strong> Measured by documented decision influence&mdash;where shared spatial evidence measurably improves siting, planning, and governance outcomes.</li>
    </ul>`,
  },
  "plan-rh-1": {
    tag: "RE Hub · H1 2027",
    title: "Hybrid Learning Framework v2 & Scientific Partnerships",
    body: `<ul>
      <li><strong>Methodological Rigor:</strong> Finalize Iteration 2 of the Hybrid Learning Framework with standardized engagement protocols, pre-competitive learning norms, and Philippine regenerative indicators.</li>
      <li><strong>Technical Anchors:</strong> Formalize scientific collaboration with IUCN and State Universities (LSPU, URS, CBSUA).</li>
    </ul>`,
  },
  "plan-rh-2": {
    tag: "RE Hub · 2027",
    title: "Multi-Site Testing Portfolio & San Miguel Bay Flagship",
    body: `<ul>
      <li><strong>Integrated Flagship:</strong> Operationalize a unified coastal-marine framework in San Miguel Bay coordinating RE Hub, RE Compass, and Co-Own Energy Futures.</li>
      <li><strong>4-Site Portfolio:</strong> Confirm and execute a diversified 4-site testing portfolio spanning offshore wind, floating solar, agrivoltaics, and agro-fishery/LGU contexts.</li>
    </ul>`,
  },
  "plan-rh-3": {
    tag: "RE Hub · H2 2027",
    title: "LGU Negotiation Playbook & Multi-Use Standards",
    body: `<ul>
      <li><strong>Municipal Tools:</strong> Deliver practical CLUP-aligned multi-use checklists and benefit-sharing negotiation guides tailored to coastal, island, and priority RE municipalities.</li>
    </ul>`,
  },
  "collab-1": {
    tag: "Slide 6 · For REI-PH Coalition Members",
    title: "Co-Design, Validate & Align Field Work",
    body: `<ul>
      <li><strong>Shared Stewardship:</strong> Join RE Compass user-journey mapping, contribute ecological, legal, and marine spatial planning validation (IUCN, SUCs, CSOs), and align field baselines across San Miguel Bay and Laguna de Bay.</li>
    </ul>`,
  },
  "collab-2": {
    tag: "Slide 6 · For Philanthropic & Funding Partners",
    title: "Catalyze Public-Interest Infrastructure",
    body: `<ul>
      <li><strong>Systemic Leverage:</strong> Support open-source public-interest spatial infrastructure, community data sovereignty, and replicable multi-use land and marine spatial planning models that unlock durable, nature-positive clean energy nationwide.</li>
    </ul>`,
  },
  "collab-3": {
    tag: "Slide 6 · Shared 2027 Success Measures",
    title: "Measurable Decision Influence",
    body: `<ul>
      <li><strong>Beyond Outputs to Outcomes:</strong> Success for both RE Compass and RE Hub is measured by concrete decision influence&mdash;documented cases where shared spatial evidence and regenerative multi-use models visibly improve siting, CLUPs, and project design.</li>
    </ul>`,
  },
};

export type AudienceLens = "all" | "coalition" | "philanthropy";

export const AUDIENCE_LENS_COPY: Record<AudienceLens, string> = {
  all: "Pairing upstream spatial intelligence with regenerative site innovation at the speed of trust.",
  coalition:
    "Synchronizing our 50+ coalition partners across shared spatial evidence, pre-competitive field learning, and community agency.",
  philanthropy:
    "Catalyzing durable public-interest digital infrastructure and replicable multi-use planning standards across priority Philippine landscapes.",
};

export const SPEAKER_NOTES: string[] = [
  `<strong>Slide 1 — Overview &amp; REI History:</strong><br><br>
   Welcome fellow REI-PH members and the Tara Climate Foundation Philippines team. Launched in <strong>India in 2021</strong> and the <strong>Philippines in 2023</strong>, REI brings developers, financiers, manufacturers, buyers, civil society, and policymakers together&mdash;now <strong>50+ organizations</strong> in the Philippines.<br><br>
   <em>Philippines-first regional framing:</em> Demonstrating what works in the Philippines informs Southeast Asia&mdash;exploring how Singapore-based financiers, buyers, and infrastructure providers can support responsible practices, with Indonesia or Malaysia as possible future country initiatives.`,
  `<strong>Slide 2 — Full 6-Prototype Portfolio &amp; Equipment Waste:</strong><br><br>
   Frame our six Philippine prototypes honestly: progress so far is primarily stronger collaboration, shared risk understanding, and prototype design&mdash;not yet impact at scale.<br><br>
   &bull; Early milestones: RE Hub&rsquo;s first floating-solar site visit, beta RE Compass app, and the <strong>Circular RE Futures</strong> white paper addressing equipment waste.<br>
   &bull; Financing prototypes are earlier in development (one identifying a first pilot in the Visayas).<br>
   &bull; Portfolio target: <strong>field-test all 6 prototypes and move at least 3 into pilots</strong>.`,
  `<strong>Slide 3 — RE Compass:</strong><br><br>
   RE Compass is Layer 1 (Spatial Foundation)&mdash;public-interest geospatial infrastructure and shared data governance.<br><br>
   &bull; Unifies fragmented agency data across DOE, DENR, NAMRIA, NCIP, and LGUs.<br>
   &bull; Built for collaborative navigation, triangulating <em>Technical Truth</em>, <em>Lived Truth</em>, and <em>Scientific Truth</em>.<br>
   &bull; Protects sensitive community and commercial data via 4-tier CARE/OCAP confidentiality and anchors as an open-source Thematic Node within <strong>NAMRIA&rsquo;s Philippine Geoportal (NSDI)</strong>.`,
  `<strong>Slide 4 — RE Hub:</strong><br><br>
   RE Hub is Layer 2 (Site Innovation)&mdash;a pre-competitive testing ground proving how clean energy, ecosystems, food systems, and livelihoods reinforce one another.<br><br>
   &bull; Powered by the <strong>Hybrid Learning Matrix</strong> (<em>Emerging &rarr; Regenerative</em>) and Philippine co-use parameters (DAO 2023-08 2% cap, <em>Solar Gulayan</em> LER &gt; 1.0, 39 OSW GIS layers).<br>
   &bull; April 2026 Laguna de Bay field proof surfaced key insights on lake ecology, artisanal fisher inclusion, and SUC monitoring.<br>
   &bull; Expanding LGU capacity through the <strong>LGU Negotiation Playbook</strong>.`,
  `<strong>Slide 5 — Synergy &amp; Priority Landscapes:</strong><br><br>
   Highlight the 3-step REI-PH stack: <strong>RE Compass</strong> (<em>Where to Build</em>) &rarr; <strong>RE Hub</strong> (<em>How to Co-Design</em>) &rarr; <strong>Co-Own &amp; Finance</strong> (<em>Shared Value</em>).<br><br>
   Use the Landscape Filter to spotlight <strong>San Miguel Bay</strong> (proposed 3-prototype convergence, currently being scoped), <strong>Guimaras Strait</strong> (OSW corridor), <strong>Laguna de Bay</strong> (floating solar testbed), and <strong>Mindanao &amp; Coastal/Island LGUs</strong>.`,
  `<strong>Slide 6 — 2027&ndash;2029 Institutional Horizon &amp; Secretariat Role:</strong><br><br>
   REI-PH is moving from designing prototypes to testing them in the field and building a lasting institutional presence for <strong>2027&ndash;2029</strong>.<br><br>
   &bull; Prioritizes putting <strong>RE Hub, RE Compass, and Circular RE Futures</strong> into sustained use.<br>
   &bull; Coordinated by the <strong>REI Secretariat</strong>, with regional and institutional partners helping put the tools and standards into practice.<br>
   &bull; Use the Workstream and Horizon filters to walk through near-term 2027 H1/H2 milestones.`,
  `<strong>Slide 7 — Collaboration &amp; Discussion:</strong><br><br>
   Invite dialogue across REI-PH Coalition Members and Philanthropic &amp; Funding Partners, anchored on our shared measure of success: <strong>measurable decision influence</strong>.<br><br>
   Capture live alignment points directly in the <strong>Live Discussion &amp; Notes</strong> panel on the right.`,
];
