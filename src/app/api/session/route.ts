import { NextRequest, NextResponse } from "next/server";

const FACILITATOR_CODE = "REI2026";

interface LiveSessionState {
  live: boolean;
  maxSlide: number;
  updatedAt: number;
}

// In-memory state for active Vercel serverless instance
let sessionState: LiveSessionState = {
  live: false,
  maxSlide: 6,
  updatedAt: Date.now(),
};

export async function GET() {
  return NextResponse.json(sessionState, {
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      code?: string;
      live?: boolean;
      maxSlide?: number;
    };

    if (body.code !== FACILITATOR_CODE) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    const live = Boolean(body.live);
    const maxSlide =
      typeof body.maxSlide === "number"
        ? Math.max(0, Math.min(6, Math.floor(body.maxSlide)))
        : live
          ? 0
          : 6;

    sessionState = {
      live,
      maxSlide,
      updatedAt: Date.now(),
    };

    return NextResponse.json(
      { ok: true, ...sessionState },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request" },
      { status: 400 }
    );
  }
}
