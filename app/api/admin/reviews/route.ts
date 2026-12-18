import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { hasReviewAdminSecrets, isAdminRequest } from "@/lib/reviews/admin-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function unauthorized() {
  return NextResponse.json({ success: false, error: "Please sign in to the review dashboard." }, { status: 401 });
}

function unavailable() {
  return NextResponse.json({ success: false, error: "Review management needs Supabase database access. Configure SUPABASE_SERVICE_ROLE_KEY in Vercel and apply the service-review migration." }, { status: 503 });
}

export async function GET(request: NextRequest) {
  if (!hasReviewAdminSecrets()) {
    return NextResponse.json({ success: false, error: "Admin access is not configured. Add SPARKLYSPACE_ADMIN_PASSWORD and a 32+ character SPARKLYSPACE_ADMIN_SESSION_SECRET in Vercel." }, { status: 503 });
  }
  if (!isAdminRequest(request)) return unauthorized();
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return unavailable();

  const supabase = getSupabaseServerClient();
  if (!supabase) return unavailable();

  const status = request.nextUrl.searchParams.get("status") || "all";
  let query = supabase.from("service_reviews").select("*").order("created_at", { ascending: false }).limit(200);
  if (status !== "all") query = query.eq("status", status);

  const { data, error } = await query;
  if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });

  const reviews = data || [];
  const total = reviews.length;
  const average = total ? reviews.reduce((sum, item) => sum + Number(item.overall_rating || 0), 0) / total : 0;
  return NextResponse.json({ success: true, reviews, summary: { total, average: Number(average.toFixed(1)), pending: reviews.filter((item) => item.status === "pending").length, published: reviews.filter((item) => item.status === "published").length } });
}

export async function PATCH(request: NextRequest) {
  if (!hasReviewAdminSecrets()) return NextResponse.json({ success: false, error: "Admin access is not configured." }, { status: 503 });
  if (!isAdminRequest(request)) return unauthorized();
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return unavailable();

  let body: { id?: string; status?: string };
  try { body = await request.json(); } catch { return NextResponse.json({ success: false, error: "Invalid request." }, { status: 400 }); }
  if (!body.id || !["published", "hidden", "pending"].includes(body.status || "")) {
    return NextResponse.json({ success: false, error: "A review ID and valid status are required." }, { status: 400 });
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) return unavailable();
  const { data, error } = await supabase.from("service_reviews").update({ status: body.status }).eq("id", body.id).select().single();
  if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  return NextResponse.json({ success: true, review: data });
}
