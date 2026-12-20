// Interview topics: the concepts in the assignment's knowledge base.
// The server picks a random topic for each question, so every interview covers new ground.

const IBM = "IBM Technology video";
const KARPATHY = "Karpathy: Deep Dive into LLMs like ChatGPT";
const ANTHROPIC = "Anthropic Academy: AI Capabilities and Limitations";

export const TOPICS = [
  // IBM Technology videos
  { concept: "How large language models work", source: `${IBM} "How Large Language Models Work"` },
  { concept: "AI vs machine learning vs deep learning vs generative AI", source: `${IBM} "AI, Machine Learning, Deep Learning and Generative AI Explained"` },
  { concept: "Transformers and the attention mechanism", source: `${IBM} "What are Transformers?"` },
  { concept: "Context windows", source: `${IBM} "What is a Context Window? Unlocking LLM Secrets"` },
  { concept: "Hallucinations", source: `${IBM} "Why Large Language Models Hallucinate"` },
  { concept: "Probabilistic vs deterministic outcomes (AI agents vs business rules)", source: `${IBM} "AI Agents vs Business Rules: Which Should Make Decisions?"` },
  { concept: "Embeddings", source: `${IBM} "What are Word Embeddings?"` },
  { concept: "Vector databases", source: `${IBM} "What is a Vector Database?"` },
  { concept: "Retrieval-augmented generation (RAG)", source: `${IBM} "What is Retrieval-Augmented Generation?"` },
  { concept: "Prompt engineering vs context engineering", source: `${IBM} "Context Engineering vs. Prompt Engineering"` },
  { concept: "Tool calling", source: `${IBM} "What is Tool Calling? Connecting LLMs to Your Data"` },
  { concept: "MCP vs APIs", source: `${IBM} "MCP vs API: Simplifying AI Agent Integration with External Data"` },
  { concept: "AI agents", source: `${IBM} "What are AI Agents?"` },
  { concept: "AI agents in real-world business workflows", source: `${IBM} "Building AI Agents for Real-World Problems & Workflows"` },
  { concept: "Agent skills", source: `${IBM} "What AI Agent Skills Are and How They Work"` },
  { concept: "Memory in AI agents", source: `${IBM} "The Four Types of Memory Every AI Agent Needs"` },
  { concept: "Reasoning models", source: `${IBM} "What Are Large Reasoning Models?"` },
  { concept: "The AI stack (complete AI systems)", source: `${IBM} "What Is an AI Stack?"` },
  { concept: "Prompt injection", source: `${IBM} "What Is a Prompt Injection Attack?"` },
  { concept: "LLM benchmarks", source: `${IBM} "What are Large Language Model Benchmarks?"` },
  { concept: "Evaluating AI outputs with LLM as a judge", source: `${IBM} "LLM as a Judge: Scaling AI Evaluation Strategies"` },
  { concept: "Explainable AI", source: `${IBM} "What is Explainable AI?"` },
  { concept: "Synthetic data", source: `${IBM} "What is Synthetic Data?"` },
  { concept: "Selecting the right AI use case for a business", source: `${IBM} "Select the right AI use case for your business"` },

  // Karpathy's video
  { concept: "Pretraining data and tokenization", source: KARPATHY },
  { concept: "Base models vs assistant models (pretraining vs post-training)", source: KARPATHY },
  { concept: "Supervised fine-tuning and reinforcement learning, including RLHF", source: KARPATHY },
  { concept: "Knowledge stored in model parameters vs information in the context window", source: KARPATHY },
  { concept: "Why models need tokens to think, and why they struggle with tasks like counting and spelling", source: KARPATHY },

  // Anthropic Academy course
  { concept: "Next-token prediction", source: ANTHROPIC },
  { concept: "How AI models get their character", source: ANTHROPIC },
  { concept: "Model knowledge: what a model knows and where its knowledge comes from", source: ANTHROPIC },
  { concept: "Working memory", source: ANTHROPIC },
  { concept: "Steerability", source: ANTHROPIC },
  { concept: "When model properties collide (trade-offs between capabilities and limitations)", source: ANTHROPIC },
];
