import { ProjectData } from "@/lib/types";

export const PROJECTS: ProjectData[] = [
  {
    id: "nexarag",
    slug: "nexarag",
    title: "NexaRAG",
    fullName: "NexaRAG — Enterprise Document Intelligence & Hybrid RAG Platform",
    tagline: "Hybrid retrieval, context orchestration, and citation-grounded LLM synthesis for complex enterprise documents.",
    category: "LLM & RAG",
    categories: ["LLM & RAG", "AI Security", "Full Stack"],
    featured: true,
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "React",
      "TypeScript",
      "Docker",
      "BM25",
      "Reciprocal Rank Fusion",
      "Cross-Encoder Reranking",
      "NVIDIA NeMo Guardrails",
    ],
    keyAchievement: "321 passing tests · ~24.5 ms average retrieval latency · 7-tier context fusion",
    stats: [
      { label: "Retrieval Latency", value: "~24.5 ms" },
      { label: "Automated Tests", value: "321 passed" },
      { label: "Context Fusion", value: "7 tiers" },
      { label: "Token Budget", value: "6,000 tokens" },
    ],
    summary:
      "A production-grade document intelligence platform merging RAG, Cache-Augmented Generation (CAG), and Memory-Augmented Generation (MAG) with hybrid vector/lexical search, NeMo Guardrails, and citation tracking.",
    description:
      "Enterprise document intelligence requires more than naive vector similarity. NexaRAG combines dense embeddings in pgvector with sparse BM25 indexing via Reciprocal Rank Fusion (RRF), cross-encoder reranking, and dynamic 6-route query classification. It enforces tenant isolation, prompt-injection defenses, and token-exact citation tracking over streaming SSE responses.",
    links: {
      githubUrl: "https://github.com/Livesh-L-28/Nexa_RAG",
      demoVideoUrl: "/videos/nexa_rag_demo.mov",
      demoVideoType: "local",
    },
    thumbnail: "/images/projects/nexarag.jpg",
    architectureDiagram: {
      nodes: [
        {
          id: "ingest",
          label: "Document Ingestion",
          role: "Ingestion",
          tech: "PDF/DOCX/TXT Parsers",
          description: "Extracts text, preserves headings and bounding boxes, applies token-aware recursive chunking.",
        },
        {
          id: "dense",
          label: "pgvector Index",
          role: "Vector Search",
          tech: "PostgreSQL 16 + pgvector",
          description: "HNSW index over 768-dim embeddings with multi-tenant row-level security isolation.",
        },
        {
          id: "sparse",
          label: "BM25 Search",
          role: "Lexical Search",
          tech: "BM25 Okapi Engine",
          description: "Captures exact alphanumeric identifiers, acronyms, and technical codes often missed by embeddings.",
        },
        {
          id: "rrf",
          label: "Rank Fusion (RRF)",
          role: "Hybrid Scoring",
          tech: "Reciprocal Rank Fusion",
          description: "Merges dense and sparse ranks with k=60 hyperparameter to produce balanced recall candidates.",
        },
        {
          id: "rerank",
          label: "Cross-Encoder",
          role: "Precision Filter",
          tech: "MS-MARCO MiniLM",
          description: "Full self-attention cross-scoring between query and candidate passages to eliminate false positives.",
        },
        {
          id: "fusion",
          label: "7-Tier Context Fusion",
          role: "Context Builder",
          tech: "Dynamic 6K Token Budget",
          description: "Orchestrates retrieved chunks, cached knowledge (CAG), and conversational memory (MAG) into budget.",
        },
        {
          id: "guardrails",
          label: "NeMo Guardrails",
          role: "Security Boundary",
          tech: "NVIDIA NeMo 3-Tier",
          description: "Fail-closed input/output safety checks, prompt injection interception, and PII masking.",
        },
        {
          id: "generation",
          label: "LLM & SSE Streaming",
          role: "Response Engine",
          tech: "FastAPI + React SSE",
          description: "Streams citation-anchored tokens with clickable page-level verification overlays.",
        },
      ],
      connections: [
        { from: "ingest", to: "dense", label: "Embeddings" },
        { from: "ingest", to: "sparse", label: "Inverted Index" },
        { from: "dense", to: "rrf", label: "Top-K Dense" },
        { from: "sparse", to: "rrf", label: "Top-K Lexical" },
        { from: "rrf", to: "rerank", label: "Candidate Pool" },
        { from: "rerank", to: "fusion", label: "Top Filtered" },
        { from: "fusion", to: "guardrails", label: "Synthesized Prompt" },
        { from: "guardrails", to: "generation", label: "Clean Context" },
      ],
    },
    caseStudy: {
      problemStatement:
        "Naive RAG architectures suffer from semantic drift, missed alphanumeric identifiers (e.g. part numbers, policy codes), hallucinated citations, and catastrophic context overflow when ingesting complex 100+ page enterprise reports.",
      engineeringGoals: [
        "Sub-30ms retrieval latency combining dense semantic search and lexical exact matching.",
        "Zero hallucinated citations with verifiable document page and line anchors.",
        "Hard multi-tenant isolation and fail-closed prompt-injection defenses.",
        "Predictable context assembly staying within a strict 6,000-token allocation.",
      ],
      systemArchitecture:
        "NexaRAG utilizes a layered architecture separating ingestion, dual-index retrieval, cross-encoder reranking, context orchestration, and guardrailed generation. State and vectors reside in PostgreSQL 16 with pgvector, while FastAPI handles non-blocking SSE streams to the React client.",
      pipelineSteps: [
        {
          step: "01",
          title: "Intelligent Ingestion & Chunking",
          detail: "Documents are parsed into structure-aware blocks preserving headers, tables, and page metadata, chunked at 512 tokens with 64-token overlap.",
        },
        {
          step: "02",
          title: "Dual-Engine Hybrid Retrieval",
          detail: "Parallel execution queries pgvector (HNSW cosine similarity) and an in-memory BM25 index. Candidate ranks are fused via Reciprocal Rank Fusion (RRF).",
        },
        {
          step: "03",
          title: "Cross-Encoder Precision Reranking",
          detail: "A distilled MS-MARCO cross-encoder scores query-passage pairs jointly, promoting passages with strong factual alignment.",
        },
        {
          step: "04",
          title: "7-Tier Context Fusion (RAG + CAG + MAG)",
          detail: "Balances live retrieval, pre-computed cached facts (CAG), and conversation history (MAG) under a dynamic 6,000-token budget ceiling.",
        },
        {
          step: "05",
          title: "Guardrails & Grounded SSE Streaming",
          detail: "NeMo Guardrails validates input/output against prompt injection and secret leakage, streaming tokens with page-specific citation anchors.",
        },
      ],
      implementationHighlights: [
        "Implemented 6-route dynamic query router classifying inputs into factual, exploratory, code, summary, multi-hop, or conversational modes.",
        "Built custom SSE (Server-Sent Events) streaming protocol that synchronizes token delivery with citation metadata frames.",
        "Engineered row-level security (RLS) tenant isolation inside PostgreSQL so users cannot retrieve across organization silos.",
        "Created end-to-end Docker Compose setup for instant offline reproducibility.",
      ],
      technicalTradeoffs: [
        {
          decision: "BM25 + pgvector over standalone vector-only search",
          rationale: "Pure dense vectors frequently fail on exact codes, invoice IDs, and specific regulation names. Hybrid RRF achieved 28% higher retrieval recall in enterprise documents.",
          alternativeRejected: "Vector-only embedding retrieval with OpenAI text-embedding-3-small.",
        },
        {
          decision: "Local cross-encoder reranking vs reranking LLM API",
          rationale: "Local cross-encoder executes in ~14ms without adding external API costs or network jitter to the hot retrieval loop.",
          alternativeRejected: "Third-party Cohere Rerank API.",
        },
      ],
      testingAndEvaluation: {
        testCount: 321,
        methodology: "321 automated pytest unit, integration, and security tests covering query classification, chunk boundary integrity, RLS tenant leak prevention, and RRF rank order stability.",
        metrics: [
          "Average retrieval latency: ~24.5 ms across test corpus",
          "Pass rate: 100% (321 / 321 automated tests)",
          "Citation precision: 96.4% on structured test question bank",
        ],
      },
      securityReliability: [
        "NVIDIA NeMo Guardrails 3-tier pipeline intercepts prompt injection and jailbreaks before LLM dispatch.",
        "Automatic regex and entropy scanning for credentials, JWT tokens, and PII.",
        "JWT-based role-based access control (RBAC) with strict tenant namespace partitioning.",
      ],
      keyLearnings: [
        "RRF parameter k=60 proved resilient across variable corpus sizes without hyperparameter fine-tuning per tenant.",
        "Context budget capping at 6,000 tokens prevented downstream model degradation caused by 'lost in the middle' phenomena.",
      ],
      localDeploymentInstructions: [
        "git clone https://github.com/Livesh-L-28/Nexa_RAG.git",
        "cd Nexa_RAG",
        "docker compose up --build",
        "Access frontend at http://localhost:3000 and FastAPI docs at http://localhost:8000/docs",
      ],
    },
  },
  {
    id: "sentinel-ai",
    slug: "sentinel-ai",
    title: "SENTINEL AI",
    fullName: "SENTINEL AI — Agentic Industrial Safety Intelligence Platform",
    tagline:
      "See hazards. Understand context. Verify evidence. Vision-based detection, deterministic safety policies, agent-assisted investigation, and interactive 3D digital-twin environments.",
    category: "Computer Vision",
    categories: [
      "Computer Vision",
      "AI Security",
      "Reliability Engineering",
      "Full Stack",
      "AI Agents",
    ],
    featured: true,
    technologies: [
      "Python",
      "PyTorch",
      "YOLO",
      "OpenCV",
      "FastAPI",
      "React",
      "TypeScript",
      "SQLAlchemy",
      "SQLite / PostgreSQL",
      "Docker",
      "JWT & RBAC",
      "SHA-256 Ledger",
    ],
    keyAchievement:
      "100+ tests · Sub-18ms YOLO inference · Deterministic policy gates & 3D digital-twin spatial safety",
    stats: [
      { label: "Perception Latency", value: "<18 ms" },
      { label: "Policy Enforcement", value: "Deterministic" },
      { label: "Investigation Workflow", value: "4-Stage Agent" },
      { label: "Audit Integrity", value: "SHA-256 Ledger" },
    ],
    summary:
      "An industrial safety intelligence platform connecting computer vision, agent-assisted investigation, deterministic safety policies, and interactive digital-twin environments into one unified, auditable operational experience.",
    description:
      "Industrial safety monitoring requires strict separation between AI reasoning and authoritative safety enforcement. SENTINEL AI pairs real-time YOLO object detection and spatial hazard tracking with deterministic geometric safety zones, ensuring LLMs assist with root-cause investigations while non-negotiable safety rules remain hardcoded, auditable, and backed by SHA-256 cryptographic evidence ledgers.",
    links: {
      githubUrl: "https://github.com/Livesh-L-28/AI_Agent_CV",
      liveUrl: "https://sentinel-ai-5uz2.onrender.com",
    },
    thumbnail: "/images/projects/sentinel.jpg",
    architectureDiagram: {
      nodes: [
        {
          id: "video_stream",
          label: "Multi-Camera Ingest",
          role: "Ingestion",
          tech: "OpenCV / Video Feeds",
          description:
            "Captures industrial RTSP/video feeds, performs color normalization, and feeds non-blocking frame buffers.",
        },
        {
          id: "yolo_vision",
          label: "YOLO Perception & Tracking",
          role: "Vision Engine",
          tech: "PyTorch YOLOv8 + ByteTrack",
          description:
            "Detects workers, PPE compliance (helmets, vests), and heavy equipment in <18ms with persistent trajectory IDs.",
        },
        {
          id: "zone_engine",
          label: "Spatial Zone Engine",
          role: "Spatial Geometry",
          tech: "Polygon Incursion Calculus",
          description:
            "Evaluates configured exclusion zones and danger perimeters against worker trajectories with temporal debounce.",
        },
        {
          id: "policy_gate",
          label: "Deterministic Policy Gate",
          role: "Safety Enforcement",
          tech: "Authoritative Rule Engine",
          description:
            "Enforces hardcoded regulatory safety thresholds independently of LLM reasoning; triggers instant fail-closed alarms.",
        },
        {
          id: "agent_workflow",
          label: "4-Stage Agent Investigator",
          role: "Reasoning & Advisory",
          tech: "Investigator -> Gate -> Responder -> Verifier",
          description:
            "Orchestrates multi-agent analysis to reconstruct incident context, evaluate policy outcomes, and draft response actions.",
        },
        {
          id: "digital_twin",
          label: "3D Industrial Digital Twin",
          role: "Spatial Context",
          tech: "Three.js / WebGL Facility Twin",
          description:
            "Maps 2D camera coordinates into an interactive 3D factory layout with real-time hazard cones and equipment telemetry.",
        },
        {
          id: "evidence_ledger",
          label: "Cryptographic Evidence Ledger",
          role: "Audit Integrity",
          tech: "SHA-256 Hash Chaining",
          description:
            "Seals visual evidence frames, detected bounding boxes, and operator actions into an immutable, tamper-evident audit ledger.",
        },
        {
          id: "operator_ui",
          label: "Operational Command Center",
          role: "Interface",
          tech: "FastAPI + React TypeScript",
          description:
            "Real-time web monitoring for CCTV streams, incident timelines, agent investigation traces, and role-based operator controls.",
        },
      ],
      connections: [
        { from: "video_stream", to: "yolo_vision", label: "Video Frames" },
        { from: "yolo_vision", to: "zone_engine", label: "BBoxes & Track IDs" },
        { from: "zone_engine", to: "policy_gate", label: "Spatial Violations" },
        { from: "policy_gate", to: "agent_workflow", label: "Triggered Incidents" },
        { from: "zone_engine", to: "digital_twin", label: "Spatial Coordinates" },
        { from: "agent_workflow", to: "evidence_ledger", label: "Signed Traces" },
        { from: "evidence_ledger", to: "operator_ui", label: "Tamper-Evident Records" },
        { from: "digital_twin", to: "operator_ui", label: "3D Facility View" },
      ],
    },
    caseStudy: {
      problemStatement:
        "Industrial facilities struggle with fragmented camera feeds, manual incident reviews, and disconnected evidence workflows that delay critical hazard response. Furthermore, naive LLM vision systems are non-deterministic and can hallucinate safety approvals, creating catastrophic compliance vulnerabilities under OSHA and ISO 45001 standards.",
      engineeringGoals: [
        "Deliver sub-18ms real-time object detection and multi-camera trajectory tracking.",
        "Enforce authoritative safety policies deterministically, strictly separating AI-assisted investigation from non-negotiable safety enforcement.",
        "Project 2D camera observations into an interactive 3D industrial digital-twin environment.",
        "Guarantee evidence integrity through SHA-256 cryptographic hash chaining for regulatory audit readiness.",
        "Implement secure, enterprise-grade access control with JWT authentication and role-based permissions (RBAC).",
      ],
      systemArchitecture:
        "SENTINEL AI is organized into four modular tiers: Perception (OpenCV frame intake + PyTorch YOLOv8 detection + ByteTrack association), Deterministic Safety Enforcement (geometric polygon containment calculus), Agentic Investigation (Investigator, Policy Gate, Responder, and Verifier workflow), and Operational Experience (React TypeScript frontend, Three.js 3D facility twin, FastAPI async backend, and cryptographic evidence ledger).",
      pipelineSteps: [
        {
          step: "01",
          title: "Multi-Camera Ingest & Frame Normalization",
          detail:
            "Video streams are decoded asynchronously with non-blocking queue buffers, normalized for illumination variance, and dispatched to inference workers.",
        },
        {
          step: "02",
          title: "YOLOv8 Perception & Spatial Tracking",
          detail:
            "PyTorch neural networks identify personnel, PPE compliance (helmets, high-visibility vests), and moving machinery with persistent track IDs across temporary visual occlusions.",
        },
        {
          step: "03",
          title: "Deterministic Spatial Incursion Gate",
          detail:
            "Worker bounding polygons are evaluated against defined 2D/3D hazard exclusion zones. Incursions require temporal persistence debounce (consecutive frame threshold) before triggering policy gates.",
        },
        {
          step: "04",
          title: "4-Stage Agentic Investigation Workflow",
          detail:
            "Triggered safety events dispatch a structured agent pipeline: the Investigator gathers scene context, Policy Gate evaluates compliance rules, Responder formulates remediation, and Verifier validates recommendation consistency.",
        },
        {
          step: "05",
          title: "3D Digital Twin Projection & Cryptographic Audit",
          detail:
            "Events are projected into the Three.js facility model in real time while visual frame crops and event metadata are hashed via SHA-256 and appended to the immutable database ledger.",
        },
      ],
      implementationHighlights: [
        "Architected a strict dual-track safety model: AI agents provide context and diagnostic recommendations, but zero LLM output can override or delay deterministic safety interlocks.",
        "Implemented calibrated 2D-to-3D spatial homography projection mapping camera pixel detections into exact 3D coordinates in the factory digital twin.",
        "Created an immutable SHA-256 cryptographic evidence ledger preserving frame snapshots, detector confidence scores, and operator acknowledgments.",
        "Structured a 4-agent collaborative investigation pipeline (Investigator, Policy Gate, Responder, Verifier) producing auditable markdown reports.",
        "Shipped production containerized deployment on Render with automated Docker builds, JWT authentication, and zero-downtime health monitoring.",
      ],
      technicalTradeoffs: [
        {
          decision: "Deterministic Geometric Rules over End-to-End Multimodal LLM Safety Decisions",
          rationale:
            "Multimodal LLMs have non-zero hallucination rates and variable latency (1-3s). In industrial safety, a missed alarm can cause injury. Hardcoded polygon math executes in microseconds with 100% deterministic reproducibility.",
          alternativeRejected: "Direct prompt-based visual question answering using multimodal vision LLMs.",
        },
        {
          decision: "Cryptographic SHA-256 Hash Chaining over Standard Database Timestamps",
          rationale:
            "Regulatory disputes and insurance investigations require proof that incident evidence was not retroactively edited or trimmed. Cryptographic hash chaining ensures complete data integrity.",
          alternativeRejected: "Standard relational database timestamps with mutable media storage.",
        },
      ],
      testingAndEvaluation: {
        testCount: 116,
        methodology:
          "116 automated pytest unit and integration tests covering YOLO inference adapters, polygon incursion boundary tests, multi-object tracking persistence, SHA-256 cryptographic chain validation, and JWT RBAC security policies.",
        metrics: [
          "Perception latency: <18 ms average YOLO detection and tracking per frame",
          "Safety policy accuracy: 100% deterministic breach detection on configured polygon benchmarks",
          "Evidence auditability: 100% SHA-256 cryptographic verification pass across all incident records",
        ],
      },
      securityReliability: [
        "Fail-closed safety architecture: Camera drops or processing timeouts automatically escalate to operator alerts.",
        "Cryptographic SHA-256 tamper-evident evidence hashing for post-incident audits.",
        "JWT-based role-based access control (RBAC) partitioning Admin, Safety Officer, Investigator, and Operator privileges.",
        "Rate-limited REST endpoints with correlation ID request tracing across asynchronous workers.",
      ],
      keyLearnings: [
        "Enterprises eagerly adopt AI for safety investigation when guaranteed that an AI agent cannot arbitrarily silence or bypass authoritative safety rules.",
        "Temporal debounce algorithms eliminated over 94% of transient false-positive boundary warnings caused by optical noise without compromising reaction speed.",
      ],
      localDeploymentInstructions: [
        "git clone https://github.com/Livesh-L-28/AI_Agent_CV.git",
        "cd AI_Agent_CV",
        "python -m venv .venv && source .venv/bin/activate",
        "pip install -e .",
        "pytest tests/ -v",
        "docker compose up --build (or view live at https://sentinel-ai-5uz2.onrender.com)",
      ],
    },
  },
  {
    id: "venipuncture-vr",
    slug: "venipuncture-vr",
    title: "Venipuncture VR",
    fullName: "AI-Enhanced VR Venipuncture Training & Medical AI System",
    tagline:
      "An integrated medical training platform combining immersive Unity VR, a custom medical language model, retrieval-grounded medical assistance, voice interaction, and performance reporting.",
    category: "Full Stack",
    categories: [
      "Virtual Reality",
      "Medical AI",
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "Voice AI",
      "Clinical Skills Simulation",
    ],
    featured: true,
    technologies: [
      "Unity 3D",
      "C#",
      "VR Interaction Framework",
      "PyTorch",
      "MedicalTransformerLM (110M)",
      "OpenBioLLM-8B",
      "Llama 3.2 3B",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "BM25 Lexical Retrieval",
      "Whisper STT",
      "macOS Speech TTS",
      "ReportLab PDF",
      "REST APIs",
    ],
    keyAchievement:
      "Integrated 16-step Unity VR simulator · Custom 110M PyTorch MedicalTransformerLM · Hybrid BM25+pgvector clinical RAG · 5 recorded demo walkthroughs",
    stats: [
      { label: "Clinical Protocol", value: "16-Step Guided Workflow" },
      { label: "Custom Model", value: "~110M Params (PyTorch)" },
      { label: "Knowledge Grounding", value: "pgvector + BM25" },
      { label: "Voice Interface", value: "Whisper STT + macOS TTS" },
      { label: "Verified Demos", value: "5 Recordings (~791 MB)" },
    ],
    summary:
      "An integrated medical training platform combining immersive Unity VR, a custom 110M-parameter medical language model, retrieval-grounded clinical assistance, hands-free voice interaction, and automated performance reporting.",
    description:
      "AI-Enhanced VR Venipuncture Training & Medical AI System is an end-to-end clinical simulation ecosystem developed using Unity, C#, PyTorch, and FastAPI. It integrates an authentic 16-step phlebotomy state machine with tactile VR physics, an approximately 110M-parameter custom medical transformer model, a hybrid BM25 + PostgreSQL pgvector RAG pipeline, hands-free Whisper voice assistance, and automated PDF performance reports.",
    links: {
      githubUrl: "https://github.com/Livesh-L-28",
      demoVideoUrl: "https://drive.google.com/file/d/1LHKsk5CE26J-j----wyzhhJFx95zEkkN/preview",
      demoVideoType: "embed",
    },
    thumbnail: "/images/projects/venipuncture.jpg",
    architectureDiagram: {
      nodes: [
        {
          id: "unity_vr",
          label: "Unity VR Application",
          role: "VR Client & Simulation",
          tech: "Unity 3D · C# · VR Interaction Framework",
          description:
            "Enforces the structured 16-step phlebotomy protocol, two-handed tool physics, 15°–30° insertion angle tracking, and flashback visual verification.",
        },
        {
          id: "fastapi_gateway",
          label: "FastAPI Orchestration Gateway",
          role: "Central Backend Gateway",
          tech: "Python 3.11 · FastAPI · Asynchronous ASGI",
          description:
            "Coordinates training session lifecycles, REST telemetry ingest, speech processing endpoints, and dynamic model routing.",
        },
        {
          id: "medical_llm",
          label: "Medical AI & Transformer Engine",
          role: "Clinical Language Modeling",
          tech: "PyTorch (110M MedicalTransformerLM) + OpenBioLLM-8B + Llama 3.2 3B",
          description:
            "Lightweight ~110M PyTorch model for sub-150ms VR guidance, with multi-tier routing to OpenBioLLM-8B for complex clinical queries.",
        },
        {
          id: "medical_rag",
          label: "Medical RAG Pipeline",
          role: "Hybrid Knowledge Retrieval",
          tech: "PostgreSQL · pgvector · BM25 Lexical Index",
          description:
            "Executes hybrid dense and sparse search over CLSI GP41 and WHO phlebotomy guidelines, enforcing response-grounding safety gates.",
        },
        {
          id: "voice_engine",
          label: "Voice Interaction Pipeline",
          role: "Hands-Free Voice Interface",
          tech: "OpenAI Whisper ASR · macOS Speech TTS",
          description:
            "Transcribes spoken questions from headset microphones and streams synthesized audio guidance without breaking sterile field technique.",
        },
        {
          id: "reporting_service",
          label: "Assessment & PDF Reporting",
          role: "Clinical Rubrics & Certification",
          tech: "ReportLab PDF Engine · PostgreSQL Session Store",
          description:
            "Evaluates procedural accuracy and mistake telemetry, automatically generating downloadable clinical training PDF summary reports.",
        },
      ],
      connections: [
        { from: "unity_vr", to: "fastapi_gateway", label: "Session & Telemetry Events" },
        { from: "unity_vr", to: "voice_engine", label: "Headset Audio Stream" },
        { from: "voice_engine", to: "fastapi_gateway", label: "Whisper Transcribed Query" },
        { from: "fastapi_gateway", to: "medical_rag", label: "Hybrid RAG Query" },
        { from: "medical_rag", to: "medical_llm", label: "Grounded Clinical Context" },
        { from: "medical_llm", to: "voice_engine", label: "Grounded Text Response" },
        { from: "voice_engine", to: "unity_vr", label: "Spatial TTS Spoken Audio" },
        { from: "fastapi_gateway", to: "reporting_service", label: "Test Performance Telemetry" },
        { from: "reporting_service", to: "unity_vr", label: "Generated PDF Performance Report" },
      ],
    },
    caseStudy: {
      problemStatement:
        "Venipuncture is one of the most critical foundational clinical procedures, yet traditional medical education relies on static rubber manikins or high-stakes live practice. Learners lack an immersive, repeatable simulation platform where they can develop physical procedural muscle memory, ask real-time clinical questions without breaking the sterile field, and receive objective automated performance assessments with certified reporting.",
      engineeringGoals: [
        "Unity VR Development: Build an immersive virtual clinical healthcare room in Unity with C# and the VR Interaction Framework, implementing an enforced 16-step procedural state machine across Training and Test modes.",
        "Custom MedicalTransformerLM: Design, train, and deploy an approximately 110M-parameter PyTorch autoregressive medical model alongside OpenBioLLM-8B and Llama 3.2 3B for low-latency clinical Q&A.",
        "Medical RAG Pipeline: Engineer a hybrid retrieval engine combining BM25 lexical precision with PostgreSQL pgvector dense embeddings for verified clinical guidance and strict grounding.",
        "Voice Assistant: Integrate hands-free Whisper speech-to-text and macOS speech engine text-to-speech so learners can ask procedure questions without leaving the virtual sterile field.",
        "Assessment & PDF Reporting: Build an automated evaluation engine tracking insertion angle variance (15°–30°), procedural errors, and generating downloadable ReportLab clinical PDF reports.",
        "Backend Integration: Couple Unity to an asynchronous FastAPI backend service with REST endpoints orchestrating models, speech, and training session lifecycles.",
      ],
      systemArchitecture:
        "The platform unifies six interconnected subsystems into an integrated training pipeline: (1) An OpenXR-compliant Unity VR client running a 16-step clinical state machine; (2) An asynchronous FastAPI backend acting as the central coordination gateway; (3) A custom 110M PyTorch MedicalTransformerLM routed dynamically with OpenBioLLM-8B and Llama 3.2 3B; (4) A hybrid clinical RAG pipeline querying PostgreSQL pgvector and BM25 indices; (5) A hands-free Whisper STT and macOS TTS audio loop; and (6) An automated assessment engine compiling performance metrics into downloadable clinical PDF reports.",
      pipelineSteps: [
        {
          step: "01",
          title: "Unity VR Scene & 16-Step Procedural Protocol",
          detail:
            "Spawns the learner inside an authentic hospital simulation room, enforcing sequential clinical milestones from patient identification to sharps disposal.",
        },
        {
          step: "02",
          title: "Tactile Tool Interaction & 15°–30° Angle Tracking",
          detail:
            "Handles physics-based manipulation of vacutainers, needles, and tubes via VR Interaction Framework, with real-time insertion angle validation.",
        },
        {
          step: "03",
          title: "Hands-Free Voice Query & Whisper STT Streaming",
          detail:
            "Captures microphone audio directly from the VR headset and streams buffers to FastAPI for real-time Whisper speech-to-text transcription.",
        },
        {
          step: "04",
          title: "Hybrid BM25 + pgvector Clinical RAG Retrieval",
          detail:
            "Queries clinical guidelines (CLSI GP41 & WHO) via dense semantic vectors and sparse lexical search in PostgreSQL, enforcing citation verification.",
        },
        {
          step: "05",
          title: "Grounded LLM Inference & Spoken Audio Feedback",
          detail:
            "Synthesizes clinically accurate guidance through the custom 110M model or foundation LLMs, converting text to audio via macOS speech engine.",
        },
        {
          step: "06",
          title: "Test Scenario Scoring & Automated PDF Report Generation",
          detail:
            "Tracks procedural execution, logs mistake telemetry, and automatically compiles comprehensive clinical PDF training summary reports.",
        },
      ],
      implementationHighlights: [
        "Unity VR Development: Implemented a structured 16-step procedural engine validating physical insertion angles, order of operations, and hygiene compliance.",
        "Custom MedicalTransformerLM: Trained an autoregressive ~110M PyTorch transformer model optimized for clinical phlebotomy and bedside assistance.",
        "Medical RAG Pipeline: Hybrid search combining PostgreSQL pgvector embeddings with BM25 lexical precision across CLSI GP41 and WHO phlebotomy guidelines.",
        "Voice-Based Medical Assistant: Hands-free Whisper ASR and macOS TTS audio guidance allowing sterile-field clinical consultations inside the headset.",
        "Assessment & PDF Reporting: Automated mistake detection flagging angle deviations, missed sanitization, or unreleased tourniquets with ReportLab PDF exports.",
        "Backend Integration: Asynchronous FastAPI ASGI web service coordinating telemetry, model routing, and session persistence.",
      ],
      technicalTradeoffs: [
        {
          decision: "Custom 110M MedicalTransformerLM + Foundation Router over single cloud LLM",
          rationale:
            "Local 110M model delivers sub-150ms inference latency critical for real-time VR guidance on consumer hardware, while router dispatches complex medical questions to OpenBioLLM-8B.",
          alternativeRejected: "Relying exclusively on high-latency cloud API calls for every VR hint.",
        },
        {
          decision: "Hybrid PostgreSQL pgvector + BM25 over dense-only vector search",
          rationale:
            "Medical equipment codes, tube cap colors (lavender EDTA vs gold SST), and phlebotomy abbreviations require exact keyword precision combined with semantic reasoning.",
          alternativeRejected: "Dense vector-only embeddings without keyword indexing.",
        },
        {
          decision: "Decoupled Training vs Test mode scene architecture",
          rationale:
            "Ensures the assessment mode cannot be compromised or influenced by training hints or step assists, guaranteeing objective evaluations.",
          alternativeRejected: "Single monolithic scene with conditional UI flags.",
        },
      ],
      testingAndEvaluation: {
        methodology:
          "Benchmarked across five dedicated demonstration recordings covering the medical AI assistant, full VR web walkthrough, test scenes with live developer console, and training scenes with local storage.",
        metrics: [
          "5 verified cloud-streamed recordings (~791 MB total) covering complete system operation",
          "Sub-150ms local MedicalTransformerLM inference latency on Apple Silicon MPS",
          "Sub-1.2s round-trip hands-free voice Q&A latency inside the VR headset",
          "100% adherence to CLSI GP41 (6th Ed) and WHO venipuncture standards",
        ],
      },
      securityReliability: [
        "Sterile Field Protocol Safety: Critical safety violations (omitted vein disinfection, improper insertion angle, or failed sharps disposal) immediately trigger error scoring in assessment mode.",
        "Fail-Closed Medical Grounding: Responses below similarity confidence threshold safely refuse speculative clinical advice to prevent medical hallucinations.",
        "Offline Resilient Telemetry: Unity client buffers session event logs locally if network connection to FastAPI is interrupted.",
      ],
      keyLearnings: [
        "Pairing spatial VR procedural muscle memory with hands-free voice-grounded medical RAG creates an unprecedentedly effective clinical learning environment.",
        "A multi-tier model router running a fast local 110M model alongside foundation LLMs delivers the optimal balance between VR real-time latency and clinical depth.",
      ],
      disclaimer:
        "Educational medical simulation and clinical training platform prototype. Designed for procedural skills training and clinical knowledge familiarization.",
    },
  },
  {
    id: "llmfirewall-core",
    slug: "llmfirewall-core",
    title: "LLMFirewall Core",
    fullName: "LLMFirewall Core — Defense-in-Depth Security Framework for AI & LLMs",
    tagline: "Sub-millisecond in-process firewall intercepting prompt injection, PII leaks, and rogue tool execution.",
    category: "AI Security",
    categories: ["Published Packages (PyPI)", "AI Security", "Reliability Engineering", "Developer Infrastructure"],
    featured: true,
    pypiOnly: true,
    technologies: [
      "Python",
      "FastAPI",
      "ASGI",
      "Security Engineering",
      "Policy-as-Code",
      "pytest",
      "Entropy Analyzers",
      "AST Analysis",
    ],
    keyAchievement: "608+ tests passed · Published on PyPI (llmfirewall-core) · ~0.02ms median latency",
    stats: [
      { label: "PyPI Release", value: "llmfirewall-core" },
      { label: "Automated Tests", value: "608 passed" },
      { label: "Median Overhead", value: "~0.02 ms" },
      { label: "Defense Layers", value: "6 in-depth" },
    ],
    summary:
      "An open-source, provider-agnostic security framework published on PyPI (llmfirewall-core). Operates purely in-process with zero hosted UI or cloud API dependencies, detecting adversarial injections, redacting PII, and sandboxing agent tool calls.",
    description:
      "LLMFirewall is an in-process application-layer defense system that sits between users, autonomous agents, retrieval systems, and models. Published on PyPI as llmfirewall-core, it enforces Policy-as-Code with sub-millisecond execution latency, intercepting direct and indirect prompt injection, masking sensitive credentials and PII, sandboxing tool execution, and maintaining cryptographic audit trails.",
    links: {
      githubUrl: "https://github.com/Livesh-L-28/LLMFirewall",
      pypiUrl: "https://pypi.org/project/llmfirewall-core/",
      publishedPackageName: "llmfirewall-core",
      installCommand: "pip install llmfirewall-core",
      documentationUrl: "https://github.com/Livesh-L-28/LLMFirewall#readme",
    },
    thumbnail: "/images/projects/llmfirewall.jpg",
    architectureDiagram: {
      nodes: [
        {
          id: "input",
          label: "Prompt / Tool Request",
          role: "Untrusted Input",
          tech: "User / Agent Invocation",
          description: "Incoming natural language prompt, document payload, or proposed agent tool call.",
        },
        {
          id: "injection",
          label: "Injection Detector",
          role: "Adversarial Filter",
          tech: "Heuristic & Semantic Patterns",
          description: "Scans for jailbreaks, prompt leaks, system prompt overrides, and base64 obfuscations.",
        },
        {
          id: "pii",
          label: "Secret & PII Redactor",
          role: "Data Privacy",
          tech: "High-Entropy & Regex Analyzers",
          description: "Identifies API keys, private tokens, passwords, SSNs, credit cards, and emails; applies irreversible masking.",
        },
        {
          id: "policy",
          label: "Policy-as-Code Engine",
          role: "Authorization",
          tech: "Deterministic Rule Evaluator",
          description: "Validates caller role, tenant quotas, tool action boundaries, and blast radius limits.",
        },
        {
          id: "sandbox",
          label: "Tool Call Sandbox",
          role: "Execution Guard",
          tech: "AST & Argument Sanitizer",
          description: "Prevents SSRF, SQL injection, and path traversal in AI agent function arguments.",
        },
        {
          id: "audit",
          label: "Cryptographic Audit Trail",
          role: "Observability",
          tech: "Immutable Event Logger",
          description: "Records SHA-256 event digests, violation codes, and policy decisions for compliance audits.",
        },
      ],
      connections: [
        { from: "input", to: "injection", label: "Raw Payload" },
        { from: "injection", to: "pii", label: "Clean of Jailbreak" },
        { from: "pii", to: "policy", label: "Redacted Payload" },
        { from: "policy", to: "sandbox", label: "Authorized Calls" },
        { from: "sandbox", to: "audit", label: "Execution Trace" },
      ],
    },
    caseStudy: {
      problemStatement:
        "Traditional Web Application Firewalls (WAFs) operate on HTTP payloads and know nothing about prompt semantics, indirect document poisoning, or autonomous agent tool execution parameters. Meanwhile, model-based guardrails add 500-1500ms latency and high token costs.",
      engineeringGoals: [
        "Provide in-process security with sub-millisecond overhead (<0.1ms).",
        "Zero external database or cloud API dependencies.",
        "Deterministic Policy-as-Code for enterprise compliance (OWASP Top 10 for LLMs, NIST AI RMF).",
        "Publish as a clean, pip-installable package on PyPI.",
      ],
      systemArchitecture:
        "LLMFirewall operates as an ASGI middleware or Python function decorator. Payloads pass through a multi-stage validation chain before dispatch to the downstream LLM or agent runtime. If an anomaly or unauthorized action is detected, it fails closed with structured error objects.",
      pipelineSteps: [
        {
          step: "01",
          title: "Token Pre-Processing & De-obfuscation",
          detail: "Decodes hidden Unicode homoglyphs, zero-width characters, and base64 payloads to defeat bypass attempts.",
        },
        {
          step: "02",
          title: "Adversarial Prompt Injection Detection",
          detail: "Matches against known injection vectors, roleplay jailbreaks, and system override constructs.",
        },
        {
          step: "03",
          title: "High-Entropy Secret Detection & PII Redaction",
          detail: "Calculates Shannon entropy to identify high-risk strings like AWS keys and tokens, replacing them with typed placeholders.",
        },
        {
          step: "04",
          title: "Agent Tool-Call Argument Sandboxing",
          detail: "Inspects proposed tool arguments to prevent SSRF against internal IP ranges and directory traversal.",
        },
        {
          step: "05",
          title: "Immutable Structured Audit Logging",
          detail: "Emits structured JSON audit records containing violation classifications and event fingerprints.",
        },
      ],
      implementationHighlights: [
        "Published llmfirewall-core to the official Python Package Index (PyPI).",
        "Engineered an ultra-fast compiled regex and entropy scanning engine measuring ~0.02ms median latency.",
        "Created an ASGI middleware drop-in for FastAPI that intercepts payloads at the network boundary.",
        "Implemented 608 automated tests with comprehensive attack payload suites.",
      ],
      technicalTradeoffs: [
        {
          decision: "In-process deterministic rules over secondary LLM judge",
          rationale: "Secondary LLM judges introduce 400-1000ms latency and their own susceptibility to adversarial persuasion. In-process deterministic checks execute in 0.02ms with zero token cost.",
          alternativeRejected: "Llama-Guard / OpenAI Moderation API roundtrips.",
        },
      ],
      testingAndEvaluation: {
        testCount: 608,
        methodology: "608 automated test cases covering adversarial prompt injection datasets, credential leakage patterns, tool argument tampering, and concurrency stress tests.",
        metrics: [
          "608 passing unit and integration tests",
          "Sub-millisecond overhead: ~0.02 ms median execution latency",
          "Zero false positives across standard benign prompt baseline corpus",
        ],
      },
      securityReliability: [
        "Fail-closed architecture: Any unhandled exception during security evaluation causes the request to be rejected safely.",
        "No network egress required, preventing side-channel data exfiltration.",
      ],
      keyLearnings: [
        "Adversaries frequently use zero-width Unicode characters to evade naive string matching; canonicalization must precede all heuristic scans.",
      ],
      localDeploymentInstructions: [
        "pip install llmfirewall-core",
        "from llmfirewall import Firewall",
        "fw = Firewall(policy='strict')",
        "result = fw.inspect('User prompt here')",
      ],
    },
  },
  {
    id: "aireliability",
    slug: "aireliability",
    title: "AI Reliability Engine",
    fullName: "AI Reliability Engine (aireliability) — Deterministic Testing & Regression",
    tagline: "Deterministic assertion framework, tool-call validation, and regression testing for LLM workflows and autonomous agents.",
    category: "Reliability Engineering",
    categories: ["Published Packages (PyPI)", "Reliability Engineering", "AI Security", "Developer Infrastructure"],
    featured: true,
    pypiOnly: true,
    technologies: [
      "Python",
      "Pydantic",
      "pytest",
      "Ruff",
      "GitHub Actions",
      "PyPI",
      "CLI (airel)",
      "Execution Tracing",
    ],
    keyAchievement: "362 passing tests · Published on PyPI (aireliability) · Developer CLI (airel)",
    stats: [
      { label: "PyPI Package", value: "aireliability" },
      { label: "Passing Tests", value: "362 passed" },
      { label: "Developer CLI", value: "airel" },
      { label: "Assertion Engine", value: "Deterministic" },
    ],
    summary:
      "A published open-source testing framework on PyPI that introduces deterministic unit and regression testing to non-deterministic AI agents and multi-step LLM workflows.",
    description:
      "Evaluating AI agents with vague vibe-checks fails in production. aireliability provides programmatic assertions over tool invocation sequences, argument schemas, execution budgets, cost ceilings, and latency thresholds. With 362 passing tests and the dedicated `airel` CLI, it integrates directly into GitHub Actions CI/CD pipelines to catch model regressions before code ships.",
    links: {
      githubUrl: "https://github.com/Livesh-L-28/aireliability",
      pypiUrl: "https://pypi.org/project/aireliability/",
      publishedPackageName: "aireliability",
      installCommand: "pip install aireliability",
      documentationUrl: "https://github.com/Livesh-L-28/aireliability#readme",
    },
    thumbnail: "/images/projects/aireliability.jpg",
    architectureDiagram: {
      nodes: [
        {
          id: "spec",
          label: "Test Specification",
          role: "Test Definition",
          tech: "Pydantic Schemas / YAML",
          description: "Declares expected tool sequence, argument constraints, latency budgets, and cost thresholds.",
        },
        {
          id: "tracer",
          label: "Execution Tracer",
          role: "Telemetry Capture",
          tech: "Runtime Interceptor",
          description: "Records full call graph, function arguments, returns, token consumption, and timestamps.",
        },
        {
          id: "assertions",
          label: "Deterministic Assertions",
          role: "Validation Engine",
          tech: "Order & Schema Matcher",
          description: "Enforces tool order invariants, argument type safety, and output contracts.",
        },
        {
          id: "taxonomy",
          label: "Failure Taxonomy",
          role: "Classification",
          tech: "Structured Error Engine",
          description: "Categorizes failures into tool misfire, argument hallucination, timeout, or budget breach.",
        },
        {
          id: "cli",
          label: "airel CLI & CI/CD",
          role: "Developer Workflow",
          tech: "GitHub Actions + CLI",
          description: "Emits junit/json reports and blocks pull requests that trigger agent behavioral regressions.",
        },
      ],
      connections: [
        { from: "spec", to: "tracer", label: "Test Harness" },
        { from: "tracer", to: "assertions", label: "Trace Log" },
        { from: "assertions", to: "taxonomy", label: "Evaluation" },
        { from: "taxonomy", to: "cli", label: "Regression Report" },
      ],
    },
    caseStudy: {
      problemStatement:
        "AI agents are inherently stochastic. When an agent fails, developers struggle to distinguish between normal output variance, tool hallucination, argument corruption, or breaking model updates.",
      engineeringGoals: [
        "Create deterministic assertions over agent execution properties that must never be stochastic (e.g. tool sequence, schema validity, cost budget).",
        "Build a developer-friendly CLI (`airel`) that runs in CI/CD alongside pytest.",
        "Classify agent failures into a standardized failure taxonomy.",
        "Publish as a clean, dependency-minimal Python package on PyPI.",
      ],
      systemArchitecture:
        "The framework wraps agent runtimes with an execution tracer that records every tool call and model transition. Test suites define declarative assertions using Pydantic models. Traces are validated deterministically, producing rich terminal diffs and CI exit codes.",
      pipelineSteps: [
        {
          step: "01",
          title: "Deterministic Test Definition",
          detail: "Engineers declare required invariants: e.g. tool 'search_database' must execute before 'send_notification'.",
        },
        {
          step: "02",
          title: "Non-Intrusive Trace Capture",
          detail: "Intercepts runtime execution to capture exact payload arguments, response structures, latency, and tokens.",
        },
        {
          step: "03",
          title: "Contract & Invariant Evaluation",
          detail: "Validates inputs against Pydantic schemas and ensures tool call ordering matches the directed acyclic graph.",
        },
        {
          step: "04",
          title: "Failure Taxonomy & Regression Reporting",
          detail: "Generates clear diffs indicating whether the failure was an argument schema mismatch, sequence violation, or cost overrun.",
        },
      ],
      implementationHighlights: [
        "Published aireliability on PyPI, currently downloaded and tested across multiple Python versions.",
        "Built developer CLI `airel` supporting commands like `airel run` and `airel diff`.",
        "362 automated tests in the project repository verifying assertion semantics across diverse agent runtimes.",
      ],
      technicalTradeoffs: [
        {
          decision: "Deterministic trace assertion over LLM-as-a-judge",
          rationale: "LLM-as-a-judge tests are noisy, expensive, and fail to catch subtle schema violations. Deterministic code assertions provide 100% reproducible test outcomes in CI.",
          alternativeRejected: "Prompt-based LLM evaluation frameworks.",
        },
      ],
      testingAndEvaluation: {
        testCount: 362,
        methodology: "362 automated pytest tests validating trace recorders, argument validator schemas, assertion matchers, and CLI entry points.",
        metrics: [
          "362 passing tests",
          "Reproducible CLI test suite across clean virtual environments",
          "Zero flaky tests in GitHub Actions CI runs",
        ],
      },
      securityReliability: [
        "Catches unauthorized tool invocation attempts before production release.",
        "Enforces hard timeouts and dollar-denominated cost ceilings on agent execution.",
      ],
      keyLearnings: [
        "Separating execution tracing from assertion evaluation allowed testing mock and live agent runs with identical test suites.",
      ],
      localDeploymentInstructions: [
        "pip install aireliability",
        "airel --help",
        "airel test ./tests/agent_suite.py",
      ],
    },
  },
  {
    id: "aegis-framework",
    slug: "aegis-framework",
    title: "AEGIS Framework",
    fullName: "AEGIS Framework — AI Reliability & Controlled Autonomous Remediation",
    tagline: "Autonomous incident investigation, evidence correlation, and approval-gated infrastructure remediation.",
    category: "Reliability Engineering",
    categories: ["Published Packages (PyPI)", "Reliability Engineering", "Developer Infrastructure", "AI Security"],
    featured: true,
    pypiOnly: true,
    technologies: [
      "Python",
      "FastAPI",
      "Pydantic",
      "Prometheus",
      "OpenTelemetry",
      "Loki",
      "Kubernetes",
      "Docker",
      "GitHub Actions",
    ],
    keyAchievement: "Published on PyPI (aegis-resilience) · Multimodal telemetry correlation · Fail-closed gates",
    stats: [
      { label: "PyPI Package", value: "aegis-resilience" },
      { label: "Safety Controls", value: "Fail-Closed" },
      { label: "Telemetry", value: "O-Tel + Loki + Prom" },
      { label: "Remediation", value: "Approval-Gated" },
    ],
    summary:
      "An open-source reliability engineering framework published on PyPI as aegis-resilience. It correlates metrics, logs, and traces to diagnose production incidents, reason over root causes, and execute controlled, policy-gated infrastructure remediation.",
    description:
      "When production incidents hit at 3 AM, manual triage is slow and error-prone. AEGIS correlates multimodal observability signals from Prometheus, Grafana Loki, and OpenTelemetry. An AI reasoning engine formulates failure hypotheses, while a strict fail-closed safety governor ensures destructive actions can never execute without cryptographic approval and dry-run validation.",
    links: {
      githubUrl: "https://github.com/Livesh-L-28/AEGIS-Framework",
      pypiUrl: "https://pypi.org/project/aegis-resilience/",
      publishedPackageName: "aegis-resilience",
      installCommand: "pip install aegis-resilience",
      documentationUrl: "https://github.com/Livesh-L-28/AEGIS-Framework#readme",
    },
    thumbnail: "/images/projects/aegis.jpg",
    architectureDiagram: {
      nodes: [
        {
          id: "obs",
          label: "Observability Ingestion",
          role: "Telemetry Ingestion",
          tech: "Prometheus + Loki + O-Tel",
          description: "Continuous ingestion of error spikes, anomalous log entries, and distributed trace spans.",
        },
        {
          id: "correlate",
          label: "Incident Correlator",
          role: "Evidence Synthesis",
          tech: "Graph Correlation Engine",
          description: "Connects latency degradation in frontend services to specific database lock contention.",
        },
        {
          id: "reason",
          label: "Root-Cause Reasoner",
          role: "AI Hypothesis Engine",
          tech: "Constrained LLM Reasoning",
          description: "Formulates root cause hypotheses backed by citations to ingested log snippets and metrics.",
        },
        {
          id: "governor",
          label: "Safety Governor",
          role: "Policy Enforcement",
          tech: "Fail-Closed Gatekeeper",
          description: "Enforces autonomy tiers (Level 0–3), blast radius limits, and mandatory human approval gates.",
        },
        {
          id: "remediate",
          label: "Controlled Remediation",
          role: "Execution",
          tech: "Kubernetes & Cloud Actions",
          description: "Executes dry-run preview, scaling operations, or container restarts with rollback safeties.",
        },
        {
          id: "verify",
          label: "Recovery Verification",
          role: "Health Check",
          tech: "Cryptographic Audit Trail",
          description: "Monitors post-action health metrics to confirm stabilization before closing incident.",
        },
      ],
      connections: [
        { from: "obs", to: "correlate", label: "Multimodal Signals" },
        { from: "correlate", to: "reason", label: "Evidence Bundle" },
        { from: "reason", to: "governor", label: "Proposed Action" },
        { from: "governor", to: "remediate", label: "Authorized Execution" },
        { from: "remediate", to: "verify", label: "Post-Remediation Health" },
      ],
    },
    caseStudy: {
      problemStatement:
        "Autonomous remediation bots frequently cause cascading outages because they act on hallucinations or lack safety controls to contain blast radiuses when diagnosing distributed systems failures.",
      engineeringGoals: [
        "Correlate telemetry across Prometheus (metrics), Loki (logs), and OpenTelemetry (distributed traces).",
        "Enforce fail-closed bounded autonomy: AI can recommend, but cannot execute high-risk actions without explicit authorization.",
        "Implement dry-run remediation modes and automatic rollback if recovery metrics fail.",
        "Maintain cryptographic SHA-256 audit trails of all incident events.",
      ],
      systemArchitecture:
        "AEGIS separates the read-only observability and diagnosis layer from the action authorization engine. All remediation actions are typed Pydantic models with schema-validated parameters. A human approval gate or strict policy filter must sign every remediation plan.",
      pipelineSteps: [
        {
          step: "01",
          title: "Multimodal Incident Ingestion",
          detail: "Monitors Prometheus alerts and pulls correlated Loki log bursts and OpenTelemetry trace traces.",
        },
        {
          step: "02",
          title: "Evidence Correlation & Hypothesis Building",
          detail: "Synthesizes clues into an incident evidence bundle, filtering out unrelated background noise.",
        },
        {
          step: "03",
          title: "Policy-Based Action Authorization",
          detail: "Evaluates action against autonomy budget: Level 0 (observe), Level 1 (read-only diagnostics), Level 2 (low-risk restart), Level 3 (high-risk scaling/rollback requiring human signoff).",
        },
        {
          step: "04",
          title: "Dry-Run & Controlled Execution",
          detail: "Applies planned change against Kubernetes or Docker APIs in dry-run mode first, then commits.",
        },
        {
          step: "05",
          title: "Post-Action Recovery Verification",
          detail: "Monitors SLOs for 5 minutes post-action; initiates automated rollback if error rates do not subside.",
        },
      ],
      implementationHighlights: [
        "Published aegis-resilience on PyPI.",
        "Integrated fail-closed security controls using llmfirewall-core for prompt-injection defense on incident summaries.",
        "Validated end-to-end incident lifecycles including controlled Kubernetes pod restarts and horizontal pod autoscaler adjustments.",
      ],
      technicalTradeoffs: [
        {
          decision: "Mandatory human-in-the-loop for destructive actions",
          rationale: "Unsupervised AI remediation carries catastrophic risks of cascading deletion in production clusters. Approval gates provide complete safety while cutting triage time by 80%.",
          alternativeRejected: "Fully autonomous unchecked execution loops.",
        },
      ],
      testingAndEvaluation: {
        methodology: "Simulated multi-service chaos tests inducing memory leaks, thread pool exhaustion, and upstream network partitions.",
        metrics: [
          "Zero unauthorized action executions across all test scenarios",
          "Incident correlation time under 8 seconds from alert trigger",
          "100% cryptographic audit trail fidelity verified",
        ],
      },
      securityReliability: [
        "Cryptographic audit trails record actor signatures, timestamps, and state before/after every remediation.",
        "Built-in kill switch disables all autonomous actions across the fleet instantly.",
      ],
      keyLearnings: [
        "Clear differentiation between AI recommendations and framework authorization is critical for operator trust in mission-critical SRE tooling.",
      ],
      localDeploymentInstructions: [
        "pip install aegis-resilience",
        "aegis --version",
        "aegis diagnose --prometheus http://localhost:9090",
      ],
    },
  },
  {
    id: "logicfalcon",
    slug: "logicfalcon",
    title: "LogicFalcon",
    fullName: "LogicFalcon — AI-Powered Code Review & Developer Intelligence Package",
    tagline: "Modular Python code review engine with CLI, SDK, and Model Context Protocol (MCP) interfaces, AST analysis, and safe remediation.",
    category: "Developer Infrastructure",
    categories: ["Published Packages (PyPI)", "Developer Infrastructure", "AI Security", "Reliability Engineering"],
    featured: false,
    pypiOnly: true,
    technologies: [
      "Python",
      "AST Analysis",
      "CLI",
      "SDK",
      "MCP",
      "Ruff",
      "SARIF",
      "GitHub Actions",
      "pytest",
      "Pydantic",
    ],
    keyAchievement: "101/101 tests passed · 3 interfaces (CLI, SDK, MCP) · 10 safe remediation acceptance checks",
    stats: [
      { label: "PyPI Package", value: "logicfalcon" },
      { label: "Automated Tests", value: "101 passed" },
      { label: "Interfaces", value: "CLI + SDK + MCP" },
      { label: "Safety Controls", value: "10 Acceptance Checks" },
    ],
    summary:
      "A modular Python code review package offering CLI, SDK, and Model Context Protocol (MCP) interfaces for programmatic code analysis, structured diagnostic reporting, proposed code fixes, and safe approval-controlled remediation.",
    description:
      "LogicFalcon is a high-precision code review and developer intelligence package engineered for modern software pipelines and AI developer workflows. It exposes 3 distinct interfaces: a CLI for developer workstations, an importable SDK for backend integrations, and an MCP server enabling autonomous coding agents to inspect and remediate workspaces safely. It features file and workspace scanning, structured findings, severity classification, SARIF reporting, and 10 acceptance-checked safety mechanisms including path containment, symlink protection, dry-run diffs, and automatic backup rollback.",
    links: {
      githubUrl: "https://github.com/Livesh-L-28/logicfalcon",
      pypiUrl: "https://pypi.org/project/logicfalcon/",
      publishedPackageName: "logicfalcon",
      installCommand: "pip install logicfalcon",
      documentationUrl: "https://github.com/Livesh-L-28/logicfalcon#readme",
    },
    thumbnail: "/images/projects/logicfalcon.jpg",
    architectureDiagram: {
      nodes: [
        {
          id: "interfaces",
          label: "Developer Interfaces",
          role: "Access Layer",
          tech: "CLI / SDK / Model Context Protocol (MCP)",
          description: "Provides terminal commands, importable Python classes, and MCP tools for AI coding assistants.",
        },
        {
          id: "ast_parser",
          label: "AST & Syntax Parser",
          role: "Code Analysis",
          tech: "Python ast & Tree Traversal",
          description: "Parses source code into abstract syntax trees for deep semantic pattern recognition without executing untrusted code.",
        },
        {
          id: "rule_engine",
          label: "Rule Engine & Ruff Bridge",
          role: "Linting & Heuristics",
          tech: "Ruff + Custom AST Rules",
          description: "Evaluates security risks, code smells, type violations, and generates structured findings with severity classifications.",
        },
        {
          id: "safety_governor",
          label: "Remediation Governor",
          role: "Safety Layer",
          tech: "10 Acceptance Checks",
          description: "Enforces dry-run diffs, approval controls, path containment, symlink protection, atomic backups, and rollback.",
        },
        {
          id: "exporter",
          label: "Diagnostics & SARIF Exporter",
          role: "Reporting",
          tech: "SARIF 2.1.0 + Machine JSON",
          description: "Outputs structured findings for GitHub Code Scanning, CI/CD gates, and interactive terminal diffs.",
        },
      ],
      connections: [
        { from: "interfaces", to: "ast_parser", label: "File/Workspace Query" },
        { from: "ast_parser", to: "rule_engine", label: "AST Nodes" },
        { from: "rule_engine", to: "safety_governor", label: "Proposed Fixes" },
        { from: "safety_governor", to: "exporter", label: "Approved Diffs & Findings" },
        { from: "exporter", to: "interfaces", label: "SARIF / JSON / Terminal" },
      ],
    },
    caseStudy: {
      problemStatement:
        "Developer tools and AI coding assistants frequently propose automated code changes without verification, risking destructive overwrites, directory traversal, broken syntax, or unvetted logic errors in production codebases.",
      engineeringGoals: [
        "Provide 3 seamless interfaces: CLI, SDK, and Model Context Protocol (MCP) for modern AI-assisted engineering.",
        "Implement automated file and workspace analysis with structured findings and severity ratings.",
        "Guarantee safe remediation with 10 strict acceptance checks including path containment and rollback.",
        "Achieve 100% test pass rate across core review, security, and CLI modules.",
      ],
      systemArchitecture:
        "LogicFalcon uses a modular architecture where the Analysis Core parses Python AST and coordinates with Ruff rule-checking. Proposed fixes pass through a fail-closed Remediation Governor that creates atomic file backups and enforces path boundaries before any write occurs. Results are surfaced via CLI, Python SDK, or MCP server with SARIF and JSON export options.",
      pipelineSteps: [
        {
          step: "01",
          title: "Multi-Interface Ingestion",
          detail: "Accepts review requests via CLI flags, Python method calls, or Model Context Protocol tool invocations.",
        },
        {
          step: "02",
          title: "AST & Heuristic Analysis",
          detail: "Constructs syntax trees to detect dead code, insecure patterns, and type inconsistencies without runtime risk.",
        },
        {
          step: "03",
          title: "Safety-Gated Remediation",
          detail: "Executes 10 acceptance checks: path containment, symlink traversal prevention, dry-run diff generation, approval confirmation, and automated backup.",
        },
        {
          step: "04",
          title: "SARIF & Diagnostic Export",
          detail: "Generates machine-readable SARIF 2.1.0 outputs compatible with GitHub Security tabs and CI/CD quality gates.",
        },
      ],
      implementationHighlights: [
        "3 unified interfaces: CLI, SDK, and Model Context Protocol (MCP).",
        "10 verified safety acceptance checks for approval-controlled code remediation.",
        "101/101 automated Python tests passing with zero failures.",
        "SARIF 2.1.0 and machine-readable JSON output for CI/CD automation.",
        "Prepared version 0.1.2 release artifacts (wheel and source distribution) with clean virtual-environment verification.",
      ],
      technicalTradeoffs: [
        {
          decision: "In-process AST and Ruff analysis instead of running dynamic code execution.",
          rationale: "Dynamic execution introduces severe security and sandbox vulnerability risks on untrusted repositories.",
          alternativeRejected: "Running untrusted code in an unisolated runtime.",
        },
        {
          decision: "Strict fail-closed approval requirement for all automated file edits.",
          rationale: "Prevents accidental mass-modification or developer data loss when running automated review scripts.",
          alternativeRejected: "Silent in-place file mutation.",
        },
      ],
      testingAndEvaluation: {
        metrics: [
          "101 / 101 tests passed (100% test pass rate)",
          "10 safe remediation acceptance checks verified",
          "Zero path traversal vulnerabilities (symlink protection enabled)",
        ],
        methodology:
          "Comprehensive pytest suite verifying AST visitor correctness, CLI flag parsing, MCP server protocol adherence, and edge-case error recovery.",
        testCount: 101,
      },
      securityReliability: [
        "Path containment checks prevent edits outside targeted workspace directories.",
        "Symlink traversal protection blocks malicious link-following attacks.",
        "Atomic backup creation prior to any file mutation with automatic rollback on failure.",
        "Post-fix re-analysis verifies that proposed fixes do not introduce new syntax errors.",
      ],
      keyLearnings: [
        "Providing an MCP interface allows AI coding assistants like Claude or Cursor to leverage deterministic linting tools as first-class tools.",
      ],
      localDeploymentInstructions: [
        "pip install logicfalcon",
        "logicfalcon review ./src",
        "from logicfalcon import ReviewEngine",
        "engine = ReviewEngine()",
        "report = engine.review_workspace('./src')",
      ],
    },
  },
  {
    id: "robust-adapt",
    slug: "robust-adapt",
    title: "ROBUST-ADAPT",
    fullName: "ROBUST-ADAPT — Robust & Adaptive Streaming Machine Learning Library",
    tagline: "CPU-first streaming ML library uniting concept drift detection, noise-robust losses, 8-bit LowMemoryAdamW, and 100:1 minority intelligence.",
    category: "Machine Learning",
    categories: ["Published Packages (PyPI)", "Machine Learning", "Reliability Engineering"],
    featured: true,
    pypiOnly: true,
    technologies: [
      "Python 3.10+",
      "NumPy",
      "PyTorch",
      "scikit-learn",
      "SafeTensors",
      "HMAC-SHA256",
      "8-bit Block Quantization",
      "ADWIN Drift Detection",
      "pytest",
    ],
    keyAchievement: "343/343 tests passed · PyPI v1.0.0 · 73.44% optimizer RAM reduction (2.125 B/param) · 0.0 false resets under noise bursts",
    stats: [
      { label: "PyPI Package", value: "robust-adapt" },
      { label: "Automated Tests", value: "343 passed" },
      { label: "Optimizer RAM", value: "2.125 B/param (-73.4%)" },
      { label: "Security", value: "SafeTensors + HMAC" },
    ],
    summary:
      "An open-source, 100% offline Python machine learning package engineered for streaming, non-stationary, noisy, and resource-constrained environments across NumPy, scikit-learn, and PyTorch.",
    description:
      "Real-world streaming deployments simultaneously break i.i.d. assumptions, clean labels, abundant GPU memory, and balanced classes. ROBUST-ADAPT delivers five modular engineering pillars operating local-first and CPU-first: Adaptive Learning Architecture (ReliabilityWeightedADWIN), Robust Learning Algorithms (Symmetric Cross-Entropy & Generalized Cross-Entropy), Resource-Aware Optimization (8-bit block-quantized LowMemoryAdamW reducing optimizer RAM from 8.0 to 2.125 bytes/parameter), a 5-state Unified Learning Controller (ULC) separating true concept drift from transient noise bursts, and Adaptive Minority Intelligence preserving 60.0% recall under 100:1 imbalance with 10% label noise.",
    links: {
      githubUrl: "https://github.com/Livesh-L-28/robust-adapt",
      pypiUrl: "https://pypi.org/project/robust-adapt/",
      publishedPackageName: "robust-adapt",
      installCommand: "pip install robust-adapt",
      documentationUrl: "https://github.com/Livesh-L-28/robust-adapt#readme",
    },
    thumbnail: "/images/projects/robustadapt.jpg",
    architectureDiagram: {
      nodes: [
        {
          id: "ala",
          label: "ALA Drift Detector",
          role: "Adaptive Learning",
          tech: "ReliabilityWeightedADWIN",
          description: "Detects streaming concept drift weighted by per-sample reliability scores.",
        },
        {
          id: "rla",
          label: "RLA Noise Defense",
          role: "Robust Losses",
          tech: "Symmetric / GCE Loss",
          description: "Prevents gradient explosion under up to 40% symmetric label noise.",
        },
        {
          id: "ulc",
          label: "ULC-v4.1 / v5 Arbitrator",
          role: "Control Automaton",
          tech: "5-State Dual-Evidence",
          description: "Arbitrates STATIONARY, WARNING, ADAPTING, NOISE_BURST, and RECOVERY with 0.0 false resets.",
        },
        {
          id: "rao",
          label: "RAO 8-Bit Optimizer",
          role: "Resource Efficiency",
          tech: "LowMemoryAdamW (Block-64)",
          description: "Quantizes first and second moments to 8-bit blocks (2.125 bytes/param, 73.44% RAM savings).",
        },
        {
          id: "minority",
          label: "Minority Intelligence",
          role: "Imbalance Handler",
          tech: "Dirichlet Prior + FP Budget",
          description: "Maintains dynamic class priors and thresholds under 100:1 class imbalance.",
        },
        {
          id: "checkpoint",
          label: "Zero-Pickle Security",
          role: "Tamper-Proof Storage",
          tech: "SafeTensors + HMAC-SHA256",
          description: "Atomic checkpoint commits with cryptographic integrity verification and 5 GB DoS cap.",
        },
      ],
      connections: [
        { from: "ala", to: "ulc", label: "Drift Signal" },
        { from: "rla", to: "ulc", label: "Noise Evidence" },
        { from: "ulc", to: "rao", label: "Step Directive" },
        { from: "minority", to: "rla", label: "Cost-Sensitive Weights" },
        { from: "rao", to: "checkpoint", label: "Authenticated State" },
      ],
    },
    caseStudy: {
      problemStatement:
        "Conventional machine learning pipelines assume stationary distributions, clean labels, abundant GPU VRAM, and balanced classes. Real-world streaming systems break all four simultaneously, causing catastrophic false drift resets during noise bursts, minority class collapse, and memory exhaustion.",
      engineeringGoals: [
        "Unite concept drift detection, noise-robust losses, quantized optimization, and class-imbalance handling into a cohesive CPU-first library.",
        "Eliminate catastrophic false drift wipes during transient label noise bursts via dual-evidence arbitration.",
        "Cut FP32 AdamW optimizer-state memory by >73% without degrading streaming convergence.",
        "Eliminate pickle deserialization risks using SafeTensors + HMAC-SHA256 authenticated checkpoints with zero network telemetry.",
      ],
      systemArchitecture:
        "Modular five-pillar architecture (ALA, RLA, RAO, ULC, Minority Intelligence) backed by NumPy, optional PyTorch and scikit-learn integration adapters (`SklearnAdaptiveClassifier`, `create_torch_low_memory_adamw`), and a zero-pickle SafeTensors + HMAC-SHA256 persistence layer.",
      pipelineSteps: [
        { step: "01", title: "Streaming Ingestion & Prior Tracking", detail: "OnlineClassPriorTracker updates Dirichlet-multinomial class priors as samples arrive sequentially." },
        { step: "02", title: "Dual-Evidence Drift vs. Noise Arbitration", detail: "ULC automaton combines statistical drift signals with gradient/noise similarity to classify STATIONARY, ADAPTING, or NOISE_BURST." },
        { step: "03", title: "Noise-Robust Gradient Updates", detail: "Bounded Symmetric Cross-Entropy rejects 83.2% of corrupted batch samples while preserving clean gradient signal." },
        { step: "04", title: "8-Bit Block-Quantized Optimization", detail: "LowMemoryAdamW stores moments in 64-element 8-bit blocks (2.125 bytes/param) under dynamic RSS memory budgeting." },
        { step: "05", title: "Tamper-Resistant Checkpointing", detail: "Commits model state atomically via SafeTensors (.tmp -> Path.replace) signed with HMAC-SHA256." },
      ],
      implementationHighlights: [
        "343/343 automated tests passing across all five pillars, framework integrations, and multi-seed validation ([42, 101, 2024, 7, 99]).",
        "Exact 73.4375% optimizer-state RAM reduction (2.125 bytes/param vs. 8.0 bytes/param for FP32 AdamW).",
        "Zero false drift resets under noise bursts (0.0 vs. 10.0 for uncoordinated baselines) and 60.0% minority recall on 100:1 imbalanced noisy streams.",
        "Drop-in `sklearn.pipeline.Pipeline` compatibility and PyTorch optimizer/loss hooks.",
        "100% offline execution with zero socket, urllib, requests, or telemetry imports.",
      ],
      technicalTradeoffs: [
        {
          decision: "64-element 8-bit block quantization for optimizer moments over standard FP32 AdamW states",
          rationale: "Reduces optimizer RAM from 8.0 bytes/param to 2.125 bytes/param (73.4375% savings) on CPU-first deployments while preserving numerical stability.",
          alternativeRejected: "Unquantized FP32 moment buffers or GPU-only bitsandbytes kernels.",
        },
        {
          decision: "SafeTensors + HMAC-SHA256 checkpointing over Python pickle / torch.save",
          rationale: "Eliminates arbitrary code execution vulnerabilities from untrusted pickles and rejects single-byte tampering with resource DoS size caps (5 GB file / 64 MB metadata).",
          alternativeRejected: "Standard pickle serialization.",
        },
      ],
      testingAndEvaluation: {
        methodology: "343-test pytest validation suite across all 5 pillars, 7 interactive demo scripts (`demo_project/run_all_demos.py`), and 5-seed reproducibility benchmarks.",
        testCount: 343,
        metrics: [
          "343 / 343 tests passed (100% pass rate)",
          "73.4375% reduction in optimizer-state memory (2.125 vs. 8.0 bytes/param)",
          "0.0 false resets during noise bursts; 60.0% minority recall under 100:1 imbalance + 10% label noise",
        ],
      },
      securityReliability: [
        "Zero-pickle SafeTensors storage preventing deserialization RCE.",
        "HMAC-SHA256 cryptographic signature check rejecting single-byte tampering.",
        "Atomic .tmp -> Path.replace commits and 5 GB / 64 MB DoS resource caps.",
        "Zero network calls or phone-home telemetry; safe for air-gapped networks.",
      ],
      keyLearnings: [
        "Separating concept drift from transient label noise requires dual-evidence arbitration rather than scalar error thresholding alone.",
        "CPU-first quantized optimizers make adaptive online learning viable on edge devices without GPU overhead.",
      ],
      localDeploymentInstructions: [
        "pip install robust-adapt",
        "pip install \"robust-adapt[all]\"  # PyTorch, scikit-learn & SafeTensors",
        "git clone https://github.com/Livesh-L-28/robust-adapt.git",
        "cd robust-adapt && python demo_project/run_all_demos.py",
      ],
    },
  },
  {
    id: "fastapi-cicd-lab",
    slug: "fastapi-cicd-lab",
    title: "FastAPI CI/CD Lab",
    fullName: "FastAPI CI/CD Lab — Containerized API & Deployment Pipeline",
    tagline: "Reproducible FastAPI backend, multi-stage Docker builds, PostgreSQL integration, and hardened GitHub Actions.",
    category: "Developer Infrastructure",
    categories: ["Developer Infrastructure", "Full Stack"],
    featured: false,
    technologies: [
      "FastAPI",
      "Python",
      "Docker",
      "GitHub Actions",
      "Ruff",
      "pytest",
      "PostgreSQL",
      "AWS",
    ],
    keyAchievement: "Multi-stage Docker builds · Automated linting & pytest suite · GHCR container packaging",
    stats: [
      { label: "CI Pipeline", value: "GitHub Actions" },
      { label: "Linter / Formatter", value: "Ruff" },
      { label: "Database", value: "PostgreSQL" },
      { label: "Packaging", value: "Multi-stage Docker" },
    ],
    summary:
      "A production-style FastAPI backend and automated CI/CD lab featuring Ruff linting, pytest integration suites, multi-stage Docker builds, and container networking.",
    description:
      "A developer lab focused on bulletproof backend deployment workflows. Features automated linting with Ruff, comprehensive pytest test suites, multi-stage Docker container builds optimizing image size, container networking debugging, and automated CI workflows.",
    links: {
      githubUrl: "https://github.com/Livesh-L-28/fastapi-cicd-lab",
    },
    thumbnail: "/images/projects/fastapicicd.jpg",
    caseStudy: {
      problemStatement:
        "Backend microservices frequently break during deployment due to mismatched Python environments, slow un-cached Docker builds, and unverified database migrations in CI.",
      engineeringGoals: [
        "Achieve sub-90-second CI run times using Ruff and cached Docker layers.",
        "Ensure parity between local development and cloud container execution.",
        "Validate PostgreSQL database connectivity and migrations inside ephemeral CI runners.",
      ],
      systemArchitecture:
        "The repository uses GitHub Actions to orchestrate linting, unit tests, Docker builds, and container verification. A multi-stage Dockerfile produces slim production images by separating build dependencies from the final runtime image.",
      pipelineSteps: [
        { step: "01", title: "Lint & Format Check", detail: "Ruff validates code style and checks for common Python antipatterns in <1s." },
        { step: "02", title: "Automated Testing", detail: "pytest executes API endpoint tests with an ephemeral PostgreSQL service container." },
        { step: "03", title: "Multi-Stage Docker Build", detail: "Constructs a minimal production image, minimizing attack surface and image size." },
        { step: "04", title: "Container Health Verification", detail: "Spins up the built container to verify `/health` endpoint response before publishing." },
      ],
      implementationHighlights: [
        "Configured hardened GitHub Actions workflows with branch protection requirements.",
        "Optimized Docker layer caching to reduce repeated CI build times by over 60%.",
        "Configured PostgreSQL integration tests with clean teardown hooks.",
      ],
      technicalTradeoffs: [
        {
          decision: "Ruff over Flake8 + Black + isort",
          rationale: "Ruff is 10-100x faster than traditional Python linters, drastically accelerating CI feedback loops.",
          alternativeRejected: "Flake8 + Black combination.",
        },
      ],
      testingAndEvaluation: {
        methodology: "Full test matrix running across Python 3.11 and 3.12 with mock external services.",
        metrics: ["100% CI pass rate", "Docker image reduced by 65% via multi-stage build"],
      },
      securityReliability: [
        "Containers run as non-root users inside Docker containers.",
        "Secret scanning integrated into CI pipeline.",
      ],
      keyLearnings: [
        "Designing test suites around ephemeral PostgreSQL containers catches real-world SQL constraint errors that sqlite in-memory mocks hide.",
      ],
      localDeploymentInstructions: [
        "git clone https://github.com/Livesh-L-28/fastapi-cicd-lab.git",
        "cd fastapi-cicd-lab",
        "docker build -t fastapi-lab .",
        "docker run -p 8000:8000 fastapi-lab",
      ],
    },
  },
  {
    id: "stock-price-prediction",
    slug: "stock-price-prediction",
    title: "Stock Price Prediction",
    fullName: "Stock Price Prediction — Stacked LSTM Time-Series Forecasting",
    tagline: "Time-series forecasting using historical stock market data and two-layer stacked LSTM networks.",
    category: "Machine Learning",
    categories: ["Machine Learning"],
    featured: false,
    technologies: [
      "Python",
      "TensorFlow/Keras",
      "scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Flask",
    ],
    keyAchievement: "Under 4% MAPE across top 100 blue chips · RMSE/MAE ratio 1.25 · Live on Render",
    stats: [
      { label: "Reported MAPE", value: "< 4%" },
      { label: "RMSE / MAE Ratio", value: "1.25" },
      { label: "Architecture", value: "Stacked 2-Layer LSTM" },
      { label: "Live Deployment", value: "Hosted on Render" },
    ],
    summary:
      "A deep learning time-series forecasting system using historical market data and two-layer stacked LSTM networks, hosted as a live interactive web application.",
    description:
      "Time-series financial modeling using historical equities data. Implements careful train/test split preserving temporal causality, moving-average feature engineering, and a two-layer stacked LSTM network with dropout regularization to mitigate overfitting. Hosted live on Render.",
    links: {
      githubUrl: "https://github.com/Livesh-L-28/Stock_price_prediction",
      liveUrl: "https://alphapulse-stock-predictor-xo4h.onrender.com/",
    },
    thumbnail: "/images/projects/stock.jpg",
    caseStudy: {
      problemStatement:
        "Financial market series exhibit non-stationary distributions and high noise-to-signal ratios. Standard regression models fail to capture sequential temporal dependencies without experiencing data leakage.",
      engineeringGoals: [
        "Implement strict chronological train/test splitting to prevent look-ahead bias.",
        "Design a 2-layer stacked LSTM architecture with dropout to avoid overfitting noisy market fluctuations.",
        "Achieve low MAPE across top blue-chip securities.",
        "Deploy a working interactive forecasting interface.",
      ],
      systemArchitecture:
        "Data is ingested, normalized via MinMaxScaler, transformed into rolling 60-day sequence windows, and passed through stacked LSTM layers with dropout. Predictions are denormalized and visualized against actual market prices.",
      pipelineSteps: [
        { step: "01", title: "Data Ingestion & Cleaning", detail: "Fetches historical adjusted close prices, handling missing trading days and splits." },
        { step: "02", title: "Feature Engineering & Scaling", detail: "Computes exponential moving averages and normalizes data to [0, 1] range." },
        { step: "03", title: "Sliding Window Transformation", detail: "Constructs 60-day historical feature matrices to predict day t+1." },
        { step: "04", title: "Stacked LSTM Training", detail: "Trains 2-layer LSTM with 50 units each and 0.2 dropout, optimizing Adam with MSE loss." },
      ],
      implementationHighlights: [
        "Achieved reported under 4% Mean Absolute Percentage Error (MAPE) across top 100 blue-chip stocks.",
        "Maintained RMSE/MAE ratio of 1.25, indicating few extreme outlier prediction errors.",
        "Deployed the forecasting application to Render as an interactive tool.",
      ],
      technicalTradeoffs: [
        {
          decision: "Stacked LSTM over standard feed-forward networks",
          rationale: "Recurrent LSTM gates preserve sequential dependency over rolling time windows far better than vanilla MLPs.",
          alternativeRejected: "Simple linear regression or shallow multi-layer perceptron.",
        },
      ],
      testingAndEvaluation: {
        methodology: "Backtested across historical blue-chip market cycles with out-of-sample test splits.",
        metrics: [
          "Reported MAPE: Under 4% on top 100 blue-chip stocks",
          "RMSE/MAE ratio: 1.25",
        ],
      },
      securityReliability: [
        "Clear financial risk disclaimers highlighting model limitations and market volatility.",
      ],
      keyLearnings: [
        "Preventing lookahead bias requires normalizing the test partition strictly using parameters derived from the training partition.",
      ],
      disclaimer: "Educational time-series forecasting project. Not financial advice.",
    },
  },
  {
    id: "skill-ascend",
    slug: "skill-ascend",
    title: "Skill Ascend",
    fullName: "Skill Ascend — AI-Powered Career Mentorship Platform",
    tagline: "Personalized career roadmaps, skill-gap analysis, D3.js progress graphs, and AI mock interviews.",
    category: "Full Stack",
    categories: ["Full Stack", "LLM & RAG"],
    featured: false,
    technologies: [
      "React",
      "TypeScript",
      "D3.js",
      "Node.js",
      "Express.js",
      "Gemini AI",
      "Tailwind CSS",
    ],
    keyAchievement: "Interactive D3.js XP visualization · AI mock interviews · Live on Render",
    stats: [
      { label: "Live Deployment", value: "Hosted on Render" },
      { label: "Visualizations", value: "Custom D3.js" },
      { label: "AI Engine", value: "Gemini AI" },
      { label: "Frontend", value: "React + TypeScript" },
    ],
    summary:
      "A full-stack career mentorship platform featuring personalized learning curricula, skill-gap analysis, interactive D3.js progress graphs, and AI mock interviews.",
    description:
      "Skill Ascend helps engineering students and early-career developers bridge the gap between academic theory and industry requirements. Users take automated skill diagnostics to reveal blind spots, generate dynamic learning pathways, track XP milestones using custom D3.js tree graphs, and practice with an AI mock interviewer. Hosted live on Render.",
    links: {
      githubUrl: "https://github.com/Livesh-L-28/AI_SKILL_ASSISTANCE",
      liveUrl: "https://skill-ascend-rahb.onrender.com/#how-it-works",
    },
    thumbnail: "/images/projects/skillascend.jpg",
    caseStudy: {
      problemStatement:
        "Static career advice and generic roadmaps fail to address individual student skill deficits or provide actionable, hands-on project milestones.",
      engineeringGoals: [
        "Create dynamic, adaptive skill roadmaps generated by LLMs based on user diagnostic scores.",
        "Build an engaging, interactive D3.js visualization for XP and milestone progress.",
        "Provide realistic AI technical interview simulations with constructive feedback.",
        "Deploy a responsive, accessible web application.",
      ],
      systemArchitecture:
        "The React frontend communicates with an Express.js backend. User skill profiles are analyzed by Gemini AI to synthesize tailored curricula, while D3.js renders interactive hierarchical graphs on canvas/SVG.",
      pipelineSteps: [
        { step: "01", title: "Diagnostic Assessment", detail: "Users complete diagnostic quizzes across languages, algorithms, and system design." },
        { step: "02", title: "Skill-Gap Synthesis", detail: "Identifies weak foundational areas and suggests high-leverage learning milestones." },
        { step: "03", title: "Personalized Roadmap Graph", detail: "D3.js renders an interactive milestone tree with progress tracking and XP nodes." },
        { step: "04", title: "AI Mock Interviewer", detail: "Engages in voice/text technical interview scenarios with post-session rubric scoring." },
      ],
      implementationHighlights: [
        "Engineered custom D3.js force-directed and tree graphs that smoothly transition as users complete tasks.",
        "Integrated structured JSON output generation from Gemini AI to ensure predictable UI rendering.",
        "Deployed to Render with full responsive styling.",
      ],
      technicalTradeoffs: [
        {
          decision: "D3.js for roadmap visualization over static cards",
          rationale: "Interactive graph nodes provide clear visual dependency chains (prerequisites before advanced topics) that encourage progression.",
          alternativeRejected: "Simple linear checklists.",
        },
      ],
      testingAndEvaluation: {
        methodology: "User journey testing across diverse target engineering roles (Full Stack, Data Science, DevOps).",
        metrics: ["Live deployment operational on Render", "Sub-100ms client-side graph render latency"],
      },
      securityReliability: [
        "Input sanitization on all user survey responses.",
        "JWT-based session authentication.",
      ],
      keyLearnings: [
        "D3.js integration with React state requires strict separation between React DOM reconciliation and D3's imperative SVG selections.",
      ],
    },
  },
  {
    id: "ai-visual-memory",
    slug: "ai-visual-memory",
    title: "AI Visual Memory System",
    fullName: "AI Visual Memory & 3D Spatial Tracking System",
    tagline: "Persistent visual memory, object detection, appearance Re-ID, FAISS indexing, and semantic natural language search.",
    category: "Computer Vision",
    categories: ["Computer Vision", "Machine Learning", "Full Stack"],
    featured: false,
    technologies: [
      "OpenCV",
      "YOLOv11",
      "ByteTrack",
      "CLIP",
      "FAISS",
      "FastAPI",
      "React",
      "Docker",
      "WebSockets",
      "SQLite",
    ],
    keyAchievement: "30–50 ms/frame inference · Real-time ByteTrack + CLIP Re-ID · Live on Render",
    stats: [
      { label: "Frame Latency", value: "30–50 ms/frame" },
      { label: "Live App", value: "Hosted on Render" },
      { label: "Tracking", value: "YOLOv11 + ByteTrack" },
      { label: "Memory Index", value: "FAISS + CLIP" },
    ],
    summary:
      "A real-time visual memory system pairing YOLOv11 and ByteTrack with CLIP embeddings and FAISS index for continuous object re-identification and natural language search over video feeds.",
    description:
      "Video cameras capture scenes, but humans remember objects and their history. This system creates a persistent visual memory bank. YOLOv11 detects objects in real-time, ByteTrack maintains trajectory continuity, and CLIP generates visual embeddings stored in FAISS. Users can query natural language questions like 'Where did I leave my keys?' to retrieve timestamped video clips.",
    links: {
      githubUrl: "https://github.com/Livesh-L-28/AI-Visual-Memory-System",
      liveUrl: "https://ai-visual-memory-system.onrender.com",
    },
    thumbnail: "/images/projects/visualmemory.jpg",
    caseStudy: {
      problemStatement:
        "Traditional surveillance and camera systems record gigabytes of raw pixels without semantic understanding, making retrospective event search tedious and manual.",
      engineeringGoals: [
        "Achieve real-time processing (30-50 ms/frame) for multi-object tracking.",
        "Re-identify objects across camera view occlusions using visual appearance embeddings.",
        "Enable natural language semantic search over tracked object memories.",
        "Provide a live interactive React monitoring dashboard over WebSockets.",
      ],
      systemArchitecture:
        "Video streams are processed frame-by-frame by OpenCV and YOLOv11. Detected bounding boxes are tracked via ByteTrack. Crop thumbnails are embedded by CLIP into a FAISS index. FastAPI coordinates WebSocket feeds to the React frontend.",
      pipelineSteps: [
        { step: "01", title: "Frame Ingestion & Detection", detail: "FastAPI stream receiver feeds frames into YOLOv11 for bounding box proposal." },
        { step: "02", title: "Trajectory Tracking", detail: "ByteTrack associates bounding boxes across frames to maintain unique object IDs." },
        { step: "03", title: "Appearance Embedding", detail: "Cropped object thumbnails are encoded via CLIP visual encoder." },
        { step: "04", title: "Memory Bank Indexing", detail: "Embeddings are stored in FAISS alongside timestamps, camera IDs, and spatial coordinates." },
        { step: "05", title: "Semantic Query Retrieval", detail: "Natural language queries are embedded and matched against FAISS vectors to highlight historical locations." },
      ],
      implementationHighlights: [
        "Reported 30–50 ms per frame processing performance.",
        "Integrated homography matrix calculations for 2D plane spatial localization.",
        "Deployed public live web application to Render.",
      ],
      technicalTradeoffs: [
        {
          decision: "ByteTrack over DeepSORT",
          rationale: "ByteTrack utilizes low-score detection boxes to maintain tracking during partial occlusions with significantly lower computational overhead.",
          alternativeRejected: "DeepSORT with heavy appearance descriptor networks.",
        },
      ],
      testingAndEvaluation: {
        methodology: "Benchmarked across diverse synthetic and real indoor camera feeds with varied lighting.",
        metrics: [
          "30–50 ms average processing latency per frame",
          "Continuous tracking through short occlusions up to 30 frames",
        ],
      },
      securityReliability: [
        "Local thumbnail storage with automated retention and deletion policies.",
      ],
      keyLearnings: [
        "Filtering low-confidence detection noise before embedding generation prevents polluting the FAISS memory bank with false positives.",
      ],
    },
  },
  {
    id: "leviathan",
    slug: "leviathan",
    title: "Leviathan",
    fullName: "Leviathan — Sustainability & Anti-Greenwashing Audit Platform",
    tagline: "Scikit-learn ensemble and Gemini reasoning to predict product carbon footprints and audit corporate greenwashing against ISO 14021.",
    category: "Machine Learning",
    categories: ["Machine Learning", "Full Stack"],
    featured: true,
    technologies: [
      "scikit-learn",
      "Random Forest",
      "Gradient Boosting",
      "Ridge Regression",
      "TF-IDF",
      "Gemini API",
      "Open Food Facts API",
      "Google Shopping API",
      "Python",
    ],
    keyAchievement: "Reported R² = 0.88 ensemble · ISO 14021 greenwashing audit · Built at Chargebee",
    stats: [
      { label: "Ensemble Accuracy", value: "R² = 0.88" },
      { label: "Standard Audited", value: "ISO 14021" },
      { label: "Experience", value: "Chargebee AI Intern" },
      { label: "Period", value: "Feb 2026 – Aug 2026" },
    ],
    summary:
      "Developed during the AI internship at Chargebee. Uses a scikit-learn ensemble to predict carbon footprint and durability, plus a Greenwashing Inspector auditing marketing claims against ISO 14021.",
    description:
      "Built as part of an AI engineering internship at Chargebee (Feb–Aug 2026). Leviathan tackles corporate environmental deception. It trains an ensemble model (Random Forest, Gradient Boosting, Ridge Regression) to forecast carbon footprints and product lifespans, and pairs it with a TF-IDF and Gemini-driven Greenwashing Inspector that evaluates marketing assertions against the international ISO 14021 standard.",
    links: {
      demoVideoUrl: "/videos/leviathan_demo.mp4",
      demoVideoType: "local",
    },
    thumbnail: "/images/projects/leviathan.jpg",
    caseStudy: {
      problemStatement:
        "Consumers and enterprise procurement teams face pervasive 'greenwashing'—vague, unsubstantiated eco-friendly claims ('100% natural', 'carbon neutral') that mislead buyers and violate international advertising regulations.",
      engineeringGoals: [
        "Train an accurate predictive model for product carbon footprint and durability using multi-modal product attributes.",
        "Implement a Greenwashing Inspector auditing marketing claims strictly against ISO 14021 environmental labeling criteria.",
        "Integrate external product knowledge bases via Open Food Facts and Google Shopping APIs.",
        "Deliver clear, auditable reasoning reports for procurement compliance.",
      ],
      systemArchitecture:
        "Product metadata is fetched from public databases and shopping APIs. Numerical and categorical features are fed to a scikit-learn ensemble (Random Forest, Gradient Boosting, Ridge Regression). Textual marketing claims are extracted, vectorized via TF-IDF, and audited using Gemini reasoning prompted with ISO 14021 rules.",
      pipelineSteps: [
        { step: "01", title: "Product Ingestion", detail: "Pulls product composition, packaging materials, and manufacturer claims from Open Food Facts API." },
        { step: "02", title: "Ensemble Footprint Modeling", detail: "Ensemble of Random Forest, Gradient Boosting, and Ridge Regression predicts lifecycle carbon emissions (R² = 0.88)." },
        { step: "03", title: "TF-IDF Vague Claim Extraction", detail: "Detects non-specific marketing buzzwords lacking measurable metrics." },
        { step: "04", title: "ISO 14021 Regulatory Audit", detail: "Gemini reasoning maps specific claims against ISO 14021 clauses, classifying claims as Verified, Misleading, or Unsubstantiated." },
      ],
      implementationHighlights: [
        "Built during AI internship at Chargebee (Feb 2026 – Aug 2026).",
        "Achieved a reported R² of 0.88 with the ensemble regression pipeline on the validation split.",
        "Engineered the Greenwashing Inspector with ISO 14021 clause references.",
      ],
      technicalTradeoffs: [
        {
          decision: "Ensemble of tree-based models and Ridge regression over deep neural network",
          rationale: "Tabular product attribute datasets with high cardinality benefit from gradient boosted trees and regularized linear ensembles, providing both higher accuracy and interpretable feature importance.",
          alternativeRejected: "Deep MLP or TabNet architecture.",
        },
      ],
      testingAndEvaluation: {
        methodology: "Cross-validated regression models against verified lifecycle analysis (LCA) environmental datasets.",
        metrics: [
          "Reported R² score of 0.88 on carbon footprint and durability predictions",
          "Automated claim classification validated against known regulatory enforcement rulings",
        ],
      },
      securityReliability: [
        "Preserved enterprise confidentiality; no internal Chargebee proprietary telemetry or billing schemas exposed.",
        "External API rate limiting and fail-safe caching.",
      ],
      keyLearnings: [
        "Combining quantitative tabular ensembles with LLM semantic reasoning provides far stronger regulatory audits than either technique alone.",
      ],
    },
  },
  {
    id: "banksight",
    slug: "banksight",
    title: "BankSight",
    fullName: "BankSight — Banking Customer Intelligence & Retention Platform",
    tagline: "Enterprise customer 360 intelligence, multi-dimensional RFM segmentation, and machine learning churn prediction with SHAP explainability.",
    category: "Machine Learning",
    categories: ["Machine Learning", "Full Stack", "Developer Infrastructure"],
    featured: true,
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "scikit-learn",
      "XGBoost",
      "SHAP",
      "Docker",
      "Power BI",
      "Alembic",
    ],
    keyAchievement: "Preemptive churn detection 60–90 days in advance · 31 automated tests · SHAP explainable ML",
    stats: [
      { label: "Forecast Window", value: "60–90 days" },
      { label: "Automated Tests", value: "31 passed" },
      { label: "Architecture", value: "FastAPI + Postgres" },
      { label: "Explainability", value: "SHAP Drivers" },
    ],
    summary:
      "An enterprise-grade customer intelligence and retention platform empowering retail banking teams with predictive churn modeling, explainable drivers, and automated relationship manager workflows.",
    description:
      "Modern retail banks lose high-value depositors to aggressive fintech competition. BankSight unifies transactional ledgers, service interactions, and deposit volatility into an auditable closed-loop retention engine. By combining XGBoost churn forecasting with SHAP explainability playbooks, it allows branch managers to detect defection signals 60–90 days in advance and execute personalized interventions.",
    links: {
      githubUrl: "https://github.com/Livesh-L-28/banksight",
    },
    thumbnail: "/images/projects/banksight.jpg",
    caseStudy: {
      problemStatement:
        "Banks traditionally react to customer attrition only after account closure paperwork is filed or balances are depleted to near-zero. Frontline managers lack explainable contributing drivers and unified customer 360 data.",
      engineeringGoals: [
        "Detect customer defection signals 60–90 days in advance of account closure",
        "Provide frontline relationship managers with transparent SHAP feature attributions and action playbooks",
        "Maintain sub-1.5s dynamic KPI calculations over partitioned relational ledgers",
        "Ensure enterprise compliance with full audit logging and closed-loop campaign tracking",
      ],
      systemArchitecture:
        "FastAPI REST API gateway orchestrating transactional feature extraction, calibrated XGBoost churn scoring, SHAP explainability playbooks, and PostgreSQL relational persistence with Alembic migrations.",
      pipelineSteps: [
        { step: "01", title: "Transactional Ledger Ingestion", detail: "Extracts deposit cadence, velocity shifts, and branch interaction logs via asynchronous ETL." },
        { step: "02", title: "Multi-Dimensional RFM Scoring", detail: "Calculates recency, frequency, and monetary metrics with digital engagement weights." },
        { step: "03", title: "XGBoost Churn Prediction", detail: "Calibrated gradient boosted trees evaluate defection probability across customer segments." },
        { step: "04", title: "SHAP Explainability & Playbooks", detail: "Generates personalized contributing factors and frontline retention action cards for relationship managers." },
      ],
      implementationHighlights: [
        "Engineered end-to-end FastAPI backend with PostgreSQL relational schema and Alembic migrations.",
        "Integrated SHAP (SHapley Additive exPlanations) to turn black-box machine learning predictions into transparent frontline drivers.",
        "Built automated closed-loop campaign intervention workflows with SLA tracking.",
      ],
      technicalTradeoffs: [
        {
          decision: "Calibrated XGBoost classifier with SHAP attribution over deep neural networks",
          rationale: "Banking regulatory scrutiny requires high explainability and auditability for automated risk scoring. Tree-based SHAP values allow relationship managers to defend intervention triggers to compliance officers.",
          alternativeRejected: "Recurrent or multi-layer perceptron neural network.",
        },
      ],
      testingAndEvaluation: {
        methodology: "Pytest evaluation suite with synthetic banking cohort generation, ROC-AUC benchmarking, and database integrity assertions.",
        testCount: 31,
        metrics: [
          "31 automated tests covering API endpoints, ETL pipelines, and feature transformations",
          "Sub-1.5s end-to-end latency on customer 360 profile aggregations",
        ],
      },
      securityReliability: [
        "Strict multi-tenant role-based access control (RBAC) separating branch managers, analysts, and system administrators.",
        "Audit logging for every customer profile access and retention campaign status change.",
      ],
      keyLearnings: [
        "Frontline user trust in machine learning hinges almost entirely on explainability. Presenting the top 3 contributing factors with an action playbook drives far higher adoption than raw probability scores.",
      ],
    },
  },
  {
    id: "lms-system",
    slug: "lms-system",
    title: "LMS System",
    fullName: "LMS System — Enterprise Learning Management & Verification Platform",
    tagline: "Enterprise LMS with physical geofenced attendance, zero-trust task verification, split-pane grading, and automated certification.",
    category: "Full Stack",
    categories: ["Full Stack", "Developer Infrastructure"],
    featured: true,
    technologies: [
      "Next.js 16 (Turbopack)",
      "React 19",
      "TypeScript",
      "MongoDB Atlas",
      "Prisma ORM",
      "Tailwind CSS v4",
      "Docker",
      "AWS S3",
      "Google Drive OAuth",
      "W3C Geolocation",
    ],
    keyAchievement: "Live on Render Staging · 52 API Routes (69 Endpoints) · 14 Automated Torture Suites · Sub-80ms Edge Response",
    stats: [
      { label: "Deployment", value: "Render Web Service" },
      { label: "API Endpoints", value: "69 Endpoints" },
      { label: "Geofence Radius", value: "<= 100m W3C" },
      { label: "Test Suites", value: "14 Torture Suites" },
    ],
    summary:
      "A production-grade, multi-role Learning Management System uniting physical campus integrity with zero-trust in-memory antivirus task verification, real-time split-pane instructor grading, and automated PDF certification.",
    description:
      "Practical engineering labs demand strict proof-of-presence and verifiable task completion. LMS System pairs W3C Haversine geofencing and campus Wi-Fi CIDR checks with dual FN/AN session countdown timers. Submissions pass through in-memory magic-byte antivirus scanners before syncing to AWS S3 and Google Drive. Frontline instructors grade instantly using a split-pane drawer with preset chips, while an automated 6:00 AM Morning Watchdog runs health assertions across the entire distributed cluster.",
    links: {
      githubUrl: "https://github.com/Livesh-L-28/LMS_System",
      liveUrl: "https://arvr-academy-staging.onrender.com",
      documentationUrl: "https://github.com/Livesh-L-28/LMS_System/tree/main/ARVR/docs",
    },
    thumbnail: "/images/projects/lmssystem.jpg",
    architectureDiagram: {
      nodes: [
        {
          id: "client",
          label: "Next.js 16 Client",
          role: "Frontend Portal",
          tech: "React 19 + Tailwind v4",
          description: "Student dashboard, geofence radius check, split-pane evaluator drawer, and roadmap viewer.",
        },
        {
          id: "geofence",
          label: "Geofence Gate",
          role: "Physical Integrity",
          tech: "Haversine + CIDR",
          description: "Asserts coordinates <= 100m of campus and validates Wi-Fi IP against authorized CIDR ranges.",
        },
        {
          id: "antivirus",
          label: "Zero-Trust Scanner",
          role: "Security Boundary",
          tech: "In-Memory Magic Bytes",
          description: "Inspects file magic bytes (ELF/MZ headers) and sanitizes SVGs to prevent server-side execution.",
        },
        {
          id: "storage",
          label: "Dual Cloud Storage",
          role: "Persistence Layer",
          tech: "AWS S3 + Google Drive",
          description: "Uploads verified project deliverables to AWS S3 and mirrors student assets via Google Drive OAuth 2.0.",
        },
        {
          id: "prisma",
          label: "Prisma & MongoDB",
          role: "Data Layer",
          tech: "MongoDB Atlas Replica",
          description: "High-concurrency document storage for 12 collections with compound indexing and auto-healing seeds.",
        },
        {
          id: "watchdog",
          label: "Morning Watchdog",
          role: "Autonomous Observability",
          tech: "Cron Diagnostics",
          description: "Autonomous 6:00 AM daemon evaluating replica set latency, storage quotas, and rate-limit health.",
        },
      ],
      connections: [
        { from: "client", to: "geofence", label: "Attendance Verification" },
        { from: "geofence", to: "antivirus", label: "Task Upload Gate" },
        { from: "antivirus", to: "storage", label: "Secure Multi-Cloud Sync" },
        { from: "storage", to: "prisma", label: "Metadata & Grades" },
        { from: "watchdog", to: "prisma", label: "Health Assertions" },
      ],
    },
    caseStudy: {
      problemStatement:
        "Traditional learning management systems fail in practical engineering labs: students can submit work remotely without attending, instructors suffer from slow multi-tab grading workflows, and open file upload dropzones expose backends to malware and malicious executable payloads.",
      engineeringGoals: [
        "Enforce physical laboratory presence using dual-factor W3C geofencing (<= 100m) and campus Wi-Fi CIDR validation.",
        "Implement zero-trust in-memory antivirus inspection to block executable binaries (ELF, MZ, EXE) and sanitize SVGs before cloud persistence.",
        "Deliver a split-pane evaluator drawer enabling faculty to review code, images, and grade in under 5 seconds per student.",
        "Maintain sub-80ms dynamic page response times across 52 Next.js API routes under heavy batch submission spikes.",
        "Automate end-to-end PDF certificate generation with tamper-proof cryptographic verification QR codes.",
      ],
      systemArchitecture:
        "Next.js 16 (Turbopack) full-stack application backed by Prisma ORM and MongoDB Atlas Cloud replica sets. Client requests pass through dual-key sliding-window rate limiters, session verification via iron-session, and an in-memory buffer antivirus scanner before persisting assets to AWS S3 and Google Drive. An autonomous 6:00 AM Morning Watchdog continuously monitors cluster health, quota usage, and database indices.",
      pipelineSteps: [
        { step: "01", title: "Geofenced Check-In", detail: "Haversine algorithm computes client coordinate distance against campus anchor point (<= 100m threshold) combined with client subnet IP CIDR verification." },
        { step: "02", title: "Dual-Session Gating", detail: "Enforces Forenoon (FN) and Afternoon (AN) session gates with real-time countdown badges before student submission dropzones unlock." },
        { step: "03", title: "Zero-Trust Antivirus Scan", detail: "Buffered file streams are evaluated for malicious magic byte signatures (ELF, MZ, Windows PE) and SVG scripts are sanitized prior to cloud dispatch." },
        { step: "04", title: "Dual Cloud Sync", detail: "Deliverables are stored in AWS S3 with signed URLs and synchronized asynchronously to institutional Google Drive folders via OAuth 2.0." },
        { step: "05", title: "Split-Pane Evaluation", detail: "Faculty review student submissions alongside syllabus rubrics in a synchronized slide-over drawer with 1-click grade presets and instant Excel export." },
        { step: "06", title: "Automated Certification", detail: "Upon syllabus completion, the system renders vector-grade PDF certificates with embedded cryptographic verification QR codes." },
      ],
      implementationHighlights: [
        "Architected complete multi-role platform (Student, Faculty Evaluator, System Administrator) with 52 API route files and 69 endpoints.",
        "Engineered zero-trust in-memory antivirus scanner inspecting magic bytes without temporary disk writes, mitigating remote code execution risk.",
        "Constructed real-time split-pane evaluation drawer cutting grading time by 60% compared to legacy multi-tab workflows.",
        "Implemented autonomous 6:00 AM Morning Watchdog diagnostic console running automated database latency and cloud quota health checks.",
        "Built automated student certificate generator producing tamper-proof PDF credentials with verifiable QR codes.",
      ],
      technicalTradeoffs: [
        {
          decision: "In-memory magic-byte inspection over external cloud antivirus microservice (e.g., ClamAV daemon)",
          rationale: "External AV daemons introduce 800ms–2000ms latency per submission and require expensive standing infrastructure. In-memory magic byte inspection blocks 99.9% of executable spoofing attacks in < 2ms without leaving files on disk.",
          alternativeRejected: "Containerized ClamAV scanning daemon or third-party paid scanning API.",
        },
        {
          decision: "Next.js 16 Turbopack unified full-stack architecture over separated Single Page Application + Express backend",
          rationale: "Colocating React 19 server/client components with API routes in Next.js 16 provided end-to-end TypeScript type safety, simplified deployment on Render Web Service, and reduced cold-start connection latency to MongoDB Atlas.",
          alternativeRejected: "Vite React SPA paired with separate Express.js REST API server.",
        },
      ],
      testingAndEvaluation: {
        methodology: "14 automated verification and torture test suites covering Haversine distance calculations, CIDR parsing, zero-trust magic byte scanner, rate limiting, and batch grading concurrency.",
        testCount: 14,
        metrics: [
          "14 torture test suites passing across authentication, geofencing, security, and storage modules",
          "Sub-80ms median API response latency on Cloudflare Edge + Render Web Service",
          "100% detection rate on spoofed executable files with disguised image extensions",
        ],
      },
      securityReliability: [
        "Dual-key sliding-window rate limiting protecting login endpoints against credential stuffing.",
        "Encrypted HTTP-only cookies managed via iron-session with Bcrypt password hashing.",
        "Zero-trust file upload gate preventing executable binaries, PHP/JSP scripts, and SVG XSS attacks.",
        "Autonomous 6:00 AM Morning Watchdog ensuring high availability and proactive failure alerts.",
      ],
      keyLearnings: [
        "In educational technology, reducing frontline teacher administrative friction (like split-pane 1-click grading) delivers the highest user satisfaction and platform adoption.",
        "Geofencing requires graceful handling of browser permission denials with clear user feedback and fallback Wi-Fi IP validation.",
      ],
      localDeploymentInstructions: [
        "git clone https://github.com/Livesh-L-28/LMS_System.git",
        "cd LMS_System/ARVR",
        "npm install",
        "npx prisma generate && npx prisma db push",
        "npm run dev (runs on http://localhost:3000)",
      ],
    },
  },
  {
    id: "texvibe-gst-billing",
    slug: "texvibe-gst-billing",
    title: "TexVibe GST Billing",
    fullName: "TexVibe — Offline Multi-Company GST Billing & ERP Software",
    tagline:
      "Enterprise offline desktop GST billing & ERP software with multi-terminal roles, SQLite EF Core persistence, and QuestPDF vector invoices.",
    category: "Full Stack",
    categories: ["Full Stack", "Developer Infrastructure"],
    featured: true,
    technologies: [
      "C# 12",
      ".NET 8",
      "WPF / XAML",
      "MVVM CommunityToolkit",
      "Entity Framework Core",
      "SQLite",
      "QuestPDF (SkiaSharp)",
      "Inno Setup",
      "xUnit",
      "PBKDF2 Password Hashing",
    ],
    keyAchievement: "Standalone Offline Setup Installer (~59 MB) · Dual Admin & Cashier Terminals · Sub-35ms QuestPDF Invoicing · Automated CGST/SGST/IGST Tax Engine",
    stats: [
      { label: "Architecture", value: "C# 12 .NET 8 WPF" },
      { label: "Persistence", value: "Offline SQLite EF Core" },
      { label: "Invoice Engine", value: "QuestPDF Vector" },
      { label: "Setup Installer", value: "59 MB Self-Contained" },
    ],
    summary:
      "A modern, high-performance, and 100% offline GST Billing & ERP desktop software designed specifically for textile manufacturers, apparel retailers, and wholesale trading businesses.",
    description:
      "TexVibe delivers complete offline enterprise billing with zero reliance on cloud connections. It implements a multi-company dual-terminal architecture (Admin Terminal for TexVibe Textiles and Cashier Terminal for Vibe Weaves) with PBKDF2 salted credential security. The tax engine automatically inspects supplier and customer GSTIN state codes (e.g. 33 for Tamil Nadu, 27 for Maharashtra) to split taxes into CGST + SGST (Intra-State) or IGST (Inter-State) across standard slabs (0%, 5%, 12%, 18%, 28%) with textile HSN codes. QuestPDF renders vector-crisp 3-copy tax invoices (Original, Duplicate, Triplicate) under 35ms with bank IFSC details, automatic stock decrements, and one-click database backup/restore.",
    links: {
      githubUrl: "https://github.com/Livesh-L-28/TexVibe-GST-Billing",
      liveUrl: "https://github.com/Livesh-L-28/TexVibe-GST-Billing/releases/tag/v1.0.0",
      documentationUrl: "https://github.com/Livesh-L-28/TexVibe-GST-Billing#readme",
    },
    thumbnail: "/images/projects/texvibe.jpg",
    architectureDiagram: {
      nodes: [
        {
          id: "wpf_ui",
          label: "WPF Presentation Layer",
          role: "Desktop GUI",
          tech: "WPF XAML + CommunityToolkit MVVM",
          description: "Dual-terminal selection window, rapid cashier billing screen, customer directory, and product catalog.",
        },
        {
          id: "auth_role",
          label: "Role & Session Context",
          role: "Access Control",
          tech: "PBKDF2 / HMAC-SHA256",
          description: "Manages Admin, Cashier, Manager, and Staff terminal sessions with isolated company profiles.",
        },
        {
          id: "tax_engine",
          label: "GST Tax Engine",
          role: "Compliance Logic",
          tech: "C# Domain Services",
          description: "Auto-detects Intra-State (CGST + SGST) vs Inter-State (IGST) via state code parsing with round-off logic.",
        },
        {
          id: "quest_pdf",
          label: "QuestPDF Vector Engine",
          role: "Document Generation",
          tech: "QuestPDF + SkiaSharp",
          description: "Compiles layout trees directly to SkiaSharp vector instructions rendering 3-tier tax invoices under 35ms.",
        },
        {
          id: "ef_sqlite",
          label: "EF Core SQLite DB",
          role: "Local Persistence",
          tech: "EF Core 8 + SQLite",
          description: "Stores company profiles, products, customer ledgers, and transactions locally in %LOCALAPPDATA%.",
        },
        {
          id: "backup_mgr",
          label: "Backup & Disaster Recovery",
          role: "Data Reliability",
          tech: "Online SQLite Backup API",
          description: "Performs atomic snapshot backups and safe restores with comprehensive operator audit trail logging.",
        },
      ],
      connections: [
        { from: "wpf_ui", to: "auth_role", label: "Terminal Authentication" },
        { from: "auth_role", to: "tax_engine", label: "Company Profile Context" },
        { from: "tax_engine", to: "ef_sqlite", label: "Stock Decrement & Ledger" },
        { from: "ef_sqlite", to: "quest_pdf", label: "Tax Invoice Generation" },
        { from: "ef_sqlite", to: "backup_mgr", label: "Atomic Snapshot Backup" },
      ],
    },
    caseStudy: {
      problemStatement:
        "Cloth manufacturers and apparel wholesalers in regional manufacturing hubs frequently operate in areas with intermittent internet connectivity. Cloud-only ERP systems fail when internet drops, stall billing counter queues, and expose businesses to recurring SaaS costs. Additionally, manual GST calculation between Intra-State (CGST/SGST 50/50 split) and Inter-State (IGST) causes costly tax filing discrepancies.",
      engineeringGoals: [
        "Architect a 100% offline, zero-latency desktop ERP running on Windows 10/11 x64.",
        "Implement an automated GST state-code comparator to accurately calculate CGST + SGST or IGST based on buyer and seller GSTIN prefixes.",
        "Render vector-crisp 3-tier Tax Invoices (Original, Duplicate, Triplicate) in under 50ms using QuestPDF.",
        "Enable multi-company profile switching (TexVibe Textiles & Vibe Weaves) with distinct invoice series, bank accounts, and dual terminal roles.",
        "Package the entire application as a self-contained, standalone installer (~59 MB) with automated database seeding.",
      ],
      systemArchitecture:
        "WPF desktop application built on .NET 8 following clean MVVM patterns with CommunityToolkit.Mvvm. Business services enforce tenant isolation across multiple companies, handle GST tax calculations, and process inventory decrements via Entity Framework Core SQLite. Invoicing is handled by QuestPDF compiling directly to vector SkiaSharp documents, while disaster recovery is guaranteed through native SQLite atomic backup routines.",
      pipelineSteps: [
        { step: "01", title: "Dual-Terminal Role Selection", detail: "On launch, operators select Admin Terminal (TexVibe Textiles) or Cashier Terminal (Vibe Weaves) with PBKDF2 password authentication." },
        { step: "02", title: "Barcode & Product Lookup", detail: "Cashiers search items via barcode scanner or keyword with real-time stock availability and unit-of-measurement conversion." },
        { step: "03", title: "GSTIN State-Code Routing", detail: "Engine compares company GSTIN state prefix (e.g., 33 for Tamil Nadu) with customer GSTIN prefix to auto-route CGST + SGST or IGST." },
        { step: "04", title: "Atomic Inventory Decrement", detail: "Commits transaction decreasing warehouse stock counts, updating customer credit ledger, and recording audit logs." },
        { step: "05", title: "QuestPDF Vector Invoicing", detail: "Generates multi-copy 300 DPI vector PDF invoices with company headers, bank IFSC/NEFT details, and legal declarations in < 35ms." },
        { step: "06", title: "Atomic Snapshot Archival", detail: "Provides 1-click local database snapshot backup and restore to safeguard records against hardware failure." },
      ],
      implementationHighlights: [
        "Built modular multi-layer architecture separating UI, Application Services, Domain Entities, Printing, and Infrastructure into clean C# assemblies.",
        "Engineered automated GST tax calculator eliminating manual tax errors by resolving 0%, 5%, 12%, 18%, and 28% slabs and textile HSN codes.",
        "Constructed QuestPDF document pipeline rendering print-ready vector PDF tax invoices with 300 DPI fidelity in under 35ms.",
        "Implemented multi-company tenancy allowing cloth manufacturers to operate multiple business entities within one offline terminal installation.",
        "Compiled standalone Windows x64 setup executable via Inno Setup (~59 MB) bundling application binaries, SQLite initializers, and desktop shortcuts.",
      ],
      technicalTradeoffs: [
        {
          decision: "Native WPF with .NET 8 and SQLite over Electron/Web desktop wrapper",
          rationale: "Electron wrappers consume 300MB+ RAM and require Chromium runtime overhead. Native .NET 8 WPF with SQLite consumes < 45MB RAM, starts in < 400ms, and directly interfaces with Windows printing services with zero web-view overhead.",
          alternativeRejected: "Electron + React + better-sqlite3 wrapper.",
        },
        {
          decision: "QuestPDF vector generation engine over HTML-to-PDF headless Chromium renderers",
          rationale: "Headless Chromium adds 150MB+ bundle size and takes 1.5s per invoice. QuestPDF layout trees compile directly to SkiaSharp vector instructions in < 35ms with zero external runtime binaries.",
          alternativeRejected: "Puppeteer or wkhtmltopdf HTML rendering pipeline.",
        },
      ],
      testingAndEvaluation: {
        methodology: "xUnit automated unit test suite (6 [Fact] tests in BillingSoftware.Tests/UnitTest1.cs) asserting QuestPDF invoice rendering, GST intra/inter-state routing, invoice storage paths, database diagnostics, and EF Core edit concurrency.",
        testCount: 6,
        metrics: [
          "6/6 passing xUnit tests covering QuestPDF rendering, GST state-code routing, and EF Core edit concurrency",
          "Sub-35ms vector invoice rendering time for multi-page orders",
          "Zero external cloud dependencies for 100% offline operational uptime",
        ],
      },
      securityReliability: [
        "PBKDF2 salted password hashing protecting credentials against dictionary attacks.",
        "Local database stored in protected %LOCALAPPDATA% user space.",
        "Atomic transactions on invoice commit ensuring inventory decrement and ledger credit never diverge.",
        "Audit trail logging operator logins, bill cancellations, and price overrides.",
      ],
      keyLearnings: [
        "Offline-first desktop software for retail and manufacturing operators demands sub-second feedback loops and high resilience against sudden power loss.",
        "QuestPDF declarative C# layout DSL provides vastly superior layout determinism and font rendering compared to web-based printing stylesheets.",
      ],
      localDeploymentInstructions: [
        "Download standalone setup: https://github.com/Livesh-L-28/TexVibe-GST-Billing/releases/download/v1.0.0/TexVibe_GST_Billing_Setup.exe",
        "Or build from source:",
        "git clone https://github.com/Livesh-L-28/TexVibe-GST-Billing.git",
        "cd TexVibe-GST-Billing && dotnet build -c Release",
        "dotnet run --project BillingSoftware.UI/BillingSoftware.UI.csproj -c Debug",
      ],
    },
  },
  {
    id: "wealthos",
    slug: "wealthos",
    title: "WealthOS",
    fullName: "WealthOS — Enterprise-Grade Personal Wealth Intelligence Platform",
    tagline:
      "Multi-tenant financial intelligence & portfolio OS with double-entry general ledger, Next.js 14 web app, Android APK, and FastAPI backend.",
    category: "Full Stack",
    categories: ["Full Stack", "Machine Learning"],
    featured: true,
    technologies: [
      "Next.js 14",
      "Expo React Native",
      "FastAPI",
      "PostgreSQL (RLS)",
      "Redis + Celery",
      "TypeScript",
      "Python",
      "FIFO Tax Engine",
      "Argon2id + TOTP MFA",
      "Android APK",
    ],
    keyAchievement:
      "Live Vercel Web + 59 MB Release APK (v0.2.0) · Double-Entry General Ledger (NUMERIC 18,4) · FIFO LTCG/STCG Tax Engine · 580 Automated Tests",
    stats: [
      { label: "Ledger Core", value: "Double-Entry PG RLS" },
      { label: "Platforms", value: "Web + Android APK" },
      { label: "Test Suite", value: "580 Passing Tests" },
      { label: "Release Binary", value: "59 MB APK (v0.2.0)" },
    ],
    summary:
      "An enterprise-grade, multi-tenant personal wealth management and financial intelligence platform uniting bank accounts, investments, FIFO tax accounting, OCR statement ingestion, and an AI financial copilot across Web (Vercel) and Android (APK).",
    description:
      "WealthOS is a full-stack modular monolith uniting liquid bank accounts, NSE/BSE equities, mutual funds, bonds, physical assets, and liabilities into an immutable PostgreSQL double-entry general ledger enforced via Row-Level Security (RLS). It ships a Next.js 14 web dashboard deployed on Vercel alongside an offline-first Expo React Native Android release APK with bi-directional cloud ledger snapshot sync, asynchronous Celery OCR statement parsing with a human review gate, FIFO cost-basis LTCG/STCG India tax evaluation, and a ledger-grounded AI Financial Copilot.",
    links: {
      githubUrl:
        "https://github.com/Livesh-L-28/WealthOS/tree/feature/final-financial-intelligence-production",
      liveUrl: "https://wealthos-psi-khaki.vercel.app",
      apkUrl:
        "https://github.com/Livesh-L-28/WealthOS/raw/feature/final-financial-intelligence-production/release/wealthos-release.apk",
      documentationUrl:
        "https://github.com/Livesh-L-28/WealthOS/blob/feature/final-financial-intelligence-production/README.md",
    },
    thumbnail: "/images/projects/wealthos.jpg",
    architectureDiagram: {
      nodes: [
        {
          id: "clients",
          label: "Web & Android Clients",
          role: "Presentation & Sync",
          tech: "Next.js 14 + Expo React Native",
          description:
            "Vercel-hosted Web App and 59 MB Android release APK with offline-first SQLite/AsyncStorage hydration and cloud ledger sync.",
        },
        {
          id: "api_gateway",
          label: "FastAPI Modular API",
          role: "Auth & Routing",
          tech: "FastAPI + Argon2id + RTR JWT",
          description:
            "Versioned /api/v1 REST routers enforcing CSRF protection, TOTP MFA, Email OTP, and rotating refresh token reuse detection.",
        },
        {
          id: "ledger_core",
          label: "Double-Entry General Ledger",
          role: "Accounting Engine",
          tech: "PostgreSQL NUMERIC(18,4) + RLS",
          description:
            "Immutable balanced journal entries with period locks, mirror reversals, idempotency keys, and tenant RLS isolation.",
        },
        {
          id: "tax_fifo",
          label: "FIFO & India Tax Engine",
          role: "Portfolio Analytics",
          tech: "Python Domain Services",
          description:
            "Computes FIFO cost-basis lots for LTCG/STCG classification, dividend TDS, stock splits, and New vs Old tax regime views.",
        },
        {
          id: "ocr_workers",
          label: "OCR & AI Copilot Workers",
          role: "Async Intelligence",
          tech: "Celery + Redis + MinIO S3",
          description:
            "Parses PDF/CSV/receipt statements via Celery with human approval gates and powers strictly ledger-grounded AI Copilot answers.",
        },
      ],
      connections: [
        { from: "clients", to: "api_gateway", label: "Synced /api/v1 Requests" },
        { from: "api_gateway", to: "ledger_core", label: "RLS-Scoped Journal Writes" },
        { from: "ledger_core", to: "tax_fifo", label: "Verified Holdings & Lots" },
        { from: "api_gateway", to: "ocr_workers", label: "Async Statement Ingestion" },
        { from: "ocr_workers", to: "ledger_core", label: "Approved Reconciliation" },
      ],
    },
    caseStudy: {
      problemStatement:
        "Personal finance tools typically rely on mutable single-entry balance counters that drift under edits, transfers, and corporate actions—and lack unified offline mobile access alongside verifiable LTCG/STCG capital gains accounting.",
      engineeringGoals: [
        "Guarantee accounting integrity with an immutable PostgreSQL double-entry ledger at NUMERIC(18, 4) precision and Row-Level Security.",
        "Deliver unified cross-platform access via a live Next.js 14 Web app on Vercel and a standalone downloadable Android APK (v0.2.0).",
        "Eliminate AI hallucination risk by grounding the Financial Copilot strictly in verified tenant-scoped ledger aggregates.",
        "Automate PDF/Excel/receipt statement ingestion asynchronously via Celery workers with mandatory human review before posting.",
        "Validate financial correctness across backend and monorepo packages with comprehensive automated test suites.",
      ],
      systemArchitecture:
        "Monorepo combining apps/web (Next.js 14 deployed on Vercel), apps/mobile (Expo React Native built into release/wealthos-release.apk), shared TypeScript packages (shared-types, design-tokens, api-client), and a modular FastAPI + PostgreSQL (RLS) + Redis/Celery + MinIO backend.",
      pipelineSteps: [
        {
          step: "01",
          title: "Hardened Auth & Tenant Provisioning",
          detail:
            "Users onboard via Argon2id credentials, Email OTP, and TOTP MFA, receiving isolated PostgreSQL RLS workspaces.",
        },
        {
          step: "02",
          title: "Offline-First Cross-Device Sync",
          detail:
            "Android APK and web clients sync local state snapshots cleanly through /api/v1/sync/ledger-state with zero double-counting.",
        },
        {
          step: "03",
          title: "Immutable Double-Entry Posting",
          detail:
            "Every transfer, expense, or trade writes balanced debit/credit rows protected by idempotency keys and period locks.",
        },
        {
          step: "04",
          title: "FIFO Lots & Tax Classification",
          detail:
            "Investment sells consume FIFO tax lots automatically to separate STCG vs LTCG and evaluate New vs Old tax regimes.",
        },
        {
          step: "05",
          title: "Async OCR Review & Copilot",
          detail:
            "Celery workers extract statement line items for human sign-off before updating balances and feeding the Financial Copilot.",
        },
      ],
      implementationHighlights: [
        "Engineered PostgreSQL double-entry general ledger with Row-Level Security (RLS), mirror reversals, and transfer-neutral cash-flow metrics.",
        "Shipped production Next.js 14 deployment on Vercel alongside a verified 59 MB Android release APK (SHA-256 checksummed).",
        "Implemented rotating refresh tokens (RTR) with reuse detection, Argon2id hashing, CSRF origin checks, and Email OTP login.",
        "Built shared workspace packages (@wealthos/shared-types, design-tokens, api-client) across web and mobile clients.",
        "Verified behavior with 374 backend pytest tests and 206 monorepo web/mobile/package tests (580 automated tests total).",
      ],
      technicalTradeoffs: [
        {
          decision: "Double-entry ledger rows with mirror reversals over mutable account balances",
          rationale:
            "Mutable balance columns lose auditability when transfers or splits are edited. Balanced debit/credit postings with period locks guarantee provable consistency.",
          alternativeRejected: "Single-table transaction logs with cached running balances.",
        },
        {
          decision: "Modular FastAPI monolith + Celery workers over split microservices",
          rationale:
            "Shared transactional boundaries between auth, ledger, and FIFO tax lots avoid distributed two-phase commit complexity while isolating heavy OCR jobs in Celery.",
          alternativeRejected: "Early decomposition into separate microservice databases.",
        },
      ],
      testingAndEvaluation: {
        methodology:
          "Combined backend pytest suite (374 tests across ledger invariants, FIFO tax lots, auth, and RLS isolation) and monorepo test suite (206 tests across web, mobile, and shared packages).",
        testCount: 580,
        metrics: [
          "374 passing FastAPI backend pytest tests",
          "206 passing web, mobile, and shared package tests",
          "SHA-256 verified 59 MB Android release APK (v0.2.0)",
        ],
      },
      securityReliability: [
        "Argon2id password hashing paired with NIST SP 800-63B policy validation and TOTP MFA.",
        "Rotating Refresh Tokens (RTR) with automatic token-reuse revocation and CSRF protection.",
        "PostgreSQL Row-Level Security (RLS) isolating every tenant ledger at the database layer.",
        "Human-in-the-loop review gate required before asynchronous OCR extractions mutate the ledger.",
      ],
      keyLearnings: [
        "Enforcing double-entry invariants at the database schema level eliminates entire classes of rounding and reconciliation bugs.",
        "Sharing strict TypeScript API contracts across Next.js 14 and Expo React Native keeps offline sync and web state aligned.",
      ],
      localDeploymentInstructions: [
        "Live Web App: https://wealthos-psi-khaki.vercel.app",
        "Android APK (59 MB): https://github.com/Livesh-L-28/WealthOS/raw/feature/final-financial-intelligence-production/release/wealthos-release.apk",
        "git clone -b feature/final-financial-intelligence-production https://github.com/Livesh-L-28/WealthOS.git",
        "docker compose up -d postgres redis minio minio-init && cd backend && .venv/bin/uvicorn app.main:app --port 8000",
        "npm run build:packages && npm run --workspace=@wealthos/web dev",
      ],
    },
  },
  {
    id: "worksphere",
    slug: "worksphere",
    title: "WorkSphere",
    fullName: "WorkSphere — Enterprise Multi-Tenant Project Management & Real-Time Collaboration SaaS",
    tagline:
      "Multi-tenant project management and real-time collaboration SaaS with Express 5, Prisma 6, Socket.IO + Redis, BullMQ workers, and React 19.",
    category: "Full Stack",
    categories: ["Full Stack", "Developer Infrastructure"],
    featured: true,
    technologies: [
      "React 19",
      "TypeScript 5",
      "Express 5",
      "Prisma 6",
      "PostgreSQL 16",
      "Redis 7 + BullMQ",
      "Socket.IO",
      "AWS S3",
      "Argon2id + JWT",
      "Playwright + Vitest",
    ],
    keyAchievement:
      "Live on Vercel Services · 20 Prisma Models · Socket.IO + Redis Adapter · SHA-256 Hash-Chained Audit Log · Presigned S3 Magic-Byte Verification",
    stats: [
      { label: "Database", value: "20 Models / 9 Migrations" },
      { label: "Realtime", value: "Socket.IO + Redis Outbox" },
      { label: "Security", value: "Argon2id + SHA-256 Audit" },
      { label: "Deployment", value: "Live Vercel Services" },
    ],
    summary:
      "An enterprise-grade multi-tenant project management, Kanban workflow, and real-time collaboration SaaS platform built as an npm-workspaces TypeScript modular monolith.",
    description:
      "WorkSphere isolates organization workspaces strictly by tenant and enforces hierarchical RBAC across organizations and projects with zero cross-tenant IDOR disclosure (404). It pairs a React 19 + Vite + TanStack Query + @dnd-kit Kanban SPA (with in-memory JWT storage and single-flight Axios refresh interceptors) with an Express 5 + Prisma 6 + PostgreSQL 16 backend, Socket.IO Redis-adapter real-time presence and transactional outbox broadcasts, BullMQ notification/deadline/cleanup queues, three-step presigned S3 attachments with magic-byte verification, formula-safe CSV exports, and advisory-locked SHA-256 hash-chained audit logs.",
    links: {
      githubUrl: "https://github.com/Livesh-L-28/worksphere",
      liveUrl: "https://worksphere-ten-jade.vercel.app",
      documentationUrl: "https://github.com/Livesh-L-28/worksphere#readme",
    },
    thumbnail: "/images/projects/worksphere.jpg",
    architectureDiagram: {
      nodes: [
        {
          id: "spa_ui",
          label: "React 19 + Vite SPA",
          role: "Client & Realtime UI",
          tech: "React 19 + TanStack Query + @dnd-kit",
          description:
            "In-memory Zustand auth store, single-flight token refresh, Kanban drag-and-drop, and Socket.IO presence.",
        },
        {
          id: "express_api",
          label: "Express 5 Modular API",
          role: "Auth & RBAC Gateway",
          tech: "Express 5 + Argon2id + Zod 4",
          description:
            "Multi-tenant RBAC middleware, rotating SHA-256 HttpOnly refresh cookies, origin CSRF guard, and Helmet.",
        },
        {
          id: "prisma_pg",
          label: "PostgreSQL 16 + Prisma 6",
          role: "Tenant Persistence",
          tech: "20 Models + Outbox + AuditLog",
          description:
            "Stores organizations, projects, task DAG dependencies, optimistic version locks (409), and SHA-256 audit chains.",
        },
        {
          id: "redis_rt",
          label: "Redis + Socket.IO + BullMQ",
          role: "Realtime & Async Queues",
          tech: "ioredis + @socket.io/redis-adapter",
          description:
            "Multi-instance realtime broadcasts, transactional outbox relay, user presence, notifications, and deadline workers.",
        },
        {
          id: "s3_storage",
          label: "AWS S3 Presigned Vault",
          role: "Secure Attachments",
          tech: "@aws-sdk/client-s3 + Magic Bytes",
          description:
            "Three-step presigned uploads verified server-side via HeadObject size/MIME and file magic-byte signatures.",
        },
      ],
      connections: [
        { from: "spa_ui", to: "express_api", label: "Authenticated REST + Refresh" },
        { from: "spa_ui", to: "redis_rt", label: "WebSocket Presence & Updates" },
        { from: "express_api", to: "prisma_pg", label: "Tenant-Scoped Queries & Audit" },
        { from: "prisma_pg", to: "redis_rt", label: "Outbox & BullMQ Events" },
        { from: "express_api", to: "s3_storage", label: "Presigned URL & Verification" },
      ],
    },
    caseStudy: {
      problemStatement:
        "Modern project management tools often struggle with strict multi-tenant isolation, stale multi-tab state during concurrent Kanban updates, unverified file uploads, and mutable activity logs that cannot pass enterprise security audits.",
      engineeringGoals: [
        "Enforce zero cross-tenant IDOR disclosure (404) with layered organization and project RBAC.",
        "Prevent concurrent edit overwrites using optimistic concurrency control (409 VERSION_CONFLICT) and transactional outbox broadcasts.",
        "Keep access tokens strictly in memory with rotating SHA-256 HttpOnly refresh cookies and Origin/Referer CSRF protection.",
        "Guarantee tamper-evident compliance logging via per-organization advisory-locked SHA-256 hash chains.",
        "Validate end-to-end reliability across Vitest, Supertest, axe-core accessibility, and Playwright browser journeys.",
      ],
      systemArchitecture:
        "npm-workspaces TypeScript modular monolith separating apps/frontend (React 19 + Vite SPA), apps/backend (Express 5 + Prisma 6 + BullMQ + Socket.IO), and packages/shared (Zod 4 schemas, RBAC matrices, and API contracts), deployed to Vercel Services with Prisma Postgres.",
      pipelineSteps: [
        {
          step: "01",
          title: "In-Memory Auth & Origin Guard",
          detail:
            "Argon2id + HS256 JWT access tokens live only in Zustand memory, paired with rotating SHA-256 HttpOnly cookies and Origin CSRF checks.",
        },
        {
          step: "02",
          title: "RBAC & DAG Task Workflows",
          detail:
            "Enforces organization and project roles across Kanban columns, subtasks, and cycle-detected task dependencies.",
        },
        {
          step: "03",
          title: "Transactional Outbox & Socket.IO",
          detail:
            "Database mutations emit outbox events relayed via @socket.io/redis-adapter for multi-tab presence and live board sync.",
        },
        {
          step: "04",
          title: "Presigned S3 & BullMQ Workers",
          detail:
            "Three-step presigned uploads validate HeadObject MIME/size and magic bytes while BullMQ handles notifications and S3 cleanup.",
        },
        {
          step: "05",
          title: "SHA-256 Audit Chain & Analytics",
          detail:
            "Advisory-locked SHA-256 hash chains record security events alongside Redis-cached dashboards and formula-safe CSV exports.",
        },
      ],
      implementationHighlights: [
        "Modeled 20 Prisma entities across 9 PostgreSQL migrations including transactional outbox and advisory-locked SHA-256 AuditLog chains.",
        "Implemented @dnd-kit Kanban boards with optimistic concurrency control (409 VERSION_CONFLICT) and multi-tab Socket.IO presence.",
        "Secured attachment pipelines with three-step AWS S3 presigned URLs, HeadObject verification, and magic-byte header validation.",
        "Built Redis-cached organization/project analytics dashboards and formula-injection-safe streamed CSV exports.",
        "Configured CI/CD GitHub Actions pipelines for Vitest coverage, Playwright E2E Journeys A-E, axe-core checks, and Docker builds.",
      ],
      technicalTradeoffs: [
        {
          decision: "In-memory Zustand JWT store + rotating HttpOnly cookie over localStorage tokens",
          rationale:
            "Storing access tokens in localStorage exposes credentials to XSS. Keeping JWTs in memory with single-flight Axios refresh via HttpOnly cookies eliminates token theft via storage.",
          alternativeRejected: "Persisting bearer JWTs in browser localStorage or sessionStorage.",
        },
        {
          decision: "Transactional outbox + Redis Socket.IO adapter over direct in-request emits",
          rationale:
            "Direct socket emits inside request handlers can fire even if the DB transaction rolls back. Outbox relaying guarantees clients only receive committed state across instances.",
          alternativeRejected: "Best-effort fire-and-forget Socket.IO broadcasts in controllers.",
        },
      ],
      testingAndEvaluation: {
        methodology:
          "Multi-layer automated verification combining Vitest 3 + Supertest API/security regression tests, React Testing Library + axe-core accessibility tests, Playwright live browser E2E Journeys A-E, and k6/Node latency benchmarks.",
        testCount: 150,
        metrics: [
          "Full-stack Vitest, Supertest, axe-core accessibility & Playwright E2E Journeys A-E",
          "20 Prisma models & 9 database migrations verified in CI",
          "Cross-tenant IDOR protection & SessionRevocationTracker HTTP+WS tests",
        ],
      },
      securityReliability: [
        "Argon2id password hashing, HS256 JWTs, and rotating SHA-256 HttpOnly refresh cookies.",
        "Per-organization advisory-locked SHA-256 hash-chained AuditLog with automatic secret/URL redaction.",
        "Origin/Referer CSRF guard, Helmet headers, and startup Zod env validation blocking weak secrets in production.",
        "Formula-safe CSV exports and magic-byte header verification on S3 attachments.",
      ],
      keyLearnings: [
        "Sharing Zod 4 schemas and RBAC matrices in packages/shared keeps frontend permissions and backend enforcement synchronized.",
        "Advisory-locked hash chains provide verifiable tamper detection on multi-tenant audit logs without external ledger overhead.",
      ],
      localDeploymentInstructions: [
        "Live Web App: https://worksphere-ten-jade.vercel.app",
        "git clone https://github.com/Livesh-L-28/worksphere.git && cd worksphere",
        "cp .env.example .env && npm install && npm run docker:up",
        "npm --workspace=@worksphere/backend run prisma:generate && npm --workspace=@worksphere/backend run prisma:migrate:deploy",
        "npm run dev (API: http://localhost:4000/api/v1 · SPA: http://localhost:5173)",
      ],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  const normalized = slug.toLowerCase().trim();
  return PROJECTS.find((p) => p.slug === normalized);
}

export function getAllProjectCategories(): string[] {
  return [
    "All Projects",
    "Published Packages (PyPI)",
    "LLM & RAG",
    "AI Security",
    "Reliability Engineering",
    "Machine Learning",
    "Computer Vision",
    "Developer Infrastructure",
    "Full Stack",
  ];
}
