import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const Chatbox = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex w-full max-w-[520px] flex-col rs-scroll font-[family-name:var(--font-rs)]",
        className
      )}
      {...props}
    />
  )
)
Chatbox.displayName = "Chatbox"

const ChatboxMessages = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      role="log"
      aria-live="polite"
      className={cn(
        "flex h-36 flex-col justify-end overflow-y-auto px-2 py-1 text-base leading-5",
        className
      )}
      {...props}
    />
  )
)
ChatboxMessages.displayName = "ChatboxMessages"

const chatLineVariants = cva("", {
  variants: {
    channel: {
      game: "text-black",
      public: "text-[#0000ff]",
      private: "text-[#00ffff] [text-shadow:_1px_1px_0_#000]",
      clan: "text-[#7f0000]",
      trade: "text-[#800080]",
    },
  },
  defaultVariants: {
    channel: "game",
  },
})

export interface ChatboxLineProps
  extends React.HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof chatLineVariants> {
  name?: string
}

const ChatboxLine = React.forwardRef<HTMLParagraphElement, ChatboxLineProps>(
  ({ className, channel, name, children, ...props }, ref) => (
    <p ref={ref} className={cn("break-words", className)} {...props}>
      {name && (
        <span className={channel === "private" ? chatLineVariants({ channel }) : "text-black"}>
          {channel === "private" ? `From ${name}` : name}:{" "}
        </span>
      )}
      <span className={chatLineVariants({ channel })}>{children}</span>
    </p>
  )
)
ChatboxLine.displayName = "ChatboxLine"

export interface ChatboxInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  name?: string
}

const ChatboxInput = React.forwardRef<HTMLInputElement, ChatboxInputProps>(
  ({ className, name = "Player", ...props }, ref) => (
    <label className="flex items-center gap-1 border-t border-[#7f6a4a] px-2 py-0.5 text-base text-black">
      <span>{name}:</span>
      <input
        ref={ref}
        className={cn(
          "min-w-0 flex-1 bg-transparent text-[#0000ff] caret-[#0000ff] outline-none placeholder:text-[#0000ff]",
          className
        )}
        placeholder="*"
        {...props}
      />
    </label>
  )
)
ChatboxInput.displayName = "ChatboxInput"

const ChatboxTabs = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      role="tablist"
      className={cn("flex border-t-2 border-black bg-[#3e3529]", className)}
      {...props}
    />
  )
)
ChatboxTabs.displayName = "ChatboxTabs"

export interface ChatboxTabProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean
  /** OSRS filter label under the tab name, e.g. "On", "Friends", "Off". */
  status?: string
}

const ChatboxTab = React.forwardRef<HTMLButtonElement, ChatboxTabProps>(
  ({ className, active, status, children, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      role="tab"
      aria-selected={active}
      className={cn(
        "flex flex-1 flex-col items-center border-r-2 border-black px-1 py-0.5 text-sm leading-4 text-white transition-none cursor-pointer last:border-r-0 shadow-[inset_1px_1px_0_rgba(255,255,255,0.08),inset_-1px_-1px_0_rgba(0,0,0,0.5)] hover:text-[#ffff00] aria-selected:shadow-[inset_-1px_-1px_0_rgba(255,255,255,0.1),inset_1px_1px_0_rgba(0,0,0,0.6)] aria-selected:bg-[#2b251c]",
        className
      )}
      {...props}
    >
      <span className="font-[family-name:var(--font-rs-bold)]">{children}</span>
      {status && <span className="text-[#00ff00]">{status}</span>}
    </button>
  )
)
ChatboxTab.displayName = "ChatboxTab"

export {
  Chatbox,
  ChatboxMessages,
  ChatboxLine,
  ChatboxInput,
  ChatboxTabs,
  ChatboxTab,
  chatLineVariants,
}
