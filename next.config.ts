import type { NextConfig } from "next";

// Staff-uploaded photos are served from Supabase Storage; let next/image optimise them.
const supabaseHost = (() => {
  try {
    return process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname : null;
  } catch {
    return null;
  }
})();

const nextConfig: NextConfig = {
  // The upload route reads assets/watermark.png at runtime; make sure it ships to the serverless function.
  outputFileTracingIncludes: { "/api/admin/photos": ["./assets/watermark.png"] },
  images: {
    remotePatterns: supabaseHost
      ? [{ protocol: "https", hostname: supabaseHost, pathname: "/storage/v1/object/public/job-photos/**" }]
      : [],
  },
};

export default nextConfig;
