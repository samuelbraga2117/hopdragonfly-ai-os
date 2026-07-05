/**
 * Shared types. One source of truth for the shape of an assessment
 * and its AI recommendations, used by the form, the placeholder AI,
 * and the dashboard.
 */

export interface AssessmentInput {
  business_name: string;
  industry: string;
  country: string;
  employee_count: string;
  monthly_revenue: string;
  biggest_problem: string;
  current_tools: string;
  desired_outcome: string;
}

export interface AIOpportunity {
  title: string;
  description: string;
  impact: "High" | "Medium" | "Low";
}

export interface RoadmapWeek {
  week: number;
  focus: string;
  actions: string[];
}

export interface AIAgent {
  name: string;
  role: string;
  description: string;
}

export interface Recommendations {
  summary: string;
  opportunities: AIOpportunity[];
  roadmap: RoadmapWeek[];
  agents: AIAgent[];
}

export interface Assessment extends AssessmentInput {
  id: string;
  user_id: string;
  recommendations: Recommendations;
  created_at: string;
}
