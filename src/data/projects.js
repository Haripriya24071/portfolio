export const projects = [
  {
    id: "apiradar",
    lookNumber: "LOOK 01",
    season: "INFRASTRUCTURE // PRE-EMPTIVE AI",
    title: "ApiRadar",
    tagline: "Don't find out your API broke in production. Find out 3 months before it does.",
    inspiration:
      "Inspired by weather radar—seeing a storm forming miles offshore before the first drop hits the runway.",
    howItWorks:
      "Monitors upstream dependency changes asynchronously using Celery + Redis workers, parses breaking-change diffs with LLMs, and maps impact across your codebase before a deploy ever fails.",
    conceptLearned: "Asynchronous Impact Analysis & AST/Diff LLM Triage",
    stack: ["Python", "FastAPI", "PostgreSQL", "Celery", "Redis", "React", "TypeScript"],
    repoUrl: "https://github.com/Haripriya24071/ApiRadar",
    liveUrl: null,
    material: "structural-steel",
  },
  {
    id: "bufferzero",
    lookNumber: "LOOK 02",
    season: "SYSTEMS // 3D SIMULATION LAB",
    title: "BufferZero",
    tagline: "Interactive Computer Architecture lab for Cache Block Size, DMA offload & U-shaped AMAT curves.",
    inspiration:
      "Inspired by watching highway tollbooths jam—why does a 4K video stutter when the CPU is busy copying bytes?",
    howItWorks:
      "Visualizes Average Memory Access Time (AMAT) as a live U-shaped curve in Three.js, letting you tweak cache block sizes and toggle Direct Memory Access (DMA) hardware offload to watch latency drop in real time.",
    conceptLearned: "U-Shaped AMAT Curves & DMA Hardware Offload",
    stack: ["TypeScript", "Three.js", "Computer Architecture"],
    repoUrl: "https://github.com/Haripriya24071/BufferZero",
    liveUrl: "https://bufferzero.vercel.app/",
    material: "the-loom",
  },
  {
    id: "dae",
    lookNumber: "LOOK 03",
    season: "RAG // DOCUMENT INTELLIGENCE",
    title: "DAE",
    tagline: "Dual FAISS vector stores + LLaMA cross-examining two documents for contradictions & blind spots.",
    inspiration:
      "Inspired by a courtroom cross-examination—putting two contracts side-by-side and asking what one hides that the other reveals.",
    howItWorks:
      "Indexes each document into its own isolated FAISS vector store, runs semantic alignment queries through LangChain + LLaMA, and streams real-time contradictions, agreements, and blind spots.",
    conceptLearned: "Dual-Index RAG & Cross-Document Contradiction Detection",
    stack: ["Python", "Flask", "LangChain", "FAISS", "LLaMA", "Hugging Face"],
    repoUrl: "https://github.com/Haripriya24071/DAE",
    liveUrl: "https://dae-uz9b.onrender.com/",
    material: "raw-silk",
  },
  {
    id: "keyclean",
    lookNumber: "LOOK 04",
    season: "AUDIO DSP // ZERO CLOUD",
    title: "Keyclean",
    tagline: "Zero-latency local DSP pipeline that surgically removes mechanical keyboard clicks from WAV audio.",
    inspiration:
      "Inspired by isolating a single raindrop's sharp tap from a smooth ocean wave—pure signal math, zero cloud APIs.",
    howItWorks:
      "Detects high-frequency transient spikes characteristic of mechanical switches directly in local WAV buffers and suppresses them without smearing human voice frequencies.",
    conceptLearned: "Transient Detection & Local Real-Time Audio DSP",
    stack: ["JavaScript", "Web Audio", "DSP"],
    repoUrl: "https://github.com/Haripriya24071/Keyclean",
    liveUrl: "https://keyclean.vercel.app/",
    material: "structural-steel",
  },
  {
    id: "redline",
    lookNumber: "LOOK 05",
    season: "HEALTHCARE // COORDINATION",
    title: "Redline",
    tagline: "Hospital Emergency Management System & Multi-Hospital Coordination.",
    inspiration:
      "Inspired by air-traffic control—when seconds decide outcomes, ambulances shouldn't guess which ER has capacity.",
    howItWorks:
      "Coordinates live bed availability, triage priority, and multi-hospital routing in a unified high-contrast command interface built for zero-hesitation decisions.",
    conceptLearned: "Multi-Node Triage Routing & High-Contrast Emergency UX",
    stack: ["Python", "Web", "Systems"],
    repoUrl: "https://github.com/Haripriya24071/Redline",
    liveUrl: "https://redline-gamma-vert.vercel.app/",
    material: "structural-steel",
  },
  {
    id: "prism",
    lookNumber: "LOOK 06",
    season: "MULTI-AGENT // STRATEGY",
    title: "Prism",
    tagline: "Six-agent AI swarm turning raw fragmented ideas into investor-ready Business Requirements Documents.",
    inspiration:
      "Inspired by a fashion house critique room—six sharp specialists tearing a raw sketch apart so the final piece survives the runway.",
    howItWorks:
      "Orchestrates six specialized AI agents grounded in live data to stress-test assumptions, surface risks, and explain every requirement line by line.",
    conceptLearned: "Multi-Agent Adversarial Critique & Grounded Synthesis",
    stack: ["Python", "Multi-Agent AI", "Live Grounding"],
    repoUrl: "https://github.com/Haripriya24071/Prism",
    liveUrl: "https://prism-nu-five.vercel.app/",
    material: "raw-silk",
  },
];
