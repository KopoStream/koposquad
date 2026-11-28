import { NextResponse } from "next/server";
import newsHistory from "../../../scripts/news-history.json";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      updatedAt: new Date().toISOString(),
      data: newsHistory,
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}