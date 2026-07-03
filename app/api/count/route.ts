import { NextResponse } from "next/server";
import { getTotalCount } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const count = await getTotalCount();
    return NextResponse.json({ count });
  } catch {
    return NextResponse.json({ count: 0 });
  }
}
