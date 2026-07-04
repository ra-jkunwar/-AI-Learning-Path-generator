import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const roadmaps = await db.roadmap.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    const parsedRoadmaps = roadmaps.map((r) => ({
      id: r.id,
      createdAt: r.createdAt,
      role: r.role,
      experience: r.experience,
      skill: r.skill,
      timeCommitment: r.timeCommitment,
      goal: r.goal,
      title: r.title,
      readinessScore: r.readinessScore,
      isSaved: r.isSaved,
      gapAnalysis: JSON.parse(r.gapAnalysis),
      weeks: JSON.parse(r.weeks),
      project: JSON.parse(r.project),
    }));

    return NextResponse.json(parsedRoadmaps);
  } catch (error: any) {
    console.error("API /api/roadmaps GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch roadmaps" },
      { status: 500 }
    );
  }
}
