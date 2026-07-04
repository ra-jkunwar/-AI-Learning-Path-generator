"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Printer,
  Share2,
  AlertTriangle,
  Loader2,
  Trash2,
} from "lucide-react";
import RoadmapViewer from "@/components/RoadmapViewer";
import ShareModal from "@/components/ShareModal";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function ResultPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const [roadmap, setRoadmap] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [savingState, setSavingState] = useState<"idle" | "saving" | "saved">("idle");

  useEffect(() => {
    async function fetchRoadmap() {
      try {
        const response = await fetch(`/api/roadmaps/${id}`);
        if (!response.ok) {
          throw new Error("Roadmap not found or database error.");
        }
        const data = await response.json();
        setRoadmap(data);
        setSavingState(data.isSaved ? "saved" : "idle");
      } catch (err: any) {
        console.error(err);
        setError(err.message || "Failed to fetch learning roadmap.");
      } finally {
        setLoading(false);
      }
    }

    fetchRoadmap();
  }, [id]);

  const toggleSave = async () => {
    if (!roadmap) return;
    setSavingState("saving");

    try {
      const nextSaved = !roadmap.isSaved;
      const response = await fetch(`/api/roadmaps/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isSaved: nextSaved }),
      });

      if (!response.ok) {
        throw new Error("Failed to update status.");
      }

      setRoadmap((prev: any) => ({ ...prev, isSaved: nextSaved }));
      setSavingState(nextSaved ? "saved" : "idle");
    } catch (err) {
      console.error(err);
      setSavingState(roadmap.isSaved ? "saved" : "idle");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this roadmap?")) return;

    try {
      const response = await fetch(`/api/roadmaps/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete roadmap.");
      }

      router.push("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Failed to delete roadmap.");
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[50vh]">
        <Loader2 className="h-10 w-10 text-indigo-500 animate-spin" />
        <p className="text-neutral-400 mt-4 text-sm font-semibold">Loading your learning roadmap...</p>
      </div>
    );
  }

  if (error || !roadmap) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[50vh] px-4 text-center max-w-md mx-auto">
        <AlertTriangle className="h-12 w-12 text-red-400 mb-4" />
        <h2 className="text-xl font-bold text-white">Something went wrong</h2>
        <p className="text-neutral-400 mt-2 text-sm">{error || "The requested roadmap could not be loaded."}</p>
        <Link
          href="/generator"
          className="mt-6 px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors"
        >
          Create New Roadmap
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 bg-[#050508]">
      {/* Top Action Controls (Hidden on print) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6 mb-8 no-print">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={toggleSave}
            disabled={savingState === "saving"}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
              savingState === "saved"
                ? "bg-indigo-600/10 border-indigo-500/30 text-indigo-400 hover:bg-indigo-600/20"
                : "bg-neutral-900 border-white/5 text-neutral-300 hover:bg-neutral-800"
            }`}
          >
            {savingState === "saved" ? (
              <>
                <BookmarkCheck className="h-4 w-4 shrink-0" />
                <span>Saved to Dashboard</span>
              </>
            ) : (
              <>
                <Bookmark className="h-4 w-4 shrink-0" />
                <span>Save to Dashboard</span>
              </>
            )}
          </button>

          <button
            onClick={() => setIsShareOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/5 bg-neutral-900 text-neutral-300 text-xs font-bold hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <Share2 className="h-4 w-4 shrink-0" />
            <span>Share Link</span>
          </button>

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/5 bg-neutral-900 text-neutral-300 text-xs font-bold hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4 shrink-0" />
            <span>Export PDF / Print</span>
          </button>

          <button
            onClick={handleDelete}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-red-500/10 bg-red-500/5 text-red-400 hover:bg-red-500/15 hover:border-red-500/20 text-xs font-bold transition-colors cursor-pointer"
            title="Delete this roadmap"
          >
            <Trash2 className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </div>

      {/* Main Roadmap Viewer Content */}
      <div id="print-content" className="print:p-0">
        <RoadmapViewer roadmap={roadmap} />
      </div>

      {/* Share Modal Dialog */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        roadmapId={roadmap.id}
      />
    </div>
  );
}
