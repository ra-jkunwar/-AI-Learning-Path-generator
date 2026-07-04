"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PlusCircle, Search, Calendar, Filter, Sparkles, Loader2, Library } from "lucide-react";
import RoadmapCard from "@/components/RoadmapCard";

export default function DashboardPage() {
  const [roadmaps, setRoadmaps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSkill, setSelectedSkill] = useState("all");
  const [selectedRole, setSelectedRole] = useState("all");

  const fetchRoadmaps = async () => {
    try {
      const response = await fetch("/api/roadmaps");
      if (!response.ok) {
        throw new Error("Failed to fetch roadmaps");
      }
      const data = await response.json();
      setRoadmaps(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoadmaps();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this roadmap?")) return;

    try {
      const response = await fetch(`/api/roadmaps/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete roadmap");
      }

      setRoadmaps((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete roadmap.");
    }
  };

  // Extract unique skills and roles present in the roadmaps for filters
  const uniqueSkills = Array.from(new Set(roadmaps.map((r) => r.skill)));
  const uniqueRoles = Array.from(new Set(roadmaps.map((r) => r.role)));

  const filteredRoadmaps = roadmaps.filter((r) => {
    const matchesSearch =
      r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.skill.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSkill = selectedSkill === "all" || r.skill === selectedSkill;
    const matchesRole = selectedRole === "all" || r.role === selectedRole;

    return matchesSearch && matchesSkill && matchesRole;
  });

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 bg-[#050508]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Library className="h-6 w-6 text-indigo-400 shrink-0" />
            Roadmap Dashboard
          </h1>
          <p className="text-neutral-400 text-xs sm:text-sm mt-1">
            Access and manage your generated 30-day AI training paths.
          </p>
        </div>

        <Link
          href="/generator"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors cursor-pointer shadow-lg shadow-indigo-600/10"
        >
          <PlusCircle className="h-4 w-4" />
          <span>New Roadmap</span>
        </Link>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh]">
          <Loader2 className="h-10 w-10 text-indigo-500 animate-spin" />
          <p className="text-neutral-400 mt-4 text-sm font-semibold">Retrieving your history...</p>
        </div>
      ) : roadmaps.length === 0 ? (
        <div className="rounded-xl border border-white/5 bg-neutral-900/10 p-12 text-center max-w-lg mx-auto mt-8 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />
          <Sparkles className="h-10 w-10 text-indigo-400 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-white">No Roadmaps Found</h3>
          <p className="text-neutral-400 mt-2 text-xs leading-relaxed max-w-xs mx-auto">
            You haven&apos;t generated any customized learning schedules yet. Create your first 30-day learning roadmap to get started!
          </p>
          <Link
            href="/generator"
            className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors shadow-lg shadow-indigo-600/25 cursor-pointer"
          >
            <span>Create First Path</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Filters Bar */}
          <div className="grid sm:grid-cols-3 gap-3 bg-neutral-900/30 border border-white/5 p-4 rounded-xl">
            {/* Search Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-neutral-500" />
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by title or skill..."
                className="w-full bg-neutral-950 border border-white/5 rounded-lg pl-9 pr-3 py-2 text-xs text-neutral-300 placeholder-neutral-500 focus:outline-none focus:border-indigo-500/50 transition-colors"
              />
            </div>

            {/* Role Filter */}
            <div className="flex items-center gap-2 bg-neutral-950 border border-white/5 rounded-lg px-3 py-2">
              <Filter className="h-3.5 w-3.5 text-neutral-500 shrink-0" />
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full bg-transparent border-none text-xs text-neutral-300 focus:outline-none cursor-pointer"
              >
                <option value="all">All Roles</option>
                {uniqueRoles.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>

            {/* Skill Filter */}
            <div className="flex items-center gap-2 bg-neutral-950 border border-white/5 rounded-lg px-3 py-2">
              <Filter className="h-3.5 w-3.5 text-neutral-500 shrink-0" />
              <select
                value={selectedSkill}
                onChange={(e) => setSelectedSkill(e.target.value)}
                className="w-full bg-transparent border-none text-xs text-neutral-300 focus:outline-none cursor-pointer"
              >
                <option value="all">All AI Skills</option>
                {uniqueSkills.map((skill) => (
                  <option key={skill} value={skill}>
                    {skill}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Cards Grid */}
          {filteredRoadmaps.length === 0 ? (
            <div className="text-center py-12 text-sm text-neutral-500">
              No roadmaps match your search filters. Try modifying your criteria.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRoadmaps.map((r) => (
                <RoadmapCard key={r.id} roadmap={r} onDelete={handleDelete} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
