"use client"

import { useState } from "react"
import Link from "next/link"
import { workflows } from "./data/workflows"

export default function HomePage() {
  const [query, setQuery] = useState("")

  const filtered = workflows.filter((w) => {
    const q = query.toLowerCase()
    return (
      w.title.toLowerCase().includes(q) ||
      w.description.toLowerCase().includes(q) ||
      w.tags.join(" ").toLowerCase().includes(q)
    )
  })

  const featured = workflows.slice(0, 2)

  return (
    <div className="space-y-12">
      {/* Search */}
      <div>
        <input
          autoFocus
         placeholder="Search Cowork workflows… receipts, files, research"
         
           value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="
            w-full
            rounded-md
            bg-[#151517]
            border border-zinc-800
            px-4 py-3
            text-sm
            text-zinc-200
            placeholder-zinc-500
            focus:outline-none
            focus:border-orange-500/60
          "
        />
      </div>

      {/* Featured */}
      <section className="space-y-3">
        <div className="text-xs uppercase tracking-wide text-zinc-500">
         <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wide">
           Popular Cowork workflows
        </h2>

        </div>

      <div className="grid gap-3">
      {filtered.map((w) => (
    <div
    key={w.id}
    className="py-4 border-b border-zinc-800"
    >
    <Link
      href={`/workflows/${w.id}`}
      className="block text-lg font-medium text-zinc-100 hover:underline"
    >
      {w.title}
    </Link>

    <p className="mt-1 text-sm text-zinc-400">
      {w.description}
    </p>

    <p className="mt-1 text-xs text-zinc-500">
      {w.tags.join(" · ")} · {w.difficulty}
    </p>
  </div>
  ))}

        </div>

        {filtered.length === 0 && (
          <div className="text-sm text-zinc-500">
            No workflows match your search.
          </div>
        )}
      </section>
    </div>
  )
}
