import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://rmsvqaggvqxhigetywcn.supabase.co";
const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_2Y50oNeZpSpZ-G0-YW8mkQ_jkRUeRF0";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

export async function getTotalCount(): Promise<number> {
  const { count, error } = await supabase
    .from("results")
    .select("*", { count: "exact", head: true });
  if (error) return 0;
  return count ?? 0;
}

export async function saveResult(mbti: string, answers: string[]) {
  const { error } = await supabase
    .from("results")
    .insert({ mbti, answers });
  if (error) throw error;
}
