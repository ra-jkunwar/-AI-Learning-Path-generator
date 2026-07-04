import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { generateRoadmap } from "@/lib/openai";
import { RoadmapFormSchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validate request using Zod
    const validationResult = RoadmapFormSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Invalid form input", details: validationResult.error.flatten() },
        { status: 400 }
      );
    }

    const { role, experience, skill, timeCommitment, goal } = validationResult.data;

    // Call OpenAI generator (with fallback to mock data)
    const roadmapData = await generateRoadmap({
      role,
      experience,
      skill,
      timeCommitment,
      goal,
    });

    // Store in DB
    const createdRoadmap = await db.roadmap.create({
      data: {
        role,
        experience,
        skill,
        timeCommitment,
        goal,
        title: roadmapData.title,
        gapAnalysis: JSON.stringify(roadmapData.skillGapAnalysis),
        weeks: JSON.stringify(roadmapData.weeks),
        project: JSON.stringify(roadmapData.projectRecommendation),
        readinessScore: roadmapData.readinessScore,
        isSaved: true,
      },
    });

    return NextResponse.json({
      id: createdRoadmap.id,
      ...roadmapData,
    });
  } catch (error: any) {
    console.error("API /api/generate error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate roadmap" },
      { status: 500 }
    );
  }
}
