import type { SkillTemp } from "#lib";

export const SKILL_AI_DEVBG: SkillTemp = {
    name: "Software Development Background",
    details: `Strong foundation with concepts applicable to both Software and AI engineering. For example:
    - Version-control (Git)
    - SDLC / ADLC workflows (Agile, prototyping, testing, and production rollout)
    - CI/CD (GitHub Actions, Cloudflare Workers)
    - APIs (RESTful, gRPC, FastAPI)
    - Programming & Scripting languages (Python, TypeScript, and SQL)
    - Containerized deployments with Docker`,
    meta: { 
        iconkey: "softwaredes", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "git", "sdlc", "github", "cloudflare", "python", "typescript", "docker" ], 
        links: []
    }
};
export const SKILL_ML_FRAMEWORKS: SkillTemp = {
    name: "Data & AI/ML Frameworks",
    details: "Experience building applications using popular Python libraries such as TensorFlow, PyTorch, scikit-learn, NumPy, Pandas, and Pydantic.",
    meta: { 
        iconkey: "aiFramework", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "tensorflow", "pytorch", "scikitlearn", "numpy", "pandas", "pydantic" ], 
        links: []
    }
};
export const SKILL_AI_PLATFORMS: SkillTemp = {
    name: "AI & Cloud Platform Integration",
    details: `Experience identifying and implementing strategies for deploying AI solutions (ex. automating workflows, augmenting research, building knowledge bases, etc.) using the tools, APIs and SDKs from AI and Cloud platform providers such as:
    - Anthropic (Claude, Claude Code, Claude Cowork, Anthropic API, Claude Agent SDK)
    - OpenAI (GPT, Codex)
    - Google/GCP (Gemini, Gemma, Gemini Enterprise Agent Platform/VertexAI)
    - Microsoft Azure (Foundry, Copilot Studio, Agent Framework/Semantic Kernel)
    - AWS (SageMaker, Bedrock)`,
    meta: { 
        iconkey: "aiLab", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "claude", "claudecode", "openai", "codex", "gemini", "gemma", "gcp", "azure", "msfoundry", "mscopilotstudio", "msagentfw", "aws", "awsbedrock", "awssagemaker" ], 
        links: []
    }
};
export const SKILL_AI_MODELS: SkillTemp = {
    name: "Model Evaluation & Selection",
    details: "Experience evaluating the properties of large language models (LLMs) such as their format (i.e. GGUF, ONNX), parameter count, quantization level and method, etc. Experience deploying local / self-hosted ('On-Prem') AI systems using open-source models from platforms such as HuggingFace and Models.Dev, and tools such as Ollama and LMStudio.",
    meta: { 
        iconkey: "aiNeuralnet", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "gguf", "onnx", "huggingface", "modelsdev", "ollama", "lmstudio"], 
        links: []
    }
};
export const SKILL_AI_SYSTEMS: SkillTemp = {
    name: "Context Engineering & RAG Systems",
    details: "Experience building systems that generate quality structured outputs reliably, through strong prompt engineering foundations, extended by model context window management (i.e. context engineering), and incorporating semantic/hybrid search engines (e.g. Elasticsearch) along with retrieval optimized data structures, such as document and vector databases (e.g. Redis, PgVector, Pinecone, Weaviate, etc.) to ground LLM outputs in proprietary data.",
    meta: { 
        iconkey: "aiRAG", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "redis", "pgvector", "pinecone", "weaviate" ], 
        links: []
    }
};
export const SKILL_AI_AGENTS: SkillTemp = {
    name: "Agent Harnesses, Frameworks, & Orchestration",
    details: "Experience configuring model interchangeability, multi-model routing, function/tool calling via MCP, persistent agent memory, skill learning/development, state management, and more, to build single and multi-agent systems (using A2A protocol) with agent frameworks (e.g. LangChain, LangGraph) and popular agent harnesses such as Microsoft/GitHub Copilot, Codex, Claude Code, and Google Antigravity, in addition to many open source tools such as Hermes Agent, Pi Agent, OpenCode, n8n, and others.",
    meta: { 
        iconkey: "aiHarness", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "a2a", "acp", "mcp", "langchain", "langgraph", "githubcopilot", "codex", "claudecode", "antigravity", "hermesagent", "piagent", "opencode", "n8n" ], 
        links: []
    }
};
export const SKILL_AI_SECURITY: SkillTemp = {
    name: "Safety, Governance & Monitoring",
    details: "Experience building systems that prioritize safety by including inherent guardrails for preventing undesired behavior and interactions from occurring (e.g. Sandboxing, PII redaction/exclusion, prompt injection defense), ensuring observability through 'human-in-the-loop' controls, and providing clear mechanisms for quickly reversing unintentional actions or results (e.g. maintaining audit trails and backups).",
    meta: { 
        iconkey: "aiModelformat", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};

export const AIENGR_SKILLS: SkillTemp[] = [
    SKILL_AI_DEVBG,
    SKILL_ML_FRAMEWORKS,
    SKILL_AI_PLATFORMS,
    SKILL_AI_MODELS,
    SKILL_AI_SYSTEMS,
    SKILL_AI_AGENTS,
    SKILL_AI_SECURITY
];