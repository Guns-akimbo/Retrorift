import { NextResponse } from "next/server";
import { loadRatesOrReference } from "@/lib/rates";

// Cached for a day. If the daily refresh fails its checks, the route throws and Vercel keeps
// serving the last good answer.
export const revalidate = 86400;

export async function GET() {
  return NextResponse.json(await loadRatesOrReference());
}
