import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

import { intakeFormSchema, type IntakeFormData } from "@/lib/schemas";
import { sendNotificationEmail } from "@/lib/email";

/* ─── Storage ─── */

const SUBMISSIONS_DIR = path.join(process.cwd(), "data");
const SUBMISSIONS_FILE = path.join(SUBMISSIONS_DIR, "submissions.json");

type StoredSubmission = IntakeFormData & {
  id: string;
  timestamp: string;
};

/**
 * Persist a submission to local JSON storage.
 *
 * This is intentionally a thin abstraction so it can be
 * swapped for Supabase, Postgres, or any other backend
 * by replacing only this function.
 */
async function storeSubmission(
  submission: StoredSubmission
): Promise<void> {
  // Ensure data directory exists
  await fs.mkdir(SUBMISSIONS_DIR, { recursive: true });

  let submissions: StoredSubmission[] = [];

  try {
    const raw = await fs.readFile(SUBMISSIONS_FILE, "utf-8");
    submissions = JSON.parse(raw);
  } catch {
    // File doesn't exist yet or is invalid — start fresh
    submissions = [];
  }

  submissions.push(submission);

  await fs.writeFile(
    SUBMISSIONS_FILE,
    JSON.stringify(submissions, null, 2),
    "utf-8"
  );
}

/* ─── POST Handler ─── */

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate with Zod
    const result = intakeFormSchema.safeParse(body);

    if (!result.success) {
      const fieldErrors = result.error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      }));

      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    // Build submission record
    const submission: StoredSubmission = {
      ...result.data,
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
    };

    // Persist
    await storeSubmission(submission);

    // Email notification (non-blocking — don't let it fail the request)
    sendNotificationEmail(submission).catch((err) => {
      console.error("Failed to send notification email:", err);
    });

    return NextResponse.json(
      { success: true, id: submission.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Intake form submission error:", error);

    // Don't leak internal error details in production
    const message =
      error instanceof SyntaxError
        ? "Invalid JSON in request body"
        : "An unexpected error occurred. Please try again.";

    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
