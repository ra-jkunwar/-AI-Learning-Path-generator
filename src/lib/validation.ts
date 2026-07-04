import { z } from "zod";

export const roles = [
  "Student",
  "Backend Engineer",
  "Frontend Engineer",
  "Full Stack Engineer",
  "Data Engineer",
  "Product Manager",
  "Other",
] as const;

export const experiences = ["0-1", "1-3", "3-5", "5+"] as const;

export const targetSkills = [
  "Prompt Engineering",
  "RAG",
  "AI Agents",
  "MCP",
  "LLM Engineering",
  "AI Product Development",
  "GenAI Fundamentals",
] as const;

export const timeCommitments = ["30 Minutes", "1 Hour", "2 Hours", "4+ Hours"] as const;

export const goals = [
  "Get AI Job",
  "Improve Current Skills",
  "Build AI Side Projects",
  "Start Freelancing",
  "Launch Startup",
] as const;

export const RoadmapFormSchema = z.object({
  role: z.enum(roles as unknown as [string, ...string[]], {
    message: "Please select a valid current role.",
  }),
  experience: z.enum(experiences as unknown as [string, ...string[]], {
    message: "Please select your years of experience.",
  }),
  skill: z.enum(targetSkills as unknown as [string, ...string[]], {
    message: "Please select a target AI skill.",
  }),
  timeCommitment: z.enum(timeCommitments as unknown as [string, ...string[]], {
    message: "Please select a daily time commitment.",
  }),
  goal: z.enum(goals as unknown as [string, ...string[]], {
    message: "Please select a primary goal.",
  }),
});

export type RoadmapFormInput = z.infer<typeof RoadmapFormSchema>;
