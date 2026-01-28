import "./globals.css"
import Link from "next/link"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-[#0f0f10] text-zinc-200 antialiased">
        <div className="min-h-screen flex flex-col">
          {/* Top bar */}
          <header className="border-b border-zinc-800">
            <div className="max-w-5xl mx-auto px-4 h-12 flex items-center justify-between">
              <Link
                href="/"
                className="text-sm font-medium text-zinc-200 hover:text-white"
              >
                Claude Cowork Hub
              </Link>

              <span className="text-xs text-zinc-500">
                Workflow directory
              </span>
            </div>
          </header>

          {/* Page content */}
          <main className="flex-1">
            <div className="max-w-5xl mx-auto px-4 py-8">
              {children}
            </div>
          </main>

          {/* Footer */}
          <footer className="border-t border-zinc-800">
            <div className="max-w-5xl mx-auto px-4 py-4 text-xs text-zinc-500">
              For Claude Cowork users · Built by @indieshipx247
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
