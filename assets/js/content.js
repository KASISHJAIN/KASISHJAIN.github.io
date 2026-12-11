/* ============================================================
   CONTENT.JS — Single source of truth for all portfolio content
   Edit this file to update anything on the site.
   Last updated: December 2026
   ============================================================ */

/* ── HERO ── */
const HERO = {
  eyebrow: 'Computer Engineering · UT Dallas',
  name: 'Kasish Jain.',
  tagline: 'Engineering reliable systems —<br>where hardware meets software.',
  bio: "Junior at UTD's Collegium V Honors College. I build systems where being wrong has a real cost — embedded firmware, fault detection, and applied AI.",
  stats: [
    { number: '10+', label: 'Projects' },
    { number: '4',  label: 'Hackathon wins & honors' },
    { number: '16', label: 'Orgs & programs' },
    { number: "'28", label: 'Graduating' },
  ],
  status: [
    { key: 'Building', val: '<strong>RTOS flight logger</strong> — FreeRTOS rebuild of my rocketry avionics firmware' },
    { key: 'Studio',   val: '<strong>AI Studio Fellow</strong> — Break Through Tech · Cornell Tech · identity fraud detection' },
    { key: 'Open to',  val: '<strong>Summer 2027</strong> internships' },
    { key: 'Focus',    val: 'Embedded · Firmware · Applied AI' },
    { key: 'Location', val: 'McKinney, TX · Open to relocation' },
  ],
};

/* ── ABOUT ── */
const ABOUT = {
  paragraphs: [
    `I'm <strong>Kasish Jain</strong>, a Computer Engineering junior at UT Dallas (Collegium V Honors) and a recipient of the <strong>Academic Excellence Scholarship</strong> and the <strong>UTDesign EPICS Special Commendation Award</strong>. I work at the intersection of hardware and software — firmware, sensor systems, computer vision, and applied AI.`,
    `What connects my projects is a preference for problems where a bug has physical consequences. A rocket that misses apogee. A scrub step that goes unverified. A fault that becomes a shutdown. In those systems, the interesting engineering isn't the happy path — it's deciding what happens when a component fails, and proving it rather than assuming it.`,
    `That's why I tend to build the measurement before the feature: a grader before an interface, a test harness before a refactor, a baseline I can compare against. I'm seeking <strong>Summer 2027 internships</strong> in embedded systems, firmware, and applied AI.`,
  ],
};

/* ── PROJECTS ── */
const PROJECTS = {
  shutdown: {
    tag: 'Embedded · Fault Detection · HackUTD 2026 · Nov 2026',
    title: 'Beat the Shutdown — Fault Detection with a Live Hardware Twin',
    winner: true,
    winnerLabel: '🏆 Honorable Mention — HackUTD 2026, EOG Resources Track',
    summary: 'Solo 24-hour build: detect equipment failures in oil and gas sensor data before they become shutdowns, recommend the cheapest effective response, and prove it against a live hardware twin.',
    problem: "EOG Resources provided historical sensor data — pressure, temperature, vibration — from field equipment. An unplanned shutdown is expensive; so is sending a crew out for a false alarm. The real problem wasn't detection alone, it was deciding what to do about a detection when both kinds of mistake cost money.",
    built: "Grader first: Before building any interface, I wrote a grader against the sponsor's answer keys, so every change I made afterward had to prove itself against the data instead of against my intuition. The finished detection and planning code found 23 of 23 fault events with no false alarms.\n\nCost model: Detection isn't enough — someone has to act. I modelled the cost of each possible response (ignore, schedule maintenance, shut down now) and had the system recommend the cheapest effective one. Worst case dropped from $12,000 to $3,088.\n\nLive hardware twin: Rather than trusting historical data alone, I built a twin on an ESP32-S3 — water-level sensor and an inertial sensor on an L298N-driven pump motor — streaming telemetry over Wi-Fi every 2 seconds through the same ingestion and detection path as the production data. If it worked on one and not the other, the pipeline was the problem, not the model.\n\nOperator console: Shipped a React and TypeScript interface with prioritized alerts, trend charts and a what-if replay, plus debugging of boot-mode, power-reset and loose-contact faults on the board itself.",
    insight: "The hardest part was the threshold, not the detector. Too sensitive and you cry wolf; too loose and you miss the shutdown you were hired to prevent. The cost model is what let me answer that with a number instead of a feeling — and that reframing, from 'is this a fault' to 'what is the cheapest correct response,' is the part I'd carry into any monitoring system.",
    tech: ['ESP32-S3', 'C++', 'Python', 'FastAPI', 'React', 'TypeScript', 'Sensor Telemetry', 'Wi-Fi', 'L298N Motor Driver', 'Cost Modelling'],
    github: 'https://github.com/KASISHJAIN/beat-the-shutdown',
    devpost: 'https://devpost.com/software/beat-the-shutdown',
  },
  rtos: {
    tag: 'Embedded · RTOS · Firmware · 2026',
    title: 'RTOS Flight Logger — FreeRTOS Rebuild',
    summary: 'Rebuilt my rocketry avionics logger on FreeRTOS so slow SD-card writes can no longer delay sensor sampling — with a measurement harness to prove the difference.',
    problem: "The original avionics firmware was a single loop: read the barometer, write to the SD card, repeat. That works until the card pauses for internal housekeeping and blocks for roughly 200 milliseconds. On a rocket, a sampling interval that stretches from 50 ms to 250 ms means missing apogee — the one data point the whole flight exists to capture.",
    built: "Task architecture: Replaced one polling loop with five priority-scheduled FreeRTOS tasks. Sampling runs at high priority, logging at low, with a queue between them so the sampler never waits on the card, a mutex guarding shared flight state, and a per-task software watchdog.\n\nMeasurement harness: Kept the single-loop baseline buildable for A/B comparison, and built tooling that reports sampling-interval statistics from both builds. The point wasn't using an RTOS — it was measuring whether it actually helped.\n\nHost-side testing: Wrote a test harness that drives the flight state machine through synthetic trajectories. It exposed a landing detector that could never have triggered, because barometer noise exceeded its vertical-rate threshold; I replaced it with a windowed altitude-spread test.\n\nInstrumentation: Added stack high-water-mark instrumentation so task stacks are sized from measured peak usage rather than guesswork, and a watchdog that records which task stopped responding across a reboot.",
    insight: "A bug that can never fire in the field is invisible until you simulate the field. The landing detector looked correct in review and would have failed silently on every flight — the only reason I found it is that the harness could fly the state machine through trajectories I'd never get from a real launch. Testing in software is how you afford to test a system you only get to launch once.",
    tech: ['FreeRTOS', 'C', 'STM32 Nucleo-F446RE', 'BMP280', 'SPI', 'microSD', 'PlatformIO', 'State Machines', 'Watchdogs'],
    github: 'https://github.com/KASISHJAIN/rtos-flight-logger',
  },
  fraud: {
    tag: 'Applied AI · LLM Agents · Break Through Tech AI Studio · Aug 2026–Present',
    title: 'Identity Fraud Detection Agent',
    summary: 'An agent that reviews submitted identity documents and decides to approve, route to human review, or reject — with a written explanation for every decision.',
    problem: "Verifying identity documents at scale is a volume problem with an asymmetric cost structure. Humans can't review everything. But a model that outputs 'fraud: yes/no' isn't usable either, because somebody has to defend the decision afterward to a customer who was turned away.",
    built: "The agent: Built with LangChain and a local large language model running in Ollama. It calls the team's forged-identification classifier as a tool, then makes a three-way decision — approve, route to human review, or reject — and writes an explanation of why.\n\nThreshold tuning: I own the decision thresholds. Reject too aggressively and real customers are turned away; approve too freely and fraud gets through. I settled at roughly 1% of genuine identifications auto-rejected, with anything uncertain routed to a human rather than decided by the model.\n\nClassifier integration: The team's classifier uses histogram-of-oriented-gradients and local-binary-pattern features feeding support vector machine, random forest and XGBoost models, reaching about 92% cross-validated accuracy as a team result.",
    insight: "The expensive mistake isn't being unsure — it's being confidently wrong. Designing the agent around a three-way decision instead of a binary one meant uncertainty became a real answer with a real destination, rather than a number that gets rounded to yes or no. The human-in-the-loop path isn't a fallback; it's the feature.",
    tech: ['LangChain', 'Ollama', 'Python', 'scikit-learn', 'XGBoost', 'HOG / LBP Features', 'Agent Tool Use', 'Human-in-the-Loop'],
    github: 'https://github.com/Break-Through-Tech/Telecom-2B-classification-and-fraud-detection-for-sensitive-documents',
  },
  scrubai: {
    tag: 'Computer Vision · Healthcare · WEHack UTD 2026 · Millennium Fellowship',
    title: 'ScrubAI — Surgical Scrub Protocol Verification',
    winner: true,
    winnerLabel: '🏆 Track Winner — WEHack UTD 2026',
    summary: 'An offline real-time system that verifies the full 18-step surgical scrub protocol using speech recognition and computer vision — no internet required.',
    problem: "Surgical infections are still often caused by missed steps that go unverified in high-pressure environments. Checklists exist, but enforcement is manual and fallible. The system had to verify the protocol in real time, under real-world noise, on hardware that works in a room without reliable connectivity.",
    built: "Speech recognition: Integrated OpenAI Whisper running fully offline to capture voice input during the scrub protocol, with a custom context-aware matching engine mapping natural language to the correct procedural step despite variation in phrasing and background noise.\n\nComputer vision: Used OpenCV optical flow to detect whether scrubbing motion was actually happening at the sink — a second layer of verification beyond voice.\n\nOffline architecture: Designed to run entirely on local hardware. The current rebuild targets a single Raspberry Pi, with an accuracy study planned across 20–30 volunteers.\n\nFailure under pressure: Both the speech and vision systems broke independently right before submission at the hackathon, alongside screens that wouldn't power on and dependency conflicts. We rebuilt under pressure and ran the system split across two laptops to keep it stable for judging.",
    insight: "I used to pitch this as 'runs offline, keeps no data,' because that's what makes it acceptable in an operating room. A principal engineer pointed out that the data is what makes it worth buying — compliance trends, which steps get skipped, whether training actually changed behaviour. Those can be aggregate and de-identified and still never leave the hospital. The privacy argument and the business case weren't in tension; I'd just never built the second one.",
    tech: ['OpenAI Whisper', 'OpenCV', 'Optical Flow', 'Python', 'Raspberry Pi', 'Speech Recognition', 'Offline AI'],
    github: 'https://github.com/akao335/WeHack2026',
    devpost: 'https://devpost.com/software/vassavs',
  },
  braille: {
    tag: 'Wearable Tech · Embedded Systems · Assistive Technology · Sep 2025–May 2026',
    title: 'BrailLearn — Assistive Braille Input Glove',
    winner: true,
    winnerLabel: '🏆 1st Place — SWEMatch',
    summary: 'A wearable digital pen for the visually impaired — converting tactile finger movements into real-time digital text and audio for under $100.',
    problem: "For visually impaired users, digital text entry is often a choice between bulky, expensive ($1,000+) hardware and imprecise voice-to-text. Adults learning Braille later in life face a steep curve. We wanted a portable, affordable interface that lets users type Braille against any surface, without a desk.",
    built: "The interface: A dual-glove system mapping 6 fingers to the 2x3 Braille cell grid.\n\nHardware: Force-sensitive resistors and an ESP32 detecting intentional pressure against any surface, filtering out the accidental movement that flex sensors tend to misread.\n\nFirmware: C++ on the ESP32 handling multi-sensor threshold detection and mapping simultaneous finger-press combinations to all 64 Braille combinations, with audio feedback in under 100 milliseconds.\n\nDebugging: Traced a broken Wi-Fi link to a Node.js WebSocket server layer by layer — serial monitor, then server logs — and found the application was pointed at localhost instead of the server.",
    insight: "In assistive technology the hardest problems aren't electrical, they're cognitive. If audio feedback lags by even a fraction of a second, the user's mental model of what they just typed breaks. Functional isn't enough — the technology has to become invisible before it empowers anyone.",
    tech: ['ESP32', 'Force-Sensitive Resistors', 'C++', 'React', 'Node.js WebSockets', 'Wearable Hardware', 'Accessibility Design'],
    github: 'https://github.com/KASISHJAIN/BrailLearn',
  },
  rocketry: {
    tag: 'Embedded · Hardware · Aerospace · Sep–Dec 2025',
    title: 'L1 Rocketry Avionics System',
    summary: 'Onboard avionics for a high-G launch environment — where hardware reliability and software precision have immediate physical consequences.',
    problem: "High-acceleration launches create physical stress that causes ordinary electronics to fail. The avionics suite had to maintain sensor uptime and data integrity under high-G forces, vibration, and constrained power and compute.",
    built: "Hardware stack: ESP32 microcontroller with a BMP280 pressure and altitude sensor over I2C, and an SD module for local telemetry, assembled with attention to vibration resistance.\n\nLogging architecture: Structured the SD card writes so logging never stalled the main control loop, holding the sampling interval steady through flight.\n\nValidation: Stress-tested the board before launch by shaking it, unplugging connectors and running it on battery power, then traced each failure back to its root cause.",
    insight: "High-G environments treat 'minor' hardware oversights as catastrophic. This project is also what led to the FreeRTOS rebuild — the single-loop design worked, but measuring it later showed exactly where it would have failed under a slow SD write, which is the kind of thing you only learn by going back and instrumenting your own old code.",
    tech: ['ESP32', 'BMP280', 'C++', 'SD Logging', 'I2C / SPI', 'Soldering', 'Real-Time Telemetry'],
    github: 'https://github.com/JFMcCM/AIAA-Rocketry',
  },
  vision: {
    tag: 'Computer Vision · Embedded Systems · Arduino · Mar 2026',
    title: 'Vision-Based Secure Control Panel',
    summary: 'Gesture-controlled security system where computer vision detects intent, but all behavior is enforced by an Arduino finite state machine — so unreliable input can never cause unsafe action.',
    problem: "Gesture interfaces are prone to noise and misclassification. Mapping vision outputs directly to hardware actions can produce unsafe behavior. The challenge was allowing natural gesture interaction while guaranteeing that an incorrect input cannot trigger an unsafe state transition.",
    built: "Perception layer: Real-time gesture recognition using OpenCV and MediaPipe, with stability gating and cooldown logic so only consistent, intentional gestures generate commands.\n\nControl layer: An Arduino finite state machine with four states — IDLE, ARMED, ACTIVE, ALERT — where commands arriving over serial are validated against the current state and invalid transitions are explicitly ignored.\n\nFeedback: RGB LED, white LED and active buzzer representing state and urgency, using non-blocking millis() timing so the system stays responsive while signalling, including a distinct panic override.",
    insight: "Separating perception from control was the whole design. The vision layer can only suggest a command; it can never enforce one. Designing around the failure case first produced an architecture that reflects how safety-critical systems are actually built — the untrusted component proposes, the trusted component decides.",
    tech: ['OpenCV', 'MediaPipe', 'Python', 'Arduino', 'Finite State Machine', 'Serial Communication', 'C / C++'],
    github: 'https://github.com/KASISHJAIN/Vision-Based-Secure-Control-Panel',
  },
  memoir: {
    tag: 'Backend · Applied AI · ACM Projects · Jan 2026',
    title: 'Memoir — Digital Memory Preservation App',
    summary: 'Scan physical greeting cards with OCR, auto-tag them with AI, and find them by meaning with semantic vector search.',
    problem: "Handwritten cards carry real emotional value but get lost or thrown away, and there's no good way to rediscover them later. Memoir turns physical cards into a searchable digital collection.",
    built: "As backend developer, I built the Flask ingestion pipeline powering the AI features: a /process-card endpoint chaining optical character recognition, AI tag generation and embedding generation in a single call.\n\nImplemented semantic vector search using OpenAI embeddings with pgvector in Supabase, and built the frontend service files for cards, folders, friendships, messaging and conversations in TypeScript against Supabase.",
    insight: "Semantic search changes how people find memories. Someone searching 'a card from someone who appreciates me' can surface an appreciation card even when those exact words never appear in it — because the search understands meaning rather than matching keywords. Watching that work was the most rewarding part.",
    tech: ['Flask', 'Python', 'TypeScript', 'Supabase', 'pgvector', 'PostgreSQL', 'OpenAI Embeddings', 'OCR'],
    github: 'https://github.com/acm-projects/Memoir',
  },
  solar: {
    tag: 'Systems Engineering · BIM · Sustainable Power · Jan–Dec 2025',
    title: 'Solar-Powered Water Purification System',
    winner: true,
    winnerLabel: '🏆 UTDesign EPICS Special Commendation Award',
    summary: 'A 3D digital twin and off-grid 10.3 kW solar plant for a containerized purification system, earning a Special Commendation Award.',
    problem: "A nonprofit partner needed a mobile, 20-ft containerized purification system for rural Peru. The project required moving from conceptual 2D layouts into an industry-standard 3D BIM environment to confirm structural integrity and spatial feasibility before shipping.",
    built: "3D digital twin: Built a full model from scratch in Autodesk Revit, creating custom 3D families for batteries, pumps and inverters for precise spatial coordination.\n\nStructural load: Designed a fixed-mount racking system and frame supports to distribute the 10.3 kW array's weight across the container roof and reinforced walls.\n\nCost and feasibility: Managed the bill of materials and ran load analysis in Excel to size the 120 kWh battery bank.\n\nDocumentation: Delivered a complete construction sheet set across two semesters — electrical schematics, wiring diagrams and equipment layouts.",
    insight: "Getting proficient in Revit in under four months taught me that 'industry standard' isn't a label, it's a shared language that lets multidisciplinary teams catch expensive errors before anyone turns a bolt.",
    tech: ['Autodesk Revit', 'BIM', 'Fusion 360', 'Solar & Battery Systems', 'Electrical Schematics', 'Structural Load Analysis', 'Excel'],
    github: '',
    press: { label: 'Read the VAVV article &#x2197;&#xFE0E;', url: 'https://veraaquaveravita.org/news/out-of-thin-air-how-vavv-and-utd-students-are-bringing-clean-water-to-peru' },
  },
  jiramate: {
    tag: 'AI / LLMs · Full-Stack · HackUTD 2025 · Nov 2025',
    title: 'JiraMate — AI Workflow Automation',
    summary: 'A full-stack AI partner for Jira that automates backlog grooming and user story generation.',
    problem: "Product managers spend their time in Jira, but Jira doesn't reason about the data it holds — sorting backlogs, writing acceptance criteria and translating feature requests into technical stories stays manual.",
    built: "The AI engine: Integrated Nemotron large language models through the OpenRouter interface, working through significant server-side inconsistency and configuration issues.\n\nThe stack: Node.js and Express backend, React and Tailwind frontend, Firebase for real-time storage of generated stories.\n\nResearch: Interviewed PNC representatives on-site at HackUTD to map real Jira workflows and PM pain points before building.\n\nAutomated logic: Dynamic backlog sorting by priority and auto-generated acceptance criteria based on historical Jira patterns.",
    insight: "Integrating an LLM is easy; making it reliable is hard. Non-deterministic API failures taught me to treat a model as an untrusted service and put a validation layer in front of its output — the same instinct I later used to keep a vision model from directly controlling hardware.",
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'Firebase', 'Nemotron', 'OpenRouter', 'REST API'],
    github: 'https://github.com/kritigoomer/JiraMate',
  },
  pantryfy: {
    tag: 'Full-Stack · AI Integration · April 2025',
    title: 'Pantry-fy — Intelligent Recipe Discovery',
    summary: "A fridge-first search engine that turns the ingredients you already have into meal plans.",
    problem: "Most recipe platforms are built for shoppers, not for people trying to use what they already have. The tool needed to handle messy input — typos, uncommon ingredients — and pull real data from external APIs without overwhelming the user.",
    built: "Backend: Node.js and Express interfacing with the Spoonacular API, handling ingredient-based queries with fallbacks for broken image links and missing data.\n\nFrontend: Responsive mobile-first interface in React and Bootstrap.\n\nAI: Integrated Gemini for experimental recipe generation, with prompt engineering to keep responses structured and safe.\n\nData: MongoDB for persistent user pantries and saved recipes.",
    insight: "The hardest part of a full-stack app isn't the happy path, it's the edge cases. Typos in ingredient names and inconsistent model responses forced a resilient validation layer — smart apps shouldn't feel complex, they should quietly absorb the mess.",
    tech: ['React', 'Bootstrap', 'Node.js', 'Express', 'MongoDB', 'Spoonacular API', 'Gemini', 'REST API'],
    github: 'https://devpost.com/software/pantry-fy',
  },
};

/* ── INVOLVEMENT ── */
const INVOLVEMENT = [
  {
    num: '01', date: 'Aug 2026–Present',
    org: 'Millennium Fellowship',
    role: 'Technical Lead · ScrubAI · UN Academic Impact × MCN',
    desc: 'Selected for the Millennium Fellowship Class of 2026. Technical lead on ScrubAI, an offline system that verifies the surgical scrub protocol using speech recognition and computer vision. Rebuilding it to run on a single Raspberry Pi, with an accuracy study planned across 20–30 volunteers.',
  },
  {
    num: '02', date: 'Mar 2026–Present',
    org: 'Break Through Tech AI — Cornell Tech',
    role: 'AI Studio Fellow · Industry Challenge Project',
    desc: 'Selected as an AI & ML Fellow through Break Through Tech at Cornell Tech, then into the Fall 2026 AI Studio on an industry challenge project. Building a fraud-detection agent that approves, routes to human review, or rejects submitted identity documents.',
  },
  {
    num: '03', date: 'Sep 2025–Present',
    org: 'Cybersecurity Club UTD',
    role: 'Logistics Officer',
    desc: 'Managing operations, procurement, and event coordination for technical workshops and skill-building sessions.',
  },
  {
    num: '04', date: 'Jan–Dec 2026',
    org: 'ACM Projects UTD',
    role: 'Backend Developer · Memoir',
    desc: 'Built the Flask backend and semantic search for Memoir, a digital memory preservation app, as part of ACM Projects.',
  },
  {
    num: '05', date: 'Feb–Nov 2026',
    org: 'Girls Who Code UTD',
    role: 'Events Officer',
    desc: 'Organized events supporting the women in computing community at UTD, including room booking and event logistics.',
  },
  {
    num: '06', date: 'Summer 2026',
    org: 'UTD Orientation Leader',
    role: 'Orientation Leader',
    desc: 'Guided incoming students through the transition to university life and represented the Comet community.',
  },
  {
    num: '07', date: 'Sep 2025–May 2026',
    org: 'Society of Women Engineers',
    role: 'BrailLearn · Assistive Tech',
    desc: 'Prototyped an assistive glove that translates finger-movement Braille into text and audio. Won 1st place at SWEMatch.',
  },
  {
    num: '08', date: 'Aug 2025–May 2026',
    org: 'IEEE UTD',
    role: 'Initiatives Officer & Digital Systems Tutor',
    desc: 'Initiatives Officer: event setup, logistics and on-site execution. Tutor: selected to tutor Digital Systems (CE 2310), covering logic design, Boolean algebra and finite state machines for 20+ students.',
  },
  {
    num: '09', date: 'Sep–Dec 2025',
    org: 'AIAA UTD',
    role: 'Comet Rocketry L1 · Avionics',
    desc: 'Designed ESP32-based avionics and telemetry logging for a high-G launch vehicle, and ran pre-flight system validation and sensor stress-testing.',
  },
  {
    num: '10', date: 'Jan–Dec 2025',
    org: 'EPICS UTDesign',
    role: 'Financial Officer · Solar Water Purification',
    desc: 'Co-designed a solar-powered clean water system for rural Peru. Received the EPICS Special Commendation Award.',
  },
  {
    num: '11', date: 'May 2024–Dec 2025',
    org: 'CodePath',
    role: 'College Peer Mentor · Web, Cyber, DSA',
    desc: 'Mentored students as a College Peer Mentor. Earned CodePath certifications in Web Development, Cybersecurity, and Data Structures & Algorithms.',
  },
  {
    num: '12', date: 'Oct–Dec 2025',
    org: 'SASE × Texas Instruments',
    role: 'Mentee · TI Mentoring Program',
    desc: 'Gained insight into lab-based silicon validation and post-fabrication testing workflows from TI engineers.',
  },
  {
    num: '13', date: 'Sep–Nov 2025',
    org: 'Ladies in Tech Mentoring',
    role: 'Mentor · Freshman Advising',
    desc: 'Mentored freshman students on course navigation, academic transitions, and early engineering challenges.',
  },
  {
    num: '14', date: 'Jan–May 2025',
    org: 'ACM Mentorship Program',
    role: 'Mentee',
    desc: 'Received guidance on technical skills and career preparation from experienced engineers.',
  },
  {
    num: '15', date: 'Jan–May 2025',
    org: 'UTD Road Warriors',
    role: 'Mentee · Commuter Mentorship',
    desc: 'Commuter community-building events and mentorship on balancing academics, involvement and personal growth.',
  },
  {
    num: '16', date: 'Jun–Aug 2023',
    org: 'Meshtek Inc.',
    role: 'Software Engineering Intern',
    desc: 'Built a cross-platform application used by 10+ institutional clients and assembled a 500+ profile dataset that improved search and retrieval accuracy.',
  },
];

/* ── SKILLS ── */
const SKILLS = [
  {
    label: 'Languages',
    pills: ['Python', 'C / C++', 'JavaScript', 'TypeScript', 'SQL', 'Verilog', 'MATLAB', 'HTML / CSS'],
  },
  {
    label: 'Embedded & Hardware',
    pills: ['FreeRTOS', 'STM32 (Nucleo-F446RE)', 'ESP32 / ESP32-S3', 'Arduino', 'MSP430 / MSP432', 'Raspberry Pi', 'PlatformIO', 'I2C / SPI / UART', 'FSM Design', 'Sensor Integration', 'BMP280', 'Force-Sensitive Resistors', 'SD Logging', 'Soldering', 'Oscilloscope', 'Multimeter'],
  },
  {
    label: 'AI, ML & Computer Vision',
    pills: ['LangChain', 'Ollama', 'OpenAI API', 'OpenCV', 'MediaPipe', 'Whisper', 'scikit-learn', 'XGBoost', 'Semantic Vector Search', 'pgvector', 'Embeddings', 'Prompt Engineering', 'NumPy', 'Matplotlib'],
  },
  {
    label: 'Software & Full-Stack',
    pills: ['Flask', 'FastAPI', 'Node.js', 'Express', 'React', 'REST APIs', 'WebSockets', 'PostgreSQL', 'Supabase', 'Firebase', 'MongoDB', 'Tailwind CSS', 'Linux'],
  },
  {
    label: 'Tools & Design',
    pills: ['Git / GitHub', 'Claude Code', 'Cursor', 'VS Code', 'Jira', 'Figma', 'Autodesk Revit', 'Fusion 360', 'Excel (Advanced)'],
  },
];

/* ── UPDATES (newest first) ── */
const UPDATES = [
  {
    date: 'Dec 2026',
    text: '<strong>RTOS Flight Logger.</strong> Rebuilding my rocketry avionics logger on FreeRTOS — five priority-scheduled tasks, a queue between sampling and SD logging, per-task watchdogs, and a host-side harness that already caught a landing detector which could never have fired.',
    tag: 'Embedded · FreeRTOS · STM32',
  },
  {
    date: 'Nov 2026',
    text: '<strong>Honorable Mention at HackUTD 2026 — EOG Resources track.</strong> Solo 24-hour build: fault detection that found 23 of 23 events with no false alarms, a cost model that cut the worst case from $12,000 to $3,088, and a live ESP32-S3 hardware twin feeding the same detection path as the production data.',
    tag: 'HackUTD · Honorable Mention · Embedded',
  },
  {
    date: 'Aug 2026',
    text: '<strong>Started Break Through Tech AI Studio.</strong> Building a fraud-detection agent in LangChain with a local language model — it calls a forged-ID classifier as a tool and decides to approve, route to human review, or reject, with a written explanation.',
    tag: 'Break Through Tech · Applied AI · Agents',
  },
  {
    date: 'Aug 2026',
    text: '<strong>Selected — Millennium Fellowship, Class of 2026.</strong> Joined the UN Academic Impact and Millennium Campus Network fellowship with ScrubAI as my fellowship project.',
    tag: 'Millennium Fellowship · ScrubAI',
  },
  {
    date: 'Summer 2026',
    text: '<strong>UTD Orientation Leader.</strong> Guided incoming students through their transition to university life.',
    tag: 'Leadership · UTD',
  },
  {
    date: 'Apr 2026',
    text: '<strong>BrailLearn — 1st place at SWEMatch.</strong> Our assistive Braille input glove won first place, recognized for impact in accessible wearable technology.',
    tag: 'SWEMatch · 1st Place · Assistive Tech',
  },
  {
    date: 'Mar 2026',
    text: '<strong>Won our track at WEHack UTD — ScrubAI.</strong> Built an offline surgical scrub verification system using Whisper and OpenCV optical flow in 24 hours.',
    tag: 'WEHack UTD · Track Winner · CV',
  },
  {
    date: 'Mar 2026',
    text: '<strong>Selected — Break Through Tech AI at Cornell Tech.</strong> Accepted as an AI & ML Fellow in a competitive program focused on applied ML and real-world AI systems.',
    tag: 'Cornell Tech · AI/ML · Fellowship',
  },
  {
    date: 'Feb 2026',
    text: '<strong>Vision Control Panel integration.</strong> Completed the Python-to-Arduino bridge with stable serial communication and FSM-enforced safety protocols — the vision layer can suggest, but never enforce.',
    tag: 'Personal Project · CV · Embedded',
  },
  {
    date: 'Jan 2026',
    text: '<strong>Memoir kickoff (ACM Projects).</strong> Started backend development for semantic memory search using Flask and pgvector.',
    tag: 'ACM Projects · Backend · AI',
  },
  {
    date: 'Dec 2025',
    text: '<strong>EPICS solar project complete.</strong> Delivered full Revit 3D models and a construction sheet set. Received the Special Commendation Award.',
    tag: 'EPICS · Award · BIM',
  },
  {
    date: 'Nov 2025',
    text: '<strong>Built JiraMate at HackUTD 2025.</strong> Shipped an AI tool using Node.js and Nemotron LLMs with a validation layer that turns non-deterministic model output into structured Jira stories.',
    tag: 'Hackathon · Full-Stack · AI',
  },
  {
    date: 'Sep 2025',
    text: '<strong>Fall involvement.</strong> Joined AIAA Comet Rocketry (Avionics), SWE Assistive Tech (BrailLearn), and the Cybersecurity Club as Logistics Officer.',
    tag: 'Embedded · Assistive Tech · Leadership',
  },
  {
    date: 'Aug 2025',
    text: '<strong>Technical foundation.</strong> Completed CodePath TIP 102 (Data Structures & Algorithms) and CYB 101 (Cybersecurity Fundamentals).',
    tag: 'CodePath · DSA · Cybersecurity',
  },
  {
    date: 'Jun 2025',
    text: '<strong>TI mentorship.</strong> Selected for the Texas Instruments Mentoring Program to study embedded systems and the semiconductor engineering pipeline.',
    tag: 'SASE · Texas Instruments · Embedded',
  },
];

/* ── CONTACT ── */
const CONTACT = {
  heading: 'Open to internships<br>for Summer 2027.',
  sub: "Embedded systems, firmware, and applied AI — especially systems where reliability isn't optional. If you're building something interesting, reach out.",
  press: {
    text: 'As featured in',
    label: 'Vera Aqua Vera Vita &#x2197;&#xFE0E;',
    url: 'https://veraaquaveravita.org/news/out-of-thin-air-how-vavv-and-utd-students-are-bringing-clean-water-to-peru',
  },
  links: [
    { label: 'Email me →',          href: 'mailto:iamkasishjain@gmail.com', style: 'primary' },
    { label: 'LinkedIn &#x2197;&#xFE0E;', href: 'https://linkedin.com/in/kasishjain', style: 'outline', target: '_blank' },
    { label: 'GitHub &#x2197;&#xFE0E;',   href: 'https://github.com/KASISHJAIN',      style: 'outline', target: '_blank' },
  ],
};