"use client"

import { FILE_GROUPS } from "@/lib/files"
import { cn } from "@/lib/utils"
import { ScrollArea } from "@/components/ui/scroll-area"

type Props = {
  activePath: string | null
  onSelect: (path: string) => void
}

export function ContextSidebar({ activePath, onSelect }: Props) {
  return (
    <ScrollArea className="h-[calc(100vh-7rem)] border-r border-border pr-3">
      <div className="space-y-6 pb-8">
        {FILE_GROUPS.map((group) => (
          <div key={group.title} className="space-y-2">
            <div>
              <h3 className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">
                {group.title}
              </h3>
              <p className="text-xs text-muted-foreground/80 mt-0.5 leading-relaxed">
                {group.description}
              </p>
            </div>
            <ul className="space-y-0.5">
              {group.files.map((file) => {
                const active = file.path === activePath
                return (
                  <li key={file.path}>
                    <button
                      type="button"
                      onClick={() => onSelect(file.path)}
                      className={cn(
                        "w-full text-left px-2 py-1.5 rounded-md text-sm transition-colors",
                        "hover:bg-accent hover:text-accent-foreground",
                        active && "bg-accent text-accent-foreground font-medium"
                      )}
                    >
                      <div className="font-mono text-xs">{file.label}</div>
                      {file.hint && (
                        <div className="text-[11px] text-muted-foreground/80 leading-snug mt-0.5">
                          {file.hint}
                        </div>
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
