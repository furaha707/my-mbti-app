import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

export async function getTotalCount(): Promise<number> {
  const { count } = await supabase
    .from("results")
    .select("*", { count: "exact", head: true });
  return count ?? 0;
}

export async function saveResult(mbti: string, answers: number[]) {
  await supabase.from("results").insert({ mbti, answers });
}
