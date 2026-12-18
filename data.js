// data.js — Nahush Shrivatsa's portfolio content

const PROFILE = {
  name: "Nahush Shrivatsa",
  initial: "nahush",
  short: "ns",
  role: "algorithms, systems & ai",
  location: "New York City",
  email: "ns6928@nyu.edu",
  github: "github.com/nahvats",
  githubUrl: "https://github.com/nahvats",
  linkedin: "linkedin.com/in/nahush-shrivatsa",
  linkedinUrl: "https://www.linkedin.com/in/nahush-shrivatsa/",
  scholar: "scholar.google.com/citations?user=cUALGg0AAAAJ",
  scholarUrl: "https://scholar.google.com/citations?user=cUALGg0AAAAJ&hl=en",
  // ?v= busts browser + CDN caches whenever the file is replaced. Bump on change.
  resumeUrl: "./nahush_resume.pdf?v=2",
  photo: "./me.jpg?v=2",
};

// Boot lines that "type out" in the hero before the name lands.
// The `$ ` prompt is added by CSS — don't include it here.
const BOOT_LINES = [
  { cmd: true,  text: "whoami" },
  { cmd: false, text: "nahush shrivatsa — researcher and engineer @ nyu" },
];

// Education — TODO(nahush): confirm degrees and dates.
// `logo` and `banner` are optional; missing files fall back to a monogram
// tile and a gradient banner. See assets/README.md.
const EDUCATION = [
  {
    school: "New York University",
    mark: "NYU",
    logo: "./assets/logos/nyu.png",
    logoBleed: true,   // filled purple square; fills the tile edge to edge
    banner: "./assets/campus/nyu.jpg",
    degree: "M.S. Computer Science",
    years: "2025 — 2027",
    loc: "New York, NY",
    did: "Building agent-based simulations of recommender-shaped urban travel at the RUN Lab, and leading projects and network engineering (BGP EVPN, VXLAN, switch power benchmarking) at NYU IT's High Speed Research Network.",
  },
  {
    school: "University of Washington",
    mark: "UW",
    logo: "./assets/logos/uw.png",
    logoBleed: true,   // already a full-bleed square icon; no inset needed
    banner: "./assets/campus/uw.jpg",
    degree: "B.S. Computer Science",
    years: "2021 — 2025",
    loc: "Seattle, WA",
    did: "Studied neural representations and dynamics in RNNs at the Golub Lab, led software engineering on Washington Tunneling's category winning tunnel boring machine, and taught as a 4x TA at the Allen School.",
  },
];

// Experience — `current: true` renders a quiet "Current" status chip.
const EXPERIENCE = [
  {
    year: "2026 — now",
    role: "Technical Program Lead & Network Engineer",
    company: "NYU IT · HSRN",
    desc: "I direct 6 team leaders and 40+ students across 12 networking, AR/VR, and robotics projects. I configured BGP EVPN with VXLAN overlays and ESI multihoming across Celestica DS4000 switches to inform a large-scale vendor order, and built a Prometheus-backed tool that projects network-wide energy use from measured per-port power draw. I also assembled a CaImAn + FIOLA pipeline for the Fenton Lab that turns neuronal fluorescence imaging into real-time activity signals.",
    loc: "New York, NY",
    current: true,
  },
  {
    year: "2026 — now",
    role: "Graduate Researcher",
    company: "RUN Lab · NYU CUSP",
    desc: "First-author paper GeoRecSim won Best Paper Runner-Up at the ACM SIGSPATIAL 2026 GeoSim workshop. I built the FastAPI backend and React visualization for an open-source agent-based simulation of how recommender systems shape urban travel, streaming live agent movement over an OpenStreetMap road network. I also proposed and maintain the lab's compute server (Ubuntu, PostgreSQL + PostGIS) for large-scale census and mobility data.",
    loc: "New York, NY",
    current: true,
  },
  {
    year: "2024 — 2025",
    role: "Lead Software Engineer",
    company: "Washington Tunneling",
    desc: "Sole embedded engineer for a tunnel boring machine, writing the full C++ stack on ESP32 microcontrollers for closed-loop real-time motor control and telemetry. Designed the serial protocol and Python server bridging the microcontrollers to a TypeScript frontend for low-latency commands and live data.",
    loc: "Seattle, WA",
  },
  {
    year: "2024 — 2025",
    role: "Undergraduate Researcher",
    company: "Golub Lab · UW",
    desc: "Replicated Mante et al. (2013), training recurrent neural networks to recover the low-dimensional dynamics underlying decision-making in prefrontal cortex. Built a modular, SLURM-friendly PyTorch + Hydra platform fusing custom RNNs with biomechanical simulations.",
    loc: "Seattle, WA",
  },
  {
    year: "2024",
    role: "Software Engineer Intern II",
    company: "Nokia",
    desc: "Developed a Customer Experience Index that distills large KPI datasets into a single actionable score using MongoDB, a Python Flask app, and Grafana dashboards, cutting ~60% of analyst time per report. Led OpenShift administration, deploying 10+ containerized workloads and 4 GitLab CI/CD pipelines.",
    loc: "Dubai, UAE",
  },
  {
    year: "2024 — 2025",
    role: "Undergraduate Teaching Assistant",
    company: "Allen School · UW",
    desc: "TA for Programming Languages (types, scope, semantics, ASTs in OCaml, Ruby, and Scheme) and Systems Architecture (pointers, caches, x86 assembly) to 75+ students, and delivered guest lectures to 80+.",
    loc: "Seattle, WA",
  },
  {
    year: "2023",
    role: "Software Engineer Intern I",
    company: "Nokia",
    desc: "Built a distributed, GPG-encrypted file store using Apache NiFi and Bash, lifting transfer throughput 1.6× over the workflow it replaced.",
    loc: "Dubai, UAE",
  },
  {
    year: "2023",
    role: "Software Engineer Intern",
    company: "techcarrot",
    desc: "Drove early cross-platform development for a residential community app serving 10k users. Translated Figma designs into reusable React Native components.",
    loc: "Dubai, UAE",
  },
  {
    year: "2023",
    role: "Engineering Intern",
    company: "Jacobs Solutions",
    desc: "Wrote a Python tool that models Van der Meer wave forces for engineering calculations. Automated file synchronization between private cloud storage and SharePoint.",
    loc: "Dubai, UAE",
  },
];

// Projects — clicking opens the GitHub repo in a new tab.
const PROJECTS = [
  {
    id: "home-server",
    title: "Home Server",
    year: "2025",
    summary: "15+ Docker containers across isolated network stacks on a Raspberry Pi 5, with zero-downtime rolling updates via systemd and remote access over Tailscale. Currently hosting this site!",
    tags: ["Docker", "WireGuard", "Caddy"],
    href: "https://github.com/nahvats",
  },
  {
    id: "distributed-kv",
    title: "Distributed KV Store",
    year: "2023",
    summary: "Sharded, linearizable, fault-tolerant key-value store in Java. Multi-Paxos with leader election, primary-backup replication and live shard migration.",
    tags: ["Java", "Multi-Paxos", "Sharding"],
    private: true,
  },
  {
    id: "dubhacks-22",
    title: "DubHacks '22",
    year: "2022",
    summary: "Employment app for underrepresented minorities. Led front-end. Won Best Use of Google Cloud at a 500+ participant hackathon.",
    tags: ["React Native", "TypeScript", "GCP"],
    href: "https://github.com/nahvats/Together",
  },
  {
    id: "chemlab",
    title: "ChemLab",
    year: "2020",
    summary: "Full-stack lab equipment management platform with inventory tracking, account balances and customer profiles.",
    tags: ["Python", "Flask", "SQL"],
    href: "https://github.com/nahvats/chemLab",
  },
];


// Social profiles, shown as icon links in the hero. `icon` keys into the
// brand marks in Sections.jsx — adding one here needs a path added there too.
const SOCIALS = [
  { icon: "linkedin", label: "LinkedIn",       href: PROFILE.linkedinUrl },
  { icon: "github",   label: "GitHub",         href: PROFILE.githubUrl },
  { icon: "scholar",  label: "Google Scholar", href: PROFILE.scholarUrl },
  { icon: "resume",   label: "Resume",         href: PROFILE.resumeUrl },
];

// Accent themes — cyclable via the terminal `theme` command.
// `accent` is the dark-mode value; `accentLight` is darkened so it stays
// legible on white. Glow and soft fills derive from these via color-mix.
const THEMES = [
  { id: 'blue',   name: 'indigo blue',     accent: '#7c8cff', accentLight: '#4a55d4' },
  { id: 'lime',   name: 'chartreuse lime', accent: '#c5f74f', accentLight: '#5b7411' },
  { id: 'coral',  name: 'coral',           accent: '#ff7a59', accentLight: '#c9421f' },
  { id: 'amber',  name: 'amber',           accent: '#f5b942', accentLight: '#8a6100' },
  { id: 'teal',   name: 'mint teal',       accent: '#7dd3c0', accentLight: '#0f766e' },
];

Object.assign(window, {
  PROFILE, BOOT_LINES, EDUCATION, EXPERIENCE, PROJECTS, THEMES, SOCIALS,
});
