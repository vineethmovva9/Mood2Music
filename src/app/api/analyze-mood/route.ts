import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { analyzeMood } from "@/lib/openai";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.accessToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { moodText } = await request.json();
    if (!moodText || typeof moodText !== "string" || moodText.trim().length === 0) {
      return NextResponse.json({ error: "Mood text is required" }, { status: 400 });
    }

    if (moodText.length > 500) {
      return NextResponse.json({ error: "Mood text too long (max 500 chars)" }, { status: 400 });
    }

    const mood = await analyzeMood(moodText.trim());

    return NextResponse.json(mood);
  } catch (error) {
    console.error("Mood analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze mood" },
      { status: 500 }
    );
  }
}
