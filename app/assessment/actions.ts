"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { generateRecommendations } from "@/lib/ai/placeholder";
import type { AssessmentInput } from "@/lib/types";

const FIELDS: (keyof AssessmentInput)[] = [
  "business_name",
  "industry",
  "country",
  "employee_count",
  "monthly_revenue",
  "biggest_problem",
  "current_tools",
  "desired_outcome",
];

export async function submitAssessment(formData: FormData) {
  const supabase = await createClient();

  // Middleware already guards this route, but server actions can be
  // called directly, so verify the user here too.
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/login?next=/assessment");
  }

  // Collect and validate: every field is required.
  const input = {} as AssessmentInput;
  for (const field of FIELDS) {
    const value = String(formData.get(field) ?? "").trim();
    if (!value) {
      redirect(
        `/assessment?error=${encodeURIComponent("Please fill in every field.")}`
      );
    }
    input[field] = value;
  }

  // Placeholder AI today; swap for a real model call later.
  const recommendations = generateRecommendations(input);

  const { data, error } = await supabase
    .from("assessments")
    .insert({ ...input, user_id: user.id, recommendations })
    .select("id")
    .single();

  if (error) {
    redirect(`/assessment?error=${encodeURIComponent(error.message)}`);
  }

  redirect(`/dashboard/${data.id}`);
}
