import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

const services = new Set([
  "Regular domestic cleaning", "Deep cleaning", "End of tenancy cleaning",
  "Office / commercial cleaning", "Airbnb / holiday let cleaning", "Other",
]);

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ success: false, error: "Please check the form and try again." }, { status: 400 }); }

  // Honeypot field for basic bot filtering.
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ success: true });

  const customerName = typeof body.customer_name === "string" ? body.customer_name.trim() : "";
  const email = typeof body.customer_email === "string" ? body.customer_email.trim().toLowerCase() : "";
  const serviceType = typeof body.service_type === "string" ? body.service_type : "";
  const reviewText = typeof body.review_text === "string" ? body.review_text.trim() : "";
  const rating = Number(body.overall_rating);

  if (customerName.length < 2 || customerName.length > 100) return NextResponse.json({ success: false, error: "Please enter your name." }, { status: 400 });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ success: false, error: "Please enter a valid email address." }, { status: 400 });
  if (!services.has(serviceType)) return NextResponse.json({ success: false, error: "Please select the service you received." }, { status: 400 });
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return NextResponse.json({ success: false, error: "Please choose a star rating." }, { status: 400 });
  if (reviewText.length < 10 || reviewText.length > 2000) return NextResponse.json({ success: false, error: "Please write at least 10 characters (maximum 2,000)." }, { status: 400 });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !anonKey) return NextResponse.json({ success: false, error: "Review submissions are temporarily unavailable. Please contact us directly." }, { status: 503 });
  const supabase = createClient(supabaseUrl, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });

  const source = body.source === "whatsapp" || body.source === "email" ? body.source : "website";
  const { error } = await supabase.from("service_reviews").insert({
    customer_name: customerName,
    customer_email: email || null,
    service_type: serviceType,
    service_date: typeof body.service_date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.service_date) ? body.service_date : null,
    overall_rating: rating,
    cleaning_quality_rating: Number.isInteger(Number(body.cleaning_quality_rating)) && Number(body.cleaning_quality_rating) >= 1 && Number(body.cleaning_quality_rating) <= 5 ? Number(body.cleaning_quality_rating) : null,
    punctuality_rating: Number.isInteger(Number(body.punctuality_rating)) && Number(body.punctuality_rating) >= 1 && Number(body.punctuality_rating) <= 5 ? Number(body.punctuality_rating) : null,
    professionalism_rating: Number.isInteger(Number(body.professionalism_rating)) && Number(body.professionalism_rating) >= 1 && Number(body.professionalism_rating) <= 5 ? Number(body.professionalism_rating) : null,
    would_recommend: body.would_recommend !== false,
    review_text: reviewText,
    permission_to_publish: body.permission_to_publish === true,
    status: "pending",
    source,
  });

  if (error) {
    console.error("Service review insert failed:", error.message);
    return NextResponse.json({ success: false, error: "We couldn't save your review just now. Please try again shortly." }, { status: 500 });
  }
  return NextResponse.json({ success: true, message: "Thank you. Your feedback has been received and will be reviewed by our team." }, { status: 201 });
}
