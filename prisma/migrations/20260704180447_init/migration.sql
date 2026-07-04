-- CreateTable
CREATE TABLE "Roadmap" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "role" TEXT NOT NULL,
    "experience" TEXT NOT NULL,
    "skill" TEXT NOT NULL,
    "timeCommitment" TEXT NOT NULL,
    "goal" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "gapAnalysis" TEXT NOT NULL,
    "weeks" TEXT NOT NULL,
    "project" TEXT NOT NULL,
    "readinessScore" TEXT NOT NULL,
    "isSaved" BOOLEAN NOT NULL DEFAULT true
);
