export type Workflow = {
  id: string
  title: string
  description: string
  tags: string[]
  difficulty: "Beginner" | "Pro"
  prompt: string
}

export const workflows: Workflow[] = [
  {
    id: "receipts",
    title: "Turn receipt photos into an expense spreadsheet",
    description:
      "Scan a folder of receipt images and generate a clean CSV expense report.",
    tags: ["Expenses", "Files"],
    difficulty: "Beginner",
    prompt: `
You are an expense automation assistant.

Scan every image in the selected folder.
Extract the following fields from each receipt:
- Date
- Vendor
- Amount
- Category

Create a clean CSV file with this data.
List any unreadable receipts separately.

Confirm when finished.
`.trim(),
  },
  {
    id: "downloads",
    title: "Auto-organize Downloads folder",
    description:
      "Sort messy downloads into folders by file type and content automatically.",
    tags: ["Files", "Cleanup"],
    difficulty: "Beginner",
    prompt: `
You are a file organization assistant.

Analyze every file in my Downloads folder.
Group files into folders based on type and content.
Create folders if they do not exist.
Do not delete any files.

Provide a summary of what was moved.
`.trim(),
  },
  {
    id: "notes",
    title: "Draft report from scattered notes",
    description:
      "Read multiple note files and generate a structured professional report.",
    tags: ["Writing", "Notes"],
    difficulty: "Beginner",
    prompt: `
You are a professional report writer.

Read all text and markdown files in the selected folder.
Identify key themes and insights.
Generate a structured report with:
- Executive summary
- Main sections
- Actionable conclusions

Ask me if anything important is missing.
`.trim(),
  },
  {
    id: "rename",
    title: "Batch rename files using content",
    description:
      "Rename files intelligently based on what’s inside them.",
    tags: ["Files", "Automation"],
    difficulty: "Pro",
    prompt: `
You are a file renaming assistant.

Rename all files using this format:
[date]_[short-descriptive-name]_[type]

Derive the descriptive name from file content.
Show a preview of old → new names before applying changes.
`.trim(),
  },
  {
    id: "research",
    title: "Parallel research using sub-agents",
    description:
      "Delegate research to multiple sub-agents and merge the results.",
    tags: ["Research", "Agents"],
    difficulty: "Pro",
    prompt: `
Create three sub-agents.

Agent 1: Research background and definitions.
Agent 2: Find recent examples and case studies.
Agent 3: Summarize pros, cons, and risks.

Merge all findings into one concise brief.
Cite sources where possible.
`.trim(),
  },
]
