"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Brain, Sparkles, Check, AlertCircle, ArrowRight, Loader2 } from "lucide-react";
import {
  roles,
  experiences,
  targetSkills,
  timeCommitments,
  goals,
  RoadmapFormSchema,
  type RoadmapFormInput,
} from "@/lib/validation";
import confetti from "canvas-confetti";

export default function GeneratorPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<Partial<RoadmapFormInput>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [apiError, setApiError] = useState("");

  const loadingSteps = [
    "Analyzing your background and current role...",
    "Assessing skill gaps and target competency...",
    "Curating premium, high-quality learning resources...",
    "Designing capstone project and practice tasks...",
    "Compiling your 30-day learning roadmap...",
  ];

  // Stepper effect during generation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isGenerating) {
      interval = setInterval(() => {
        setLoadingStep((prev) => {
          if (prev < loadingSteps.length - 1) {
            return prev + 1;
          }
          return prev;
        });
      }, 2500);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const handleSelect = (field: keyof RoadmapFormInput, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ["#6366f1", "#a855f7", "#3b82f6"],
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError("");
    setErrors({});

    const result = RoadmapFormSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      
      // Scroll to the first error
      const firstErrorKey = Object.keys(fieldErrors)[0];
      const element = document.getElementById(`field-${firstErrorKey}`);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    setIsGenerating(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate learning roadmap.");
      }

      triggerConfetti();
      
      // Short delay for confetti and transitions
      setTimeout(() => {
        router.push(`/result/${data.id}`);
      }, 1000);
    } catch (err: any) {
      console.error(err);
      setApiError(err.message || "An unexpected error occurred. Please try again.");
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col items-center w-full px-4 sm:px-6 lg:px-8 py-12 md:py-20 bg-[#050508] relative min-h-screen">
      {/* Background decoration */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

      {isGenerating ? (
        <div className="flex flex-col items-center justify-center max-w-lg w-full text-center py-20 animate-fade-in relative z-10">
          <div className="relative mb-8">
            <div className="h-20 w-20 rounded-full border border-indigo-500/20 bg-indigo-500/5 flex items-center justify-center animate-pulse">
              <Brain className="h-10 w-10 text-indigo-400" />
            </div>
            <div className="absolute inset-0 h-20 w-20 rounded-full border-t-2 border-indigo-500 animate-spin" />
          </div>

          <h2 className="text-2xl font-bold text-white mb-2">Generating Your AI Path</h2>
          <p className="text-neutral-400 text-sm max-w-sm mb-8">
            Our models are architecting a custom path based on your background and objectives.
          </p>

          {/* Stepper display */}
          <div className="w-full space-y-3.5 bg-neutral-900/40 p-6 rounded-xl border border-white/5 text-left max-w-md">
            {loadingSteps.map((step, idx) => {
              const isCurrent = idx === loadingStep;
              const isDone = idx < loadingStep;

              return (
                <div
                  key={idx}
                  className={`flex items-start gap-3 transition-opacity duration-300 ${
                    isCurrent ? "opacity-100" : isDone ? "opacity-60" : "opacity-25"
                  }`}
                >
                  {isDone ? (
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400">
                      <Check className="h-3 w-3" />
                    </div>
                  ) : isCurrent ? (
                    <Loader2 className="h-5 w-5 shrink-0 animate-spin text-indigo-400" />
                  ) : (
                    <div className="h-5 w-5 shrink-0 rounded-full border border-white/10 bg-transparent" />
                  )}
                  <span className={`text-xs font-semibold ${isCurrent ? "text-indigo-400" : "text-neutral-300"}`}>
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="w-full max-w-3xl relative z-10 animate-fade-in">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h1 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl flex items-center justify-center gap-2">
              <Sparkles className="h-6 w-6 text-indigo-400 shrink-0" />
              Configure Learning Path
            </h1>
            <p className="text-neutral-400 mt-2 text-sm">
              Provide your details below to generate a tailored, professional 30-day AI training path.
            </p>
          </div>

          {apiError && (
            <div className="mb-6 flex items-start gap-3 rounded-lg border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <div>
                <p className="font-bold">Generation Failed</p>
                <p className="text-xs text-red-400/90 mt-1">{apiError}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Step 1: Current Role */}
            <div id="field-role" className="rounded-xl border border-white/5 bg-neutral-900/20 p-6 glass-panel">
              <label className="block text-base font-bold text-white mb-2">
                What is your current role?
              </label>
              <p className="text-neutral-400 text-xs mb-4">
                Helps us estimate your familiarity with software engineering and systems logic.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {roles.map((role) => {
                  const isSelected = formData.role === role;
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => handleSelect("role", role)}
                      className={`py-3 px-4 rounded-lg border text-center text-xs font-bold transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "bg-indigo-600/10 border-indigo-500 text-indigo-400"
                          : "bg-neutral-900 border-white/5 text-neutral-300 hover:border-neutral-800"
                      }`}
                    >
                      {role}
                    </button>
                  );
                })}
              </div>
              {errors.role && <p className="text-red-400 text-xs mt-2 font-semibold">{errors.role}</p>}
            </div>

            {/* Step 2: Years of Experience */}
            <div id="field-experience" className="rounded-xl border border-white/5 bg-neutral-900/20 p-6 glass-panel">
              <label className="block text-base font-bold text-white mb-2">
                Years of experience in tech?
              </label>
              <p className="text-neutral-400 text-xs mb-4">
                Determines how fast we cover background concepts like APIs, data structures, and servers.
              </p>
              <div className="grid grid-cols-4 gap-3">
                {experiences.map((exp) => {
                  const isSelected = formData.experience === exp;
                  return (
                    <button
                      key={exp}
                      type="button"
                      onClick={() => handleSelect("experience", exp)}
                      className={`py-3 px-4 rounded-lg border text-center text-xs font-bold transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "bg-indigo-600/10 border-indigo-500 text-indigo-400"
                          : "bg-neutral-900 border-white/5 text-neutral-300 hover:border-neutral-800"
                      }`}
                    >
                      {exp}
                    </button>
                  );
                })}
              </div>
              {errors.experience && (
                <p className="text-red-400 text-xs mt-2 font-semibold">{errors.experience}</p>
              )}
            </div>

            {/* Step 3: Target AI Skill */}
            <div id="field-skill" className="rounded-xl border border-white/5 bg-neutral-900/20 p-6 glass-panel">
              <label className="block text-base font-bold text-white mb-2">
                What AI skill do you want to learn?
              </label>
              <p className="text-neutral-400 text-xs mb-4">
                Select your focus area for this 30-day program.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {targetSkills.map((skill) => {
                  const isSelected = formData.skill === skill;
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => handleSelect("skill", skill)}
                      className={`py-3 px-4 rounded-lg border text-center text-xs font-bold transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "bg-indigo-600/10 border-indigo-500 text-indigo-400"
                          : "bg-neutral-900 border-white/5 text-neutral-300 hover:border-neutral-800"
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
              {errors.skill && <p className="text-red-400 text-xs mt-2 font-semibold">{errors.skill}</p>}
            </div>

            {/* Step 4: Daily Time Commitment */}
            <div id="field-timeCommitment" className="rounded-xl border border-white/5 bg-neutral-900/20 p-6 glass-panel">
              <label className="block text-base font-bold text-white mb-2">
                Daily time commitment?
              </label>
              <p className="text-neutral-400 text-xs mb-4">
                Locks the volume of topics and recommended resources per day.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {timeCommitments.map((time) => {
                  const isSelected = formData.timeCommitment === time;
                  return (
                    <button
                      key={time}
                      type="button"
                      onClick={() => handleSelect("timeCommitment", time)}
                      className={`py-3 px-4 rounded-lg border text-center text-xs font-bold transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "bg-indigo-600/10 border-indigo-500 text-indigo-400"
                          : "bg-neutral-900 border-white/5 text-neutral-300 hover:border-neutral-800"
                      }`}
                    >
                      {time}
                    </button>
                  );
                })}
              </div>
              {errors.timeCommitment && (
                <p className="text-red-400 text-xs mt-2 font-semibold">{errors.timeCommitment}</p>
              )}
            </div>

            {/* Step 5: Primary Goal */}
            <div id="field-goal" className="rounded-xl border border-white/5 bg-neutral-900/20 p-6 glass-panel">
              <label className="block text-base font-bold text-white mb-2">
                What is your primary goal?
              </label>
              <p className="text-neutral-400 text-xs mb-4">
                Influences project recommendations and the specific application focus.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {goals.map((goal) => {
                  const isSelected = formData.goal === goal;
                  return (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => handleSelect("goal", goal)}
                      className={`py-3 px-4 rounded-lg border text-center text-xs font-bold transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "bg-indigo-600/10 border-indigo-500 text-indigo-400"
                          : "bg-neutral-900 border-white/5 text-neutral-300 hover:border-neutral-800"
                      }`}
                    >
                      {goal}
                    </button>
                  );
                })}
              </div>
              {errors.goal && <p className="text-red-400 text-xs mt-2 font-semibold">{errors.goal}</p>}
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="submit"
                disabled={isGenerating}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center gap-2 hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/25 glow-btn text-sm cursor-pointer disabled:opacity-50"
              >
                <span>Generate 30-Day Path</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
