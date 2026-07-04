import Link from "next/link";
import { ArrowRight, Brain, Code2, Compass, Cpu, FileText, Sparkles, Target, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center w-full px-4 sm:px-6 lg:px-8 bg-[#050508]">
      {/* Hero Section */}
      <section className="relative w-full max-w-7xl pt-20 pb-16 md:pt-32 md:pb-24 flex flex-col items-center text-center">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/5 px-3 py-1 text-xs font-semibold text-indigo-400 mb-6 backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5" />
          <span>v1.0 Launch: Generate Personalized AI Learning Plans</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white max-w-4xl leading-tight">
          Master AI Engineering in{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-500 bg-clip-text text-transparent">
            30 Days
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-xl text-neutral-400 max-w-2xl leading-relaxed">
          Generate a custom, structured learning roadmap designed specifically for your career background, target skills, and daily time commitments. Complete with gap analysis and recommended capstones.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center w-full">
          <Link
            href="/generator"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-indigo-600 text-white font-semibold flex items-center justify-center gap-2 hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/25 glow-btn text-sm sm:text-base cursor-pointer"
          >
            <span>Create Your Roadmap</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/dashboard"
            className="w-full sm:w-auto px-8 py-4 rounded-xl border border-white/10 bg-neutral-900/40 text-neutral-300 font-semibold flex items-center justify-center gap-2 hover:bg-neutral-900/80 transition-colors text-sm sm:text-base cursor-pointer"
          >
            <span>View Saved Roadmaps</span>
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="w-full max-w-7xl py-16 md:py-24 border-t border-white/5">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="glass-card rounded-xl p-6 relative overflow-hidden flex flex-col justify-between">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 mb-5">
                <Brain className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Tailored Gap Analysis</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Assess your starting capability based on experience and roles to map target topics, ensuring you skip what you already know and focus on missing concepts.
              </p>
            </div>
          </div>

          <div className="glass-card rounded-xl p-6 relative overflow-hidden flex flex-col justify-between">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 mb-5">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Curated Premium Resources</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                We pull official documentation, expert video courses, articles, and book suggestions directly related to your target skill, fitting your exact daily study time.
              </p>
            </div>
          </div>

          <div className="glass-card rounded-xl p-6 relative overflow-hidden flex flex-col justify-between">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 mb-5">
                <Code2 className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Practical Capstones</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Learn by doing. Get detailed mini-project briefs complete with suggested stacks, core features, and architectural goals to build an impressive AI portfolio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Preview / Sample Roadmap Section */}
      <section className="w-full max-w-7xl py-16 md:py-24 border-t border-white/5 flex flex-col items-center">
        <div className="text-center max-w-2xl mb-12">
          <h2 className="text-3xl font-extrabold text-white">Visual, Interactive Learning Paths</h2>
          <p className="text-neutral-400 mt-3 text-sm sm:text-base">
            Here is a sneak peek of what a generated 30-day schedule looks like. Track your progress with checkboxes, export plans to PDF, or share links.
          </p>
        </div>

        <div className="w-full max-w-4xl rounded-xl border border-white/15 bg-neutral-900/40 p-6 glass-panel relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-400">Sample Output</span>
              <h3 className="text-lg font-bold text-white mt-1">30-Day Retrieval-Augmented Generation (RAG) Path</h3>
            </div>
            <span className="inline-flex items-center rounded-full border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-400">
              Advanced Level
            </span>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-neutral-950/60 border border-white/5 space-y-3">
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span className="font-bold text-white uppercase tracking-wider">Week 1: Document Parsing & Embeddings</span>
                <span className="text-indigo-400 font-semibold">Day 1 - 7</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-xs text-neutral-300">
                  <div className="h-4 w-4 rounded border border-neutral-700 bg-neutral-900 flex items-center justify-center text-[10px] text-white">✓</div>
                  <span className="line-through text-neutral-500">Master document chunking strategies (Recursive, Semantic)</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-neutral-300">
                  <div className="h-4 w-4 rounded border border-neutral-700 bg-neutral-900" />
                  <span>Build vector search index using ChromaDB and SentenceTransformers</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-neutral-300">
                  <div className="h-4 w-4 rounded border border-neutral-700 bg-neutral-900" />
                  <span>Curated: Read &quot;Pinecone Guide to Chunking Strategies&quot; (Documentation)</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-neutral-950/20 border border-white/5 border-dashed space-y-3 opacity-60">
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span className="font-bold uppercase tracking-wider text-neutral-300">Week 2: Advanced Vector Queries & Reranking</span>
                <span>Day 8 - 14</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-center border-t border-white/5 pt-6">
            <Link
              href="/generator"
              className="px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors duration-200"
            >
              Generate Your Own Plan
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full max-w-7xl py-16 md:py-24 border-t border-white/5 text-center relative overflow-hidden rounded-2xl mb-16 bg-gradient-to-b from-indigo-950/20 to-transparent border-x border-b">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-indigo-600/10 rounded-full blur-[80px] pointer-events-none" />
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Ready to upgrade your skillset?</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-neutral-400">
          Build a solid portfolio, understand missing concepts, and start building production-ready AI tools today.
        </p>
        <div className="mt-8 flex justify-center">
          <Link
            href="/generator"
            className="px-8 py-3.5 rounded-xl bg-indigo-600 text-white font-semibold flex items-center justify-center gap-2 hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/25 glow-btn text-sm cursor-pointer"
          >
            <span>Get Started Now</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
