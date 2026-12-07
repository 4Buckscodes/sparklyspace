import { NextRequest, NextResponse } from "next/server";
import { calendarFeedToken, isReviewer } from "@/lib/admin-auth";

/** The private .ics subscription URL, shown on the admin calendar page. */
export async function GET(request: NextRequest) {
  if (!isReviewer(request)) {
    return NextResponse.json({ success: false, error: "Please sign in." }, { status: 401 });
  }
  const url = `${request.nextUrl.origin}/api/calendar/feed.ics?token=${calendarFeedToken()}`;
  return NextResponse.json({ success: true, url }, { headers: { "Cache-Control": "no-store" } });
}
