// All portfolio content sourced from Muhammad Waqas's CV.
// Edit values here — components read from this file.

const base = (import.meta.env && import.meta.env.BASE_URL) || '/personal-portfolio/'
export const img = (name) => `${base}images/${name}`

export const profile = {
  name: 'Muhammad Waqas',
  role: 'Applied AI Engineer',
  location: 'Islamabad, Pakistan',
  email: 'raiwaqasabid@gmail.com',
  phone: '+92 309 0247947',
  whatsapp: 'https://wa.me/923090247947',
  github: 'https://github.com/Muhammadwaqas1234',
  githubHandle: 'Muhammadwaqas1234',
  linkedin: 'https://www.linkedin.com/in/muhammad-waqas-111a68212',
  instagram: 'https://www.instagram.com/rai_waqas_1/',
  instagramHandle: '@rai_waqas_1',
  instagramName: 'Rai Vikii',
  photo: img('waqas.jpg'),
  company: 'Techclomate',
  joined: 'March 2025',
  typedRoles: [
    'AI Automation Workflows',
    'Multi-Agent AI Systems',
    'AI Automation Pipelines',
    'Real-Time Voice Agents',
    'MCP-Powered AI Agents',
    'Fine-Tuned Open-Source LLMs',
    'Cost-Efficient AI on GCP',
  ],
  tagline:
    'Applied AI Engineer at Techclomate, shipping production multi-agent systems, AI agents and voice agents that automate real business workflows — fine-tuning open-source models, cutting AI inference costs, and deploying at scale on Google Cloud.',
}

export const about = {
  heading2: 'Applied AI · Multi-Agent Systems · AI Automation',
  paragraphs: [
    "I'm an AI Engineer who builds agentic AI automation for production. Since joining <strong>Techclomate</strong> in March 2025, every system I've shipped has been a multi-agent architecture — specialised agents that plan, call tools, retrieve knowledge and hand work to each other to automate complete business processes.",
    'I own the full lifecycle: agent orchestration and MCP tool integration, retrieval-augmented generation, fine-tuning open-source models on CUDA GPUs, real-time voice pipelines, and cloud deployment on GCP — with evaluation and cost control built in, so every system stays grounded, observable, reliable and affordable under real client load.',
  ],
  cards: [
    { icon: 'fa-graduation-cap', title: 'Education', main: 'MS Artificial Intelligence', sub: 'Air University, Islamabad' },
    { icon: 'fa-briefcase', title: 'Experience', main: 'Applied AI Engineer — Techclomate', sub: 'March 2025 – Present · Production multi-agent AI automation' },
  ],
}

export const skills = [
  {
    icon: 'fa-robot',
    title: 'Agentic AI & Multi-Agent',
    desc: 'Multi-agent orchestration, tool-augmented agents, agent chaining, memory-backed reasoning, structured LLM outputs.',
    tags: ['LangChain', 'LlamaIndex', 'Agent Chaining'],
  },
  {
    icon: 'fa-database',
    title: 'Retrieval-Augmented Generation',
    desc: 'Dense embeddings, semantic chunking, similarity search, Recall@K optimization, hallucination reduction.',
    tags: ['FAISS', 'Pinecone', 'ChromaDB'],
  },
  {
    icon: 'fa-brain',
    title: 'Large Language Models',
    desc: 'LLM integration, prompt engineering, output validation, retrieval-enhanced generation, grounding.',
    tags: ['OpenAI', 'Claude', 'HuggingFace'],
  },
  {
    icon: 'fa-server',
    title: 'Backend & APIs',
    desc: 'High-performance async APIs, AI microservices, Pydantic validation, error-resilient response formatting.',
    tags: ['FastAPI', 'Python', 'REST'],
  },
  {
    icon: 'fa-eye',
    title: 'ML & Computer Vision',
    desc: 'Embedding pipelines, face verification, model deployment, similarity matching at scale.',
    tags: ['TensorFlow', 'FaceNet', 'Scikit-learn'],
  },
  {
    icon: 'fa-chess-knight',
    title: 'Deep Reinforcement Learning',
    desc: 'Deep Q-Networks, Policy Gradients, Actor-Critic methods, continuous action spaces, self-play, and multi-agent RL.',
    tags: ['PyTorch', 'DQN', 'Actor-Critic'],
  },
  {
    icon: 'fa-plug',
    title: 'MCP & Tool-Using Agents',
    desc: 'Model Context Protocol servers and clients, tool calling, and agents that act across real APIs, files and business systems.',
    tags: ['MCP', 'Tool Calling', 'AI Automation'],
  },
  {
    icon: 'fa-microchip',
    title: 'Fine-Tuning & GPU Compute',
    desc: 'Fine-tuning open-source LLMs for domain tasks, CUDA-accelerated training and inference, and efficient model serving.',
    tags: ['CUDA', 'PyTorch', 'HuggingFace'],
  },
  {
    icon: 'fa-cloud',
    title: 'Cloud Deployment & AI Cost',
    desc: 'Deploying AI services on Google Cloud and cutting inference spend with model routing, caching and self-hosted models.',
    tags: ['GCP', 'FastAPI', 'Cost Optimization'],
  },
  {
    icon: 'fa-microphone-lines',
    title: 'Realtime Voice AI',
    desc: 'Streaming STT→LLM→TTS voice pipelines with sub-second turn-taking and natural barge-in.',
    tags: ['LiveKit', 'Deepgram', 'Cartesia'],
  },
]

export const projects = [
  {
    slug: 'saino',
    image: img('projects/saino.webp'),
    icon: 'fa-headset',
    badge: 'Voice + Chat Agent',
    title: 'Saino — AI Receptionist',
    desc: 'One agentic "brain" behind both voice calls and chat: books, cancels and reschedules appointments, answers service questions, relays messages to the owner, and adapts its tone to each caller\'s emotion and situation.',
    tags: ['Multi-Agent', 'Voice AI', 'Booking', 'Sentiment'],
  },
  {
    slug: 'copilot',
    image: img('projects/copilot.webp'),
    icon: 'fa-microphone-lines',
    badge: 'Voice-Controlled CRM',
    title: 'Copilot — Garage Voice Assistant',
    desc: 'Hands-free voice control for a garage management CRM — mechanics create job cards, update vehicles, check schedules and run the whole workflow by speaking, with an agent translating intent into CRM actions.',
    tags: ['Voice Agent', 'CRM Automation', 'Tool Calling'],
  },
  {
    slug: 'neo',
    image: img('projects/neo.webp'),
    icon: 'fa-images',
    badge: 'Agentic CRM',
    title: 'Neo — AI Photo Culling & Editing',
    desc: 'Agentic system inside a photography CRM that culls thousands of shots — rejecting blur, closed eyes and duplicates — then applies consistent edits, cutting hours of manual selection to minutes.',
    tags: ['Agentic AI', 'Computer Vision', 'Automation'],
  },
  {
    slug: 'clodio',
    image: img('projects/clodio.webp'),
    icon: 'fa-share-nodes',
    badge: 'MCP Automation',
    title: 'Clodio — Self-Improving Social Media AI',
    desc: 'MCP connects the platform to Claude and Codex to run customers\' social media end to end — post generation, scheduling and comment replies — with a learning loop that records every correction so a mistake never repeats.',
    tags: ['MCP', 'Claude', 'Codex', 'Self-Learning'],
  },
  {
    slug: 'numo',
    image: img('projects/numo.webp'),
    icon: 'fa-heart-pulse',
    badge: 'Health AI',
    title: 'Numo — Diet, Fitness & Health AI',
    desc: 'AI-powered nutrition and wellness platform with personalised diet guidance, fitness and health calculators, and RAG grounding in verified sources — including dedicated support for pregnancy and breastfeeding.',
    tags: ['RAG', 'FastAPI', 'Personalisation'],
  },
  {
    slug: 'scai',
    image: img('projects/scai.webp'),
    icon: 'fa-file-circle-question',
    badge: 'Agentic RAG',
    title: 'SCAI — Chat With Your PDFs',
    desc: 'Agentic RAG system that lets users ask questions across their own PDFs — the agent plans retrieval, searches semantically chunked documents, and answers with grounded, cited passages.',
    tags: ['Agentic RAG', 'Vector Search', 'Citations'],
  },
  {
    slug: 'haskh',
    image: img('projects/haskh.webp'),
    icon: 'fa-language',
    badge: 'OCR · Urdu',
    title: 'Haskh — Intelligent Urdu OCR',
    desc: 'Converts scanned PDFs and images — including complex Urdu Nastaliq script — into editable digital documents, preserving layout and structure and removing hours of manual transcription.',
    tags: ['OCR', 'Urdu Nastaliq', 'Document AI'],
  },
]

// Five most relevant credentials (shown as dark credential cards)
export const certifications = [
  {
    title: 'Deep Reinforcement Learning Hands-On',
    kind: 'Specialization · 3 courses',
    issuer: 'Packt · Coursera',
    icon: 'fa-graduation-cap',
    skills: ['DQN', 'Policy Gradients', 'Actor-Critic'],
    verifyUrl: 'https://coursera.org/verify/specialization/1PMG8C1MO3OY',
  },
  {
    title: 'Advanced Deep RL Algorithms & Applications',
    kind: 'Course certificate',
    issuer: 'Packt · Coursera',
    icon: 'fa-chess-knight',
    skills: ['Continuous control', 'Multi-agent RL'],
    verifyUrl: 'https://coursera.org/verify/VGXR5C8YJALF',
  },
  {
    title: 'Agentic AI for Developers',
    kind: 'Concepts & enterprise applications',
    issuer: 'LinkedIn Learning',
    icon: 'fa-robot',
    skills: ['AI agents', 'Agent design'],
    verifyUrl: 'https://www.linkedin.com/learning/agentic-ai-for-developers-concepts-and-application-for-enterprises',
  },
  {
    title: 'Building a RAG Solution from Scratch',
    kind: 'Course certificate',
    issuer: 'LinkedIn Learning',
    icon: 'fa-database',
    skills: ['RAG', 'Vector search'],
    verifyUrl: 'https://www.linkedin.com/learning/building-a-rag-solution-from-scratch',
  },
  {
    title: 'AI and Application Security',
    kind: 'Course certificate',
    issuer: 'LinkedIn Learning',
    icon: 'fa-shield-halved',
    skills: ['AI security', 'AppSec'],
    verifyUrl: 'https://www.linkedin.com/learning/certificates/886a6190bfe0ea8b427330623775f3ef6a4eebdd12d774f31e32f5c6b7c12581',
  },
]

// Tools & platforms shown as logo tiles in the Skills panel (logos: Simple Icons, CC0)
export const techStack = [
  { name: 'Python', use: 'Core language', logo: img('tech/python.svg') },
  { name: 'PyTorch', use: 'Deep learning', logo: img('tech/pytorch.svg') },
  { name: 'TensorFlow', use: 'ML · Vision', logo: img('tech/tensorflow.svg') },
  { name: 'Hugging Face', use: 'Open-source LLMs', logo: img('tech/huggingface.svg') },
  { name: 'NVIDIA CUDA', use: 'GPU fine-tuning', logo: img('tech/nvidia.svg') },
  { name: 'LangChain', use: 'Agent orchestration', logo: img('tech/langchain.svg') },
  { name: 'MCP', use: 'Tool integrations', logo: img('tech/modelcontextprotocol.svg') },
  { name: 'Claude', use: 'LLM · Agents', logo: img('tech/claude.svg') },
  { name: 'OpenAI', use: 'LLM · Realtime', logo: img('tech/openai.svg') },
  { name: 'LiveKit', use: 'Voice agents', logo: img('tech/livekit.svg') },
  { name: 'Vector DBs', use: 'FAISS · Pinecone', icon: 'fa-database' },
  { name: 'FastAPI', use: 'AI microservices', logo: img('tech/fastapi.svg') },
  { name: 'Pydantic', use: 'Structured outputs', logo: img('tech/pydantic.svg') },
  { name: 'Google Cloud', use: 'Deployment', logo: img('tech/googlecloud.svg') },
]

// Core expertise — the roles I'm hired for (Skills panel)
export const expertise = [
  { icon: 'fa-gears', title: 'AI Automation Engineer', desc: 'End-to-end business workflows run by AI', tools: ['n8n', 'Agents', 'APIs'] },
  { icon: 'fa-diagram-project', title: 'Agentic AI Engineer', desc: 'Multi-agent systems with MCP & tool use', tools: ['MCP', 'LangGraph', 'A2A'] },
  { icon: 'fa-headset', title: 'Voice AI Engineer', desc: 'Real-time, emotion-aware voice agents', tools: ['LiveKit', 'STT', 'TTS'] },
  { icon: 'fa-brain', title: 'LLM & RAG Engineer', desc: 'Agentic RAG and fine-tuned open models', tools: ['RAG', 'LoRA', 'CUDA'] },
  { icon: 'fa-cloud-arrow-up', title: 'LLMOps Engineer', desc: 'Deploy, evaluate & cut AI cost on GCP', tools: ['GCP', 'Evals', 'Routing'] },
]

export const services = [
  {
    icon: 'fa-robot',
    title: 'AI Agents & Workflow Automation',
    desc: 'Custom multi-agent systems that run real business processes end to end — triage, data entry, follow-ups and reporting — with humans in the loop only where it matters.',
    deliverables: ['Multi-agent design', 'Tool calling', 'Human-in-the-loop'],
    popular: true,
  },
  {
    icon: 'fa-headset',
    title: 'AI Voice Agents & Receptionists',
    desc: '24/7 voice and chat agents that answer calls, book, cancel and reschedule, handle FAQs and escalate to you — natural, sub-second and emotion-aware.',
    deliverables: ['Phone + web voice', 'Booking & CRM sync', 'Live handoff'],
  },
  {
    icon: 'fa-plug',
    title: 'MCP Servers & AI Integrations',
    desc: 'Connect Claude, ChatGPT and Codex to your CRM, databases and internal tools through the Model Context Protocol — secure, permissioned and auditable.',
    deliverables: ['Custom MCP servers', 'API & DB connectors', 'Access control'],
  },
  {
    icon: 'fa-book-open-reader',
    title: 'RAG Knowledge Assistants',
    desc: 'Private assistants that answer from your documents, policies and PDFs with citations — internal copilots and customer-facing help that stays grounded.',
    deliverables: ['Agentic RAG', 'Cited answers', 'Retrieval evals'],
  },
  {
    icon: 'fa-microchip',
    title: 'Fine-Tuned & Private LLMs',
    desc: 'Open-source models fine-tuned on your data and deployed in your own cloud — domain-accurate, private by design and cheaper per request.',
    deliverables: ['LoRA / full fine-tune', 'CUDA training', 'Self-hosted serving'],
  },
  {
    icon: 'fa-chart-line',
    title: 'LLMOps & AI Cost Optimisation',
    desc: 'Production deployment on Google Cloud with monitoring, evaluations, model routing and caching — keep quality high while cutting your LLM bill.',
    deliverables: ['GCP deployment', 'Evals & monitoring', 'Model routing'],
  },
]

export const experience = [
  {
    role: 'Applied AI Engineer',
    company: 'Techclomate',
    logo: img('techclomate-logo.svg'),
    url: 'https://www.techclomate.com/',
    period: 'March 2025 – Present',
    location: 'Islamabad, Pakistan',
    summary:
      'Building production-grade, multi-agent AI automation systems for client businesses — every engagement shipped end to end, from architecture to deployment.',
    points: [
      'Design multi-agent architectures where specialised agents plan, call tools, retrieve knowledge and hand off work to automate complete business workflows.',
      'Shipped a real-time AI voice receptionist (LiveKit, Deepgram STT, Claude, Cartesia TTS) with sub-second turn-taking and multi-tenant routing.',
      'Delivered production RAG over 100+ domain documents using semantic chunking, multi-stage reranking and strict context grounding to cut hallucinations.',
      'Built internal evaluation tooling measuring Recall@K, embedding quality and hallucination rates across FAISS, Pinecone and ChromaDB to guide architecture decisions.',
      'Integrate agents with external tools and data through the Model Context Protocol (MCP), letting a single system handle many tasks across client platforms.',
      'Fine-tune open-source LLMs on CUDA GPUs for domain-specific tasks, and serve them where they beat hosted APIs on quality or cost.',
      'Reduce AI running costs through model selection and routing, prompt and context optimisation, caching and self-hosted open-source models.',
      'Deploy and operate AI services on Google Cloud (GCP) as async FastAPI microservices with Pydantic-validated, structured LLM outputs.',
    ],
    start: '2025-03',
    // Responsibilities grouped by capability
    groups: [
      {
        icon: 'fa-diagram-project',
        title: 'Agentic & Voice AI',
        items: ['Multi-agent workflow automation', 'Real-time voice & chat receptionists', 'MCP tool & data integrations'],
      },
      {
        icon: 'fa-database',
        title: 'Retrieval & Models',
        items: ['Agentic RAG over client documents', 'RAG evaluation & benchmarking', 'Open-source LLM fine-tuning (CUDA)'],
      },
      {
        icon: 'fa-cloud',
        title: 'Platform & Cost',
        items: ['GCP deployment · FastAPI services', 'AI cost optimisation & model routing', 'Monitoring & self-improving loops'],
      },
    ],
    stack: ['LangChain', 'MCP', 'Claude', 'OpenAI', 'LiveKit', 'RAG', 'CUDA', 'GCP', 'FastAPI'],
    delivered: ['saino', 'copilot', 'neo', 'clodio', 'scai', 'haskh', 'numo'],
    // Short labels shown on the compact Experience panel (full sentences above appear as tooltips)
    highlights: [
      'Multi-agent workflow automation',
      'Real-time AI voice receptionist',
      'Production RAG over 100+ documents',
      'RAG evaluation & benchmarking suite',
      'MCP tool & data integrations',
      'Open-source LLM fine-tuning (CUDA)',
      'AI cost optimisation & model routing',
      'GCP deployment · FastAPI microservices',
    ],
    tags: ['Multi-Agent', 'AI Agents', 'Voice Agents', 'MCP', 'RAG', 'Fine-Tuning', 'CUDA', 'GCP', 'FastAPI', 'LiveKit'],
  },
]
