export const project = {
  "slug": "prompt-ab-testing-platform",
  "name": "Prompt A/B Testing Platform",
  "tagline": "Compare prompts with automated trials, judge scoring, confidence, and cost estimates.",
  "accent": "#b45309",
  "secondary": "#2563eb",
  "persona": "AI builders who need evidence instead of prompt vibes",
  "repoPitch": "Operational prompt testing harness with task suites, repeated trials, LLM-as-judge scoring, confidence intervals, and cost reporting.",
  "roleFit": "Shows output optimization, evaluation design, statistical thinking, and production-minded prompt engineering.",
  "inputLabel": "Describe the task and two prompt ideas",
  "sampleInput": "Task: classify messy bug reports. Prompt A: short direct classifier. Prompt B: rubric-first classifier.",
  "cta": "Run comparison",
  "stages": [
    "Create randomized task trials",
    "Run Prompt A and Prompt B",
    "Judge outputs with a rubric",
    "Calculate win rates",
    "Estimate confidence interval",
    "Report cost and recommendation"
  ],
  "outputs": [
    {
      "label": "Winner",
      "text": "Prompt B wins 64 percent of trials because the rubric reduces vague labels."
    },
    {
      "label": "Confidence",
      "text": "Estimated 95 percent interval: +8 to +22 points over Prompt A."
    },
    {
      "label": "Cost",
      "text": "Projected evaluation cost: $3.42 per 100 comparisons with current model prices."
    }
  ],
  "stack": [
    "TypeScript",
    "Evaluation harness",
    "LLM-as-judge",
    "Statistics helpers",
    "Cost modeling"
  ],
  "architecture": "Task suite -> prompt runner -> judge rubric -> score table -> interval calculator -> recommendation report"
} as const;
