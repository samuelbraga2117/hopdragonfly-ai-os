import type {
  AssessmentInput,
  Recommendations,
  AIOpportunity,
  AIAgent,
} from "@/lib/types";

/**
 * PLACEHOLDER AI ENGINE
 *
 * Generates deterministic, template-based recommendations from the
 * assessment answers. This is the single seam for real AI later:
 * replace the body of generateRecommendations() with an OpenAI call
 * that returns the same Recommendations shape, and nothing else in
 * the app needs to change.
 */

const PROBLEM_OPPORTUNITIES: Record<string, AIOpportunity> = {
  customer: {
    title: "AI-powered customer support",
    description:
      "An AI assistant can answer common customer questions instantly, 24/7, and hand off complex cases to your team with full context.",
    impact: "High",
  },
  marketing: {
    title: "Automated marketing content",
    description:
      "AI can draft social posts, email campaigns, and product descriptions in your brand voice, cutting content production time dramatically.",
    impact: "High",
  },
  admin: {
    title: "Back-office automation",
    description:
      "Invoicing, data entry, and scheduling can be handled by AI workflows, freeing hours of manual work every week.",
    impact: "High",
  },
  sales: {
    title: "AI sales assistant",
    description:
      "AI can qualify leads, draft follow-up emails, and keep your pipeline updated so no opportunity slips through the cracks.",
    impact: "High",
  },
  hiring: {
    title: "AI-assisted hiring",
    description:
      "AI can screen applications, draft job posts, and schedule interviews, shortening your time-to-hire.",
    impact: "Medium",
  },
};

const BASE_OPPORTUNITIES: AIOpportunity[] = [
  {
    title: "Weekly business intelligence digest",
    description:
      "An AI agent can summarize your sales, expenses, and customer trends into a plain-English weekly report.",
    impact: "Medium",
  },
  {
    title: "Document and knowledge automation",
    description:
      "Turn tribal knowledge into searchable SOPs. AI can draft process documentation from a short interview with you.",
    impact: "Medium",
  },
];

const AGENT_LIBRARY: AIAgent[] = [
  {
    name: "Scout",
    role: "Customer Support Agent",
    description:
      "Answers customer questions around the clock and escalates edge cases to a human with full conversation history.",
  },
  {
    name: "Quill",
    role: "Marketing Agent",
    description:
      "Drafts emails, social posts, and promotions in your brand voice, on a schedule you set.",
  },
  {
    name: "Ledger",
    role: "Operations Agent",
    description:
      "Handles invoicing reminders, data entry, and report generation so your back office runs itself.",
  },
  {
    name: "Compass",
    role: "Strategy Agent",
    description:
      "Watches your key numbers and delivers a weekly plain-English briefing with suggested next moves.",
  },
];

/** Match the free-text problem description to opportunity templates. */
function matchOpportunities(problem: string): AIOpportunity[] {
  const text = problem.toLowerCase();
  const keywordMap: Record<string, string[]> = {
    customer: ["customer", "support", "service", "response", "complaint"],
    marketing: ["marketing", "social", "content", "brand", "advertis", "lead"],
    admin: ["admin", "paperwork", "invoic", "schedul", "manual", "data entry", "bookkeep"],
    sales: ["sales", "pipeline", "follow-up", "close", "quote"],
    hiring: ["hiring", "staff", "recruit", "employee turnover", "training"],
  };

  const matched = Object.entries(keywordMap)
    .filter(([, keywords]) => keywords.some((k) => text.includes(k)))
    .map(([key]) => PROBLEM_OPPORTUNITIES[key]);

  // Always return at least three opportunities.
  return [...matched, ...BASE_OPPORTUNITIES].slice(0, 4);
}

export function generateRecommendations(
  input: AssessmentInput
): Recommendations {
  const opportunities = matchOpportunities(input.biggest_problem);

  return {
    summary: `${input.business_name} is a ${input.industry.toLowerCase()} business in ${input.country} with ${input.employee_count} employees. Based on your biggest challenge — "${input.biggest_problem}" — and your 30-day goal — "${input.desired_outcome}" — we identified ${opportunities.length} AI opportunities and built a 30-day roadmap to get you there.`,

    opportunities,

    roadmap: [
      {
        week: 1,
        focus: "Map and measure",
        actions: [
          `Document how "${input.biggest_problem}" happens today: who touches it, how long it takes, what it costs.`,
          `Audit your current tools (${input.current_tools}) for unused automation features.`,
          "Pick one narrow, repetitive task as your first AI win.",
        ],
      },
      {
        week: 2,
        focus: "First AI win",
        actions: [
          "Deploy your first AI agent on the task chosen in week 1.",
          "Run it side-by-side with the manual process to build trust.",
          "Track time saved and errors caught.",
        ],
      },
      {
        week: 3,
        focus: "Expand and connect",
        actions: [
          "Connect the AI agent to your existing tools so data flows automatically.",
          "Add a second agent targeting your next-biggest bottleneck.",
          "Train your team on reviewing and approving AI output.",
        ],
      },
      {
        week: 4,
        focus: "Review and scale",
        actions: [
          `Measure progress against your goal: "${input.desired_outcome}".`,
          "Keep what worked, cut what didn't, and set next month's targets.",
          "Plan the next agent in your AI workforce.",
        ],
      },
    ],

    agents: AGENT_LIBRARY,
  };
}
