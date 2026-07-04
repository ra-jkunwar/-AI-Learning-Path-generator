"use client";

import { useState, useEffect } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  ExternalLink,
  Code2,
  Video,
  Bookmark,
  Layers,
  Sparkles,
  Trophy,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Resource {
  title: string;
  url: string;
  type: "article" | "video" | "course" | "documentation" | "book";
}

interface Week {
  weekNumber: number;
  topics: string[];
  resources: Resource[];
  practiceTasks: string[];
}

interface RoadmapViewerProps {
  roadmap: {
    id: string;
    title: string;
    role: string;
    experience: string;
    skill: string;
    timeCommitment: string;
    goal: string;
    readinessScore: string;
    gapAnalysis: {
      currentLevel: string;
      targetLevel: string;
      missingConcepts: string[];
    };
    weeks: Week[];
    project: {
      title: string;
      description: string;
      techStack: string[];
      keyFeatures: string[];
    };
  };
}

export default function RoadmapViewer({ roadmap }: RoadmapViewerProps) {
  const [activeWeek, setActiveWeek] = useState<number>(1);
  const [progress, setProgress] = useState<Record<string, boolean>>({});

  // Load progress from localStorage on mount
  useEffect(() => {
    const savedProgress = localStorage.getItem(`progress-${roadmap.id}`);
    if (savedProgress) {
      try {
        setProgress(JSON.parse(savedProgress));
      } catch (e) {
        console.error("Failed to parse progress from localStorage", e);
      }
    }
  }, [roadmap.id]);

  // Save progress to localStorage on change
  const toggleItem = (key: string) => {
    const newProgress = { ...progress, [key]: !progress[key] };
    setProgress(newProgress);
    localStorage.setItem(`progress-${roadmap.id}`, JSON.stringify(newProgress));
  };

  // Helper to get total checkable items and completed items
  const getProgressStats = () => {
    let total = 0;
    let completed = 0;

    roadmap.weeks.forEach((week) => {
      // Topics
      week.topics.forEach((_, tIdx) => {
        const key = `w${week.weekNumber}-t-${tIdx}`;
        total++;
        if (progress[key]) completed++;
      });
      // Resources
      week.resources.forEach((_, rIdx) => {
        const key = `w${week.weekNumber}-r-${rIdx}`;
        total++;
        if (progress[key]) completed++;
      });
      // Practice Tasks
      week.practiceTasks.forEach((_, pIdx) => {
        const key = `w${week.weekNumber}-p-${pIdx}`;
        total++;
        if (progress[key]) completed++;
      });
    });

    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, percentage };
  };

  const { total, completed, percentage } = getProgressStats();

  const getResourceIcon = (type: string) => {
    switch (type) {
      case "video":
        return <Video className="h-4 w-4 text-rose-400" />;
      case "course":
        return <Trophy className="h-4 w-4 text-amber-400" />;
      case "documentation":
        return <Code2 className="h-4 w-4 text-emerald-400" />;
      case "book":
        return <BookOpen className="h-4 w-4 text-indigo-400" />;
      default:
        return <FileText className="h-4 w-4 text-neutral-400" />;
    }
  };

  const getReadinessBadge = (score: string) => {
    switch (score) {
      case "Beginner":
        return "from-emerald-500/20 to-emerald-500/5 text-emerald-400 border-emerald-500/20";
      case "Intermediate":
        return "from-amber-500/20 to-amber-500/5 text-amber-400 border-amber-500/20";
      case "Advanced":
        return "from-indigo-500/20 to-indigo-500/5 text-indigo-400 border-indigo-500/20";
      default:
        return "from-neutral-500/20 to-neutral-500/5 text-neutral-400 border-neutral-500/20";
    }
  };

  return (
    <div className="space-y-8 animate-fade-in print:text-black">
      {/* Overview Block */}
      <div className="rounded-xl border border-white/5 bg-neutral-900/40 p-6 glass-panel relative overflow-hidden">
        <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-indigo-600/10 blur-3xl" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              {roadmap.title}
            </h2>
            <p className="text-neutral-400 text-sm mt-1.5 max-w-2xl">
              A highly tailored 30-day journey mapped for a{" "}
              <span className="text-indigo-400 font-medium">{roadmap.role}</span> with{" "}
              <span className="text-indigo-400 font-medium">{roadmap.experience} years</span> of background.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
            <span className="text-xs font-semibold uppercase text-neutral-500 tracking-wider">
              Readiness Target
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-bold bg-gradient-to-r shadow-lg",
                getReadinessBadge(roadmap.readinessScore)
              )}
            >
              <Sparkles className="h-4 w-4 shrink-0" />
              {roadmap.readinessScore} Level
            </span>
          </div>
        </div>

        {/* Progress Visualization */}
        <div className="mt-8 border-t border-white/5 pt-6">
          <div className="flex justify-between items-center text-sm mb-2">
            <span className="text-neutral-400 font-medium flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-indigo-400" />
              Roadmap Progress
            </span>
            <span className="text-white font-bold">{percentage}% Complete ({completed}/{total} items)</span>
          </div>
          <div className="h-2.5 w-full bg-neutral-950 rounded-full overflow-hidden border border-white/5 p-0.5">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 rounded-full transition-all duration-500 shadow-glow"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Skill Gap Analysis */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-white/5 bg-neutral-900/30 p-6 glass-panel flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2 mb-4">
              <Layers className="h-4 w-4 text-indigo-400" />
              Skill Gap Assessment
            </h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs text-neutral-400 mb-1">
                  <span>Current Level</span>
                  <span className="text-neutral-300 font-semibold">{roadmap.gapAnalysis.currentLevel}</span>
                </div>
                <div className="h-2 bg-neutral-950 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-neutral-700 rounded-full" 
                    style={{ width: roadmap.gapAnalysis.currentLevel.toLowerCase().includes("beginner") ? "33%" : roadmap.gapAnalysis.currentLevel.toLowerCase().includes("intermediate") ? "66%" : "100%" }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-neutral-400 mb-1">
                  <span>Target Level</span>
                  <span className="text-indigo-400 font-semibold">{roadmap.gapAnalysis.targetLevel}</span>
                </div>
                <div className="h-2 bg-neutral-950 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full shadow-glow" style={{ width: "95%" }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-white/5 bg-neutral-900/30 p-6 glass-panel">
          <h3 className="text-base font-bold text-white flex items-center gap-2 mb-3">
            <Bookmark className="h-4 w-4 text-indigo-400" />
            Core Missing Concepts
          </h3>
          <div className="flex flex-wrap gap-2">
            {roadmap.gapAnalysis.missingConcepts.map((concept, idx) => (
              <span
                key={idx}
                className="inline-flex items-center rounded-md bg-neutral-950 border border-white/5 px-2.5 py-1.5 text-xs font-semibold text-neutral-300"
              >
                {concept}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 30-Day Weekly Schedule (Tabs & Detailed Accordion) */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-white">30-Day Learning Schedule</h3>
        
        {/* Week Selector Tabs */}
        <div className="flex border-b border-white/5 p-1 bg-neutral-950 rounded-lg no-print">
          {roadmap.weeks.map((week) => (
            <button
              key={week.weekNumber}
              onClick={() => setActiveWeek(week.weekNumber)}
              className={cn(
                "flex-1 py-2 text-center text-sm font-semibold rounded-md transition-all duration-200",
                activeWeek === week.weekNumber
                  ? "bg-neutral-900 text-indigo-400 border border-white/5 shadow-md"
                  : "text-neutral-400 hover:text-neutral-200"
              )}
            >
              Week {week.weekNumber}
            </button>
          ))}
        </div>

        {/* Selected Week Content */}
        {roadmap.weeks.map((week) => {
          if (week.weekNumber !== activeWeek) return null;

          return (
            <div
              key={week.weekNumber}
              className="rounded-xl border border-white/5 bg-neutral-900/40 p-6 space-y-6 glass-panel transition-all duration-300"
            >
              {/* Topics section */}
              <div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
                  Core Topics to Master
                </h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {week.topics.map((topic, tIdx) => {
                    const key = `w${week.weekNumber}-t-${tIdx}`;
                    return (
                      <button
                        key={tIdx}
                        onClick={() => toggleItem(key)}
                        className={cn(
                          "flex items-start gap-3 p-3 rounded-lg border text-left text-sm font-medium transition-all duration-200",
                          progress[key]
                            ? "bg-indigo-600/5 border-indigo-500/30 text-neutral-400"
                            : "bg-neutral-950/40 border-white/5 text-neutral-200 hover:border-neutral-800"
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={!!progress[key]}
                          onChange={() => {}} // Controlled by wrapper button
                          className="h-4 w-4 mt-0.5 rounded border-neutral-700 bg-neutral-900 text-indigo-600 focus:ring-indigo-600 focus:ring-offset-neutral-900"
                        />
                        <span className={cn(progress[key] && "line-through")}>
                          {topic}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Resources section */}
              <div className="border-t border-white/5 pt-6">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
                  Curated Learning Resources
                </h4>
                <div className="space-y-2">
                  {week.resources.map((resource, rIdx) => {
                    const key = `w${week.weekNumber}-r-${rIdx}`;
                    return (
                      <div
                        key={rIdx}
                        className={cn(
                          "flex items-center justify-between p-3 rounded-lg border text-sm font-medium transition-all duration-200",
                          progress[key]
                            ? "bg-indigo-600/5 border-indigo-500/30 text-neutral-400"
                            : "bg-neutral-950/40 border-white/5 text-neutral-200 hover:border-neutral-800"
                        )}
                      >
                        <button
                          onClick={() => toggleItem(key)}
                          className="flex items-center gap-3 text-left"
                        >
                          <input
                            type="checkbox"
                            checked={!!progress[key]}
                            onChange={() => {}} // Handled by button
                            className="h-4 w-4 rounded border-neutral-700 bg-neutral-900 text-indigo-600 focus:ring-indigo-600 focus:ring-offset-neutral-900"
                          />
                          <div className="flex items-center gap-2">
                            {getResourceIcon(resource.type)}
                            <span className={cn("font-medium", progress[key] && "line-through")}>
                              {resource.title}
                            </span>
                          </div>
                        </button>
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 font-semibold underline underline-offset-4 cursor-pointer no-print shrink-0"
                        >
                          <span>Open</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Practice Tasks section */}
              <div className="border-t border-white/5 pt-6">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
                  Hands-on Exercises
                </h4>
                <div className="space-y-2">
                  {week.practiceTasks.map((task, pIdx) => {
                    const key = `w${week.weekNumber}-p-${pIdx}`;
                    return (
                      <button
                        key={pIdx}
                        onClick={() => toggleItem(key)}
                        className={cn(
                          "w-full flex items-start gap-3 p-3 rounded-lg border text-left text-sm font-medium transition-all duration-200",
                          progress[key]
                            ? "bg-indigo-600/5 border-indigo-500/30 text-neutral-400"
                            : "bg-neutral-950/40 border-white/5 text-neutral-200 hover:border-neutral-800"
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={!!progress[key]}
                          onChange={() => {}} // Controlled by button
                          className="h-4 w-4 mt-0.5 rounded border-neutral-700 bg-neutral-900 text-indigo-600 focus:ring-indigo-600 focus:ring-offset-neutral-900"
                        />
                        <span className={cn(progress[key] && "line-through")}>
                          {task}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Capstone Mini Project */}
      <div className="rounded-xl border border-indigo-500/10 bg-indigo-950/5 p-6 glass-panel relative overflow-hidden">
        <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-indigo-500/5 blur-3xl" />
        <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-3">
          <Code2 className="h-5 w-5 text-indigo-400" />
          Recommended Capstone Project
        </h3>

        <div className="space-y-4">
          <div>
            <h4 className="text-base font-bold text-indigo-400">{roadmap.project.title}</h4>
            <p className="text-neutral-300 text-sm mt-1">{roadmap.project.description}</p>
          </div>

          <div>
            <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider block mb-2">
              Suggested Tech Stack
            </span>
            <div className="flex flex-wrap gap-1.5">
              {roadmap.project.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center rounded bg-indigo-950 border border-indigo-500/15 px-2 py-0.5 text-xs font-semibold text-indigo-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-white/5 pt-4">
            <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider block mb-2">
              Key Deliverables
            </span>
            <ul className="space-y-2">
              {roadmap.project.keyFeatures.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-neutral-300">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold">
                    {idx + 1}
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
