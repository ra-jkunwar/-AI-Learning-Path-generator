"use client";

import Link from "next/link";
import { Calendar, Clock, Trash2, ArrowRight, BookOpen, Target } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface RoadmapCardProps {
  roadmap: {
    id: string;
    createdAt: string | Date;
    role: string;
    experience: string;
    skill: string;
    timeCommitment: string;
    goal: string;
    title: string;
    readinessScore: string;
  };
  onDelete: (id: string) => void;
}

export default function RoadmapCard({ roadmap, onDelete }: RoadmapCardProps) {
  const getReadinessColor = (score: string) => {
    switch (score) {
      case "Beginner":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "Intermediate":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      case "Advanced":
        return "bg-rose-500/10 text-rose-400 border-rose-500/20";
      default:
        return "bg-neutral-500/10 text-neutral-400 border-neutral-500/20";
    }
  };

  return (
    <div className="group relative flex flex-col justify-between rounded-xl border border-white/5 bg-neutral-900/60 p-6 transition-all duration-300 hover:border-indigo-500/30 hover:bg-neutral-900/80">
      <div>
        <div className="flex items-start justify-between gap-4 mb-3">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getReadinessColor(
              roadmap.readinessScore
            )}`}
          >
            {roadmap.readinessScore}
          </span>
          <button
            onClick={() => onDelete(roadmap.id)}
            className="rounded p-1 text-neutral-500 hover:bg-red-500/10 hover:text-red-400 transition-colors"
            title="Delete roadmap"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        <Link href={`/result/${roadmap.id}`} className="block group">
          <h3 className="text-lg font-bold text-white leading-snug group-hover:text-indigo-400 transition-colors">
            {roadmap.title}
          </h3>
        </Link>

        <p className="text-xs text-neutral-400 mt-2 line-clamp-2">
          Prepared for a <span className="text-neutral-300">{roadmap.role}</span> ({roadmap.experience} yrs exp) aiming to {roadmap.goal.toLowerCase()}.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/5 pt-4 text-xs text-neutral-400">
          <div className="flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5 text-indigo-400" />
            <span className="truncate">{roadmap.skill}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-indigo-400" />
            <span>{roadmap.timeCommitment}/day</span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
        <div className="flex items-center gap-1 text-[11px] text-neutral-500">
          <Calendar className="h-3 w-3" />
          <span>{formatDate(roadmap.createdAt)}</span>
        </div>
        <Link
          href={`/result/${roadmap.id}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
        >
          <span>View Plan</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}
