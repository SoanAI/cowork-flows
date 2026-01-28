"use client"

import { useParams } from "next/navigation"
import { useState } from "react"
import { workflows } from "../../data/workflows"


export default function WorkflowDetailPage() {
  const params = useParams()
  const id = params.id as string

  const workflow = workflows.find((w) => w.id === id)
  const [copied, setCopied] = useState(false)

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
      {/* Title */}
      <div>
        <h1 className="text-lg font-medium text-zinc-100">
          {workflow.title}
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          {workflow.description}
        </p>
      </div>

      {/* Meta */}
      <div className="text-xs text-zinc-500">
        {workflow.tags.join(" · ")} · {workflow.difficulty}
      </div>

      {/* Prompt */}
      <div className="border border-zinc-800 rounded-md bg-[#151517]">
        <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800">
          <span className="text-xs text-zinc-400">
            Cowork prompt
          </span>
          <button
            onClick={copyPrompt}
            className="text-xs px-2 py-1 rounded border border-zinc-700 hover:border-orange-500/60 text-zinc-300"
          >
            {copied ? "Copied" : "Copy prompt"}
          </button>
        </div>

        <pre className="p-4 text-sm text-zinc-200 whitespace-pre-wrap">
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
    </div>
  )
}
