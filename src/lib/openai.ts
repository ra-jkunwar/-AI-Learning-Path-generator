import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY;

export const openai = apiKey ? new OpenAI({ apiKey }) : null;

export interface RoadmapData {
  title: string;
  skillGapAnalysis: {
    currentLevel: string;
    targetLevel: string;
    missingConcepts: string[];
  };
  weeks: {
    weekNumber: number;
    topics: string[];
    resources: {
      title: string;
      url: string;
      type: "article" | "video" | "course" | "documentation" | "book";
    }[];
    practiceTasks: string[];
  }[];
  projectRecommendation: {
    title: string;
    description: string;
    techStack: string[];
    keyFeatures: string[];
  };
  readinessScore: "Beginner" | "Intermediate" | "Advanced";
}

export async function generateRoadmap(params: {
  role: string;
  experience: string;
  skill: string;
  timeCommitment: string;
  goal: string;
}): Promise<RoadmapData> {
  if (!openai) {
    console.warn("OPENAI_API_KEY is not defined. Using mock data generation.");
    return generateMockRoadmap(params);
  }

  const prompt = `
Generate a highly personalized 30-day AI learning roadmap for the following user profile:
- Current Role: ${params.role}
- Years of Experience: ${params.experience}
- Target AI Skill: ${params.skill}
- Daily Time Commitment: ${params.timeCommitment}
- Goal: ${params.goal}

Structure the weekly topics, resources, and practice tasks carefully so they fit into the daily time commitment of ${params.timeCommitment}.
Suggest a relevant mini project that fits the user's role and target skill, using realistic, high-quality, free resources (e.g., official docs, popular blogs, YouTube courses, huggingface, github).
`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a world-class AI Learning Path Architect. You design realistic, actionable, 30-day learning roadmaps that help developers and tech professionals bridge their skill gaps. Provide high-quality content.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "roadmap_generator",
          strict: true,
          schema: {
            type: "object",
            properties: {
              title: { type: "string" },
              skillGapAnalysis: {
                type: "object",
                properties: {
                  currentLevel: { type: "string" },
                  targetLevel: { type: "string" },
                  missingConcepts: {
                    type: "array",
                    items: { type: "string" },
                  },
                },
                required: ["currentLevel", "targetLevel", "missingConcepts"],
                additionalProperties: false,
              },
              weeks: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    weekNumber: { type: "number" },
                    topics: {
                      type: "array",
                      items: { type: "string" },
                    },
                    resources: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          title: { type: "string" },
                          url: { type: "string" },
                          type: {
                            type: "string",
                            enum: ["article", "video", "course", "documentation", "book"],
                          },
                        },
                        required: ["title", "url", "type"],
                        additionalProperties: false,
                      },
                    },
                    practiceTasks: {
                      type: "array",
                      items: { type: "string" },
                    },
                  },
                  required: ["weekNumber", "topics", "resources", "practiceTasks"],
                  additionalProperties: false,
                },
              },
              projectRecommendation: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  description: { type: "string" },
                  techStack: {
                    type: "array",
                    items: { type: "string" },
                  },
                  keyFeatures: {
                    type: "array",
                    items: { type: "string" },
                  },
                },
                required: ["title", "description", "techStack", "keyFeatures"],
                additionalProperties: false,
              },
              readinessScore: {
                type: "string",
                enum: ["Beginner", "Intermediate", "Advanced"],
              },
            },
            required: ["title", "skillGapAnalysis", "weeks", "projectRecommendation", "readinessScore"],
            additionalProperties: false,
          },
        },
      },
      temperature: 0.7,
    });

    const parsedData = JSON.parse(response.choices[0].message.content || "{}");
    return parsedData as RoadmapData;
  } catch (error) {
    console.error("OpenAI generation failed:", error);
    throw new Error("Failed to generate learning roadmap. Please try again later.");
  }
}

function generateMockRoadmap(params: {
  role: string;
  experience: string;
  skill: string;
  timeCommitment: string;
  goal: string;
}): RoadmapData {
  const currentLvl = params.experience === "0-1" ? "Beginner" : params.experience === "1-3" ? "Lower Intermediate" : "Intermediate";
  const targetLvl = "Advanced " + params.skill;

  // Let's create realistic resource links based on skill
  const skillTopics: Record<string, {
    missing: string[];
    weeks: { topics: string[]; resources: { title: string; url: string; type: any }[]; tasks: string[] }[];
    project: { title: string; desc: string; stack: string[]; features: string[] };
    score: "Beginner" | "Intermediate" | "Advanced";
  }> = {
    "Prompt Engineering": {
      missing: ["Few-shot learning", "Chain of Thought (CoT)", "System Instructions", "Prompt injection mitigation"],
      weeks: [
        {
          topics: ["Fundamentals of Prompts", "Zero-shot vs Few-shot", "Instruction Tuning"],
          resources: [
            { title: "Prompt Engineering Guide by DAIR.AI", url: "https://www.promptingguide.ai/", type: "documentation" },
            { title: "ChatGPT Prompt Engineering for Developers (DeepLearning.AI)", url: "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/", type: "course" }
          ],
          tasks: ["Write structured prompts to extract JSON data from text", "Build few-shot examples for sentiment analysis"]
        },
        {
          topics: ["Advanced Techniques", "Chain-of-Thought (CoT)", "ReAct Framework"],
          resources: [
            { title: "Chain-of-Thought Prompting (Google AI)", url: "https://arxiv.org/abs/2201.11903", type: "article" },
            { title: "Prompting Guide: Advanced Techniques", url: "https://www.promptingguide.ai/techniques", type: "documentation" }
          ],
          tasks: ["Implement reasoning paths for complex word problems", "Create a structured prompt for recursive summarization"]
        },
        {
          topics: ["Security and Robustness", "Prompt Injection", "Jailbreaking Defenses"],
          resources: [
            { title: "OWASP Top 10 for LLMs: Prompt Injection", url: "https://llmtop10.org/", type: "documentation" }
          ],
          tasks: ["Design defense wrapper prompts to inspect user input", "Test safety boundaries on a local model"]
        },
        {
          topics: ["Evaluation and Optimization", "Prompt Templating", "Automated Evaluation"],
          resources: [
            { title: "LangSmith Prompt Playground", url: "https://docs.smith.langchain.com/", type: "documentation" }
          ],
          tasks: ["Run a grid search of prompts to maximize validation accuracy", "Create a prompt testing suite using Python"]
        }
      ],
      project: {
        title: "Prompt Optimizer Studio",
        desc: "A web application that takes basic prompts and automatically enhances them using advanced patterns like Chain-of-Thought and few-shot examples.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel SDK"],
        features: ["Interactive prompt comparative testing", "Automatic pattern suggestions", "Cost & latency estimator"]
      },
      score: "Intermediate"
    },
    "RAG": {
      missing: ["Vector databases", "Chunking strategies", "Semantic search vs Keyword search", "Reranking models"],
      weeks: [
        {
          topics: ["RAG Architecture Overview", "Document Chunking Strategies", "Embeddings Generation"],
          resources: [
            { title: "Introduction to RAG (Pinecone)", url: "https://www.pinecone.io/learn/retrieval-augmented-generation/", type: "documentation" },
            { title: "DeepLearning.AI: LangChain for LLM Application Development", url: "https://www.deeplearning.ai/short-courses/langchain-for-llm-application-development/", type: "course" }
          ],
          tasks: ["Write a custom text chunker with overlap settings", "Generate and save embeddings using HuggingFace models"]
        },
        {
          topics: ["Vector Databases & Retrieval", "Metadata Filtering", "Semantic Search"],
          resources: [
            { title: "Chroma DB Documentation", url: "https://docs.trychroma.com/", type: "documentation" },
            { title: "Vector Databases Explained (YouTube)", url: "https://www.youtube.com/watch?v=klTvEwg3Xj4", type: "video" }
          ],
          tasks: ["Query vector stores with filter queries", "Compare cosine similarity vs dot product retrieval"]
        },
        {
          topics: ["Advanced Retrieval", "Reranking with Cohere/SentenceTransformers", "Query Expansion"],
          resources: [
            { title: "Retrieval-Augmented Generation (RAG) Evaluation (Ragas)", url: "https://docs.ragas.io/", type: "documentation" }
          ],
          tasks: ["Integrate a Cross-Encoder reranker into your pipeline", "Implement hypothetical document embeddings (HyDE)"]
        },
        {
          topics: ["Evaluation & Productionization", "RAG Triad", "Caching Strategies"],
          resources: [
            { title: "Evaluating RAG Pipelines (LlamaIndex)", url: "https://docs.llamaindex.ai/en/stable/module_guides/evaluating/evaluating.html", type: "documentation" }
          ],
          tasks: ["Evaluate faithfulness and answer relevance on 50 test questions", "Configure Redis cache for semantic caching"]
        }
      ],
      project: {
        title: "Enterprise Knowledge Base Chatbot",
        desc: "A production-grade RAG chatbot that crawls local PDF manuals and provides fully cited answers using vector databases and a reranking pipeline.",
        stack: ["Next.js", "ChromaDB / Pinecone", "LangChain", "OpenAI / Gemini"],
        features: ["PDF ingestion and parser dashboard", "Cited sources display", "Answer confidence metrics"]
      },
      score: "Advanced"
    },
    "AI Agents": {
      missing: ["Agent reasoning loops", "Tool call routing", "Multi-agent systems", "Stateful persistence"],
      weeks: [
        {
          topics: ["Introduction to Agents", "ReAct Loop Architecture", "Single Agent Tool Calling"],
          resources: [
            { title: "LLM Powered Autonomous Agents (Lil'Log)", url: "https://lilianweng.github.io/posts/2023-06-23-agent/", type: "article" },
            { title: "LangGraph Academy Course", url: "https://academy.langchain.com/", type: "course" }
          ],
          tasks: ["Create a command-line agent with calculator tools", "Implement manual routing for custom function calling"]
        },
        {
          topics: ["Stateful Agentic Frameworks", "Graph Nodes and Edges", "Short-term Memory Storage"],
          resources: [
            { title: "LangGraph Documentation", url: "https://langchain-ai.github.io/langgraph/", type: "documentation" }
          ],
          tasks: ["Build a multi-turn chat agent that remembers search history", "Implement human-in-the-loop validation step"]
        },
        {
          topics: ["Multi-Agent Orchestration", "Supervisor Router Pattern", "Hierarchical Agent Teams"],
          resources: [
            { title: "CrewAI Multi-Agent Systems", url: "https://docs.crewai.com/", type: "documentation" }
          ],
          tasks: ["Build a team of 3 agents (Researcher, Writer, Editor) to draft a report", "Establish communication protocols between agents"]
        },
        {
          topics: ["Agent Monitoring & Optimization", "Telemetry & Logging", "Rate-limit handling"],
          resources: [
            { title: "LangSmith Telemetry", url: "https://smith.langchain.com/", type: "documentation" }
          ],
          tasks: ["Integrate LangSmith to audit agent reasoning traces", "Implement exponential backoff retry for agent API rate limits"]
        }
      ],
      project: {
        title: "Autonomous Market Research Agent",
        desc: "An AI agent team that crawls the web, aggregates competitor information, and compiles a comprehensive PDF analysis report on any product.",
        stack: ["Python", "CrewAI / LangGraph", "Tavily Search API", "Next.js UI"],
        features: ["Real-time execution log visualization", "Editable agent tasks", "PDF generation download"]
      },
      score: "Advanced"
    }
  };

  // Fallback to RAG if skill isn't in predefined topics
  const selectedSkill = skillTopics[params.skill] || {
    missing: ["Embeddings", "LLM APIs", "Structured JSON parsing", "Vector search index"],
    weeks: [
      {
        topics: [`Introduction to ${params.skill}`, "Core Concepts & Architecture"],
        resources: [
          { title: `${params.skill} Fundamentals (GitHub Guide)`, url: "https://github.com", type: "documentation" }
        ],
        tasks: ["Set up local development environment", "Write simple scripts executing foundational API calls"]
      },
      {
        topics: ["Advanced Implementation Techniques", "API Integration"],
        resources: [
          { title: `Advanced ${params.skill} (Medium Article)`, url: "https://medium.com", type: "article" }
        ],
        tasks: ["Build intermediate-level pipelines linking components", "Add error-handling and fallback triggers"]
      },
      {
        topics: ["Security and Rate Limiting", "Best Practices"],
        resources: [
          { title: "AI Application Security Guidelines", url: "https://owasp.org", type: "documentation" }
        ],
        tasks: ["Implement token counters", "Create defensive input validators"]
      },
      {
        topics: ["Performance Optimization & Project Deployment"],
        resources: [
          { title: "Vercel / Cloudflare Deployment Recipes", url: "https://vercel.com/docs", type: "documentation" }
        ],
        tasks: ["Deploy final application", "Measure response latency and optimize prompt structure"]
      }
    ],
    project: {
      title: `${params.skill} Showcase App`,
      desc: `A functional project displaying advanced techniques in ${params.skill} integrated within a modern Next.js client interface.`,
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
      features: ["Interactive playground UI", "Detailed logging monitor", "Exportable diagnostic records"]
    },
    score: "Intermediate"
  };

  // Build weeks array
  const weeks = selectedSkill.weeks.map((w, idx) => ({
    weekNumber: idx + 1,
    topics: w.topics,
    resources: w.resources,
    practiceTasks: w.tasks
  }));

  return {
    title: `30-Day ${params.skill} learning path for ${params.role}`,
    skillGapAnalysis: {
      currentLevel: currentLvl,
      targetLevel: targetLvl,
      missingConcepts: selectedSkill.missing
    },
    weeks,
    projectRecommendation: {
      title: selectedSkill.project.title,
      description: selectedSkill.project.desc,
      techStack: selectedSkill.project.stack,
      keyFeatures: selectedSkill.project.features,
    },
    readinessScore: selectedSkill.score
  };
}
