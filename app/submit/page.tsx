"use client"

export default function SubmitWorkflowPage() {
  return (
    <div className="max-w-xl space-y-8">
      <div>
        <h1 className="text-lg font-medium text-zinc-100">
          Submit a Cowork workflow
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Share a useful Claude Cowork prompt or workflow.
          We’ll review and feature the best ones.
        </p>
      </div>

      <form
        action="https://formspree.io/f/XXXXXXXX"
        method="POST"
        className="space-y-6"
      >
        <div className="space-y-1">
          <label className="text-sm text-zinc-400">
            Workflow title
          </label>
          <input
            name="title"
            required
            className="w-full rounded-md bg-[#151517] border border-zinc-800 px-3 py-2 text-sm text-zinc-200"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm text-zinc-400">
            Short description
          </label>
          <input
            name="description"
            required
            className="w-full rounded-md bg-[#151517] border border-zinc-800 px-3 py-2 text-sm text-zinc-200"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm text-zinc-400">
            Full Cowork prompt
          </label>
          <textarea
            name="prompt"
            required
            rows={8}
            className="w-full rounded-md bg-[#151517] border border-zinc-800 px-3 py-2 text-sm text-zinc-200"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm text-zinc-400">
            Tags (comma separated)
          </label>
          <input
            name="tags"
            className="w-full rounded-md bg-[#151517] border border-zinc-800 px-3 py-2 text-sm text-zinc-200"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm text-zinc-400">
            Your X handle (optional)
          </label>
          <input
            name="credit"
            className="w-full rounded-md bg-[#151517] border border-zinc-800 px-3 py-2 text-sm text-zinc-200"
          />
        </div>

        <button
          type="submit"
          className="rounded-md border border-orange-500/40 px-4 py-2 text-sm text-orange-400 hover:border-orange-500"
        >
          Submit workflow
        </button>
      </form>
    </div>
  )
}
