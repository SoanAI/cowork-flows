"use client"

import { useParams } from "next/navigation"
import { useState } from "react"
import { workflows } from "../../data/workflows"
import Link from "next/link"

const whenToUseMap: Record<string, string[]> = {
  receipts: [
    "You have a folder full of receipt photos",
    "You need to submit expenses quickly",
    "Manual entry is taking too long",
  ],
  downloads: [
    "Your Downloads folder is messy",
    "You waste time searching for files",
    "You want automatic file cleanup",
  ],
  notes: [
    "Your notes are scattered across files",
    "You need a structured report fast",
    "You don’t want to manually organize content",
  ],
}

const timeSavedMap: Record<string, string> = {
  receipts: "⏱ Saves ~20–40 minutes",
  downloads: "⏱ Saves ~10–20 minutes",
  notes: "⏱ Saves ~30–60 minutes",
}

export default function WorkflowDetailPage() {
  const params = useParams()
  const id = params.id as string

  const workflow = workflows.find((w) => w.id === id)
  const [copied, setCopied] = useState(false)
  const [feedback, setFeedback] = useState("")
  const [submitted, setSubmitted] = useState(false)


  if (!workflow) {
    return (
      <div className="text-sm text-zinc-500">
        Workflow not found.
      </div>
    )
  }

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(workflow.prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="space-y-8">
    <Link
        href="/"
        className="text-sm text-zinc-400 hover:text-zinc-200"
>
        ← All workflows
    </Link>

      {/* Title */}
      <div>
<h1 className="text-3xl font-semibold">
  {workflow.title}
</h1>

<div className="mt-4 flex flex-col gap-2 sm:flex-row">
  <button
    onClick={copyPrompt}
    className="rounded-md bg-white px-4 py-2 text-sm font-medium text-black hover:bg-zinc-200"
  >
    ▶ Run this workflow
  </button>

  <a
    href="https://claude.ai"
    target="_blank"
    rel="noopener noreferrer"
    className="rounded-md border border-zinc-700 px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800"
  >
    Open Claude
  </a>
</div>

<p className="mt-3 text-sm text-zinc-400">
  {timeSavedMap[workflow.id] || "⏱ Saves ~15–30 minutes"}
</p>
<div className="mt-4 rounded-md border border-zinc-800 bg-[#101012] p-4">
  <p className="mb-3 text-xs text-zinc-400">
    Claude will ask for inputs like these when you run the workflow:
  </p>

  <div className="space-y-3">
    <div>
      <label className="mb-1 block text-xs text-zinc-500">
        Select files or folder
      </label>
      <input
        type="file"
        disabled
        className="w-full cursor-not-allowed rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-500"
      />
    </div>

    <div>
      <label className="mb-1 block text-xs text-zinc-500">
        Optional instructions
      </label>
      <input
        type="text"
        disabled
        placeholder="e.g. Group by month, exclude personal receipts"
        className="w-full cursor-not-allowed rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-500"
      />
    </div>
  </div>
</div>

<div className="mt-6">
  <h3 className="text-sm font-medium text-zinc-300">
    When should I use this?
  </h3>

  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-400">
    {(whenToUseMap[workflow.id] || [
      "You want to automate a repetitive task",
      "You’re spending too much time doing this manually",
      "You want a faster, more reliable workflow",
    ]).map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
</div>


        <p className="mt-1 text-sm text-zinc-400">
          {workflow.description}
        </p>
      </div>

      {/* Meta */}
      <div className="text-xs text-zinc-500">
        {workflow.tags.join(" · ")} · {workflow.difficulty}
      </div>

<div className="mt-6 rounded-lg border border-zinc-800 bg-[#121214]">
  {/* Prompt header */}
  <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2">
    <span className="text-xs text-zinc-400">
      Ready-to-use Claude Cowork workflow
    </span>

    <button
      onClick={copyPrompt}
      className="text-xs font-medium text-zinc-300 hover:text-white"
    >
      {copied ? "Copied ✓" : "Copy prompt"}
    </button>
  </div>

  {/* Prompt content */}
  <pre className="whitespace-pre-wrap px-4 py-4 text-sm leading-relaxed text-zinc-100">
{workflow.prompt}
  </pre>
</div>


      {/* Usage */}
      <div className="text-sm text-zinc-400">
        <div className="mb-1">How to use:</div>
        <ol className="list-decimal list-inside space-y-1">
          <li>Paste this prompt into Claude Cowork</li>
          <li>Grant access to the requested folder</li>
          <li>Wait for Claude to finish</li>
        </ol>
      </div>
      <div className="mt-10 rounded-md border border-zinc-800 bg-[#0f0f11] p-4">
  <h3 className="text-sm font-medium text-zinc-300">
    What workflow do you wish existed here?
  </h3>

  <p className="mt-1 text-xs text-zinc-500">
    Tell us what you wanted to automate but couldn’t find.
  </p>

  {submitted ? (
    <p className="mt-3 text-sm text-zinc-400">
      Thanks — this helps us decide what to build next.
    </p>
  ) : (
    <>
      <textarea
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="e.g. Automatically rename invoices and email them to my accountant"
        className="mt-3 w-full rounded-md border border-zinc-700 bg-zinc-900 p-2 text-sm text-zinc-100 placeholder:text-zinc-600"
        rows={3}
      />

      <button
        onClick={() => setSubmitted(true)}
        className="mt-3 rounded-md border border-zinc-700 px-3 py-1.5 text-sm text-zinc-300 hover:bg-zinc-800"
      >
        Submit feedback
      </button>
    </>
  )}
</div>

    </div>
  )
}
