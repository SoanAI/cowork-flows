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
          Featured workflows
        </div>

        <div className="grid gap-3">
          {featured.map((w) => (
            <Link
              key={w.id}
              href={`/workflows/${w.id}`}
              className="
                block
                rounded-md
                border border-zinc-800
                bg-[#151517]
                px-4 py-3
                hover:bg-[#1a1a1d]
                transition
              "
            >
              <div className="text-sm font-medium text-zinc-100">
                {w.title}
              </div>
              <div className="text-sm text-zinc-400">
                {w.description}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* All workflows */}
      <section className="space-y-3">
        <div className="text-xs uppercase tracking-wide text-zinc-500">
          All workflows
        </div>

        <div className="grid gap-3">
          {filtered.map((w) => (
            <Link
              key={w.id}
              href={`/workflows/${w.id}`}
              className="
                block
                rounded-md
                border border-zinc-800
                bg-[#151517]
                px-4 py-3
                hover:bg-[#1a1a1d]
                transition
              "
            >
              <div className="text-sm font-medium text-zinc-100">
                {w.title}
              </div>

              <div className="text-sm text-zinc-400">
                {w.description}
              </div>

              <div className="mt-1 text-xs text-zinc-500">
                {w.tags.join(" · ")} · {w.difficulty}
              </div>
            </Link>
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
