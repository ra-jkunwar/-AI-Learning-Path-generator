import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const roadmap = await db.roadmap.findUnique({
      where: { id },
    });

    if (!roadmap) {
      return NextResponse.json({ error: "Roadmap not found" }, { status: 404 });
    }

    const parsedRoadmap = {
      id: roadmap.id,
      createdAt: roadmap.createdAt,
      role: roadmap.role,
      experience: roadmap.experience,
      skill: roadmap.skill,
      timeCommitment: roadmap.timeCommitment,
      goal: roadmap.goal,
      title: roadmap.title,
      readinessScore: roadmap.readinessScore,
      isSaved: roadmap.isSaved,
      gapAnalysis: JSON.parse(roadmap.gapAnalysis),
      weeks: JSON.parse(roadmap.weeks),
      project: JSON.parse(roadmap.project),
    };

    return NextResponse.json(parsedRoadmap);
  } catch (error: any) {
    console.error("API /api/roadmaps/[id] GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch roadmap" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const { isSaved } = body;

    if (typeof isSaved !== "boolean") {
      return NextResponse.json({ error: "Invalid parameters" }, { status: 400 });
    }

    const updatedRoadmap = await db.roadmap.update({
      where: { id },
      data: { isSaved },
    });

    return NextResponse.json({
      id: updatedRoadmap.id,
      isSaved: updatedRoadmap.isSaved,
    });
  } catch (error: any) {
    console.error("API /api/roadmaps/[id] PATCH error:", error);
    return NextResponse.json(
      { error: "Failed to update roadmap" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await db.roadmap.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("API /api/roadmaps/[id] DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete roadmap" },
      { status: 500 }
    );
  }
}
