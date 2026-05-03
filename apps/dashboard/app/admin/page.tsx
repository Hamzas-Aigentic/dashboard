"use client"

import { useState } from "react"
import { ContextSidebar } from "@/components/context-sidebar"
import { MarkdownEditor } from "@/components/markdown-editor"
import { FILE_GROUPS } from "@/lib/files"

const DEFAULT_PATH = FILE_GROUPS[0].files[0].path

export default function AdminPage() {
  const [activePath, setActivePath] = useState<string>(DEFAULT_PATH)

  return (
    <div className="grid gap-6 grid-cols-1 lg:grid-cols-[280px_1fr]">
      <aside>
        <ContextSidebar activePath={activePath} onSelect={setActivePath} />
      </aside>
      <section>
        <MarkdownEditor key={activePath} path={activePath} />
      </section>
    </div>
  )
}
