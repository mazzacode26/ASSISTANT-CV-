import React, { useEffect, useRef, useState } from "react";
import { Mic, MicOff, PhoneOff, Send, Volume2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { Language, UiCopy } from "../data/arthurProfile";
import type { JarvisConnectionState, TranscriptEntry } from "../hooks/useJarvisLive";

interface JarvisConsoleProps {
  copy: UiCopy["jarvis"];
  language: Language;
  status: JarvisConnectionState;
  isMuted: boolean;
  isSpeaking: boolean;
  micAvailable: boolean;
  errorMessage: string | null;
  transcripts: TranscriptEntry[];
  audioLevel: number;
  onStart: (prompt?: string) => void;
  onEnd: () => void;
  onToggleMute: () => void;
  onSendText: (text: string) => void;
}

export function JarvisConsole({
  copy,
  status,
  isMuted,
  isSpeaking,
  micAvailable,
  errorMessage,
  transcripts,
  audioLevel,
  onStart,
  onEnd,
  onToggleMute,
  onSendText,
}: JarvisConsoleProps) {
  const [draft, setDraft] = useState("");
  const transcriptEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [transcripts]);

  const isConnected = status === "connected";
  const isConnecting = status === "connecting";

  const statusLabel = (() => {
    if (isConnecting) return copy.statusConnecting;
    if (isConnected) {
      if (isSpeaking) return copy.statusSpeaking;
      if (isMuted) return copy.statusMuted;
      return copy.statusListening;
    }
    return copy.statusIdle;
  })();

  const ringScaleOuter = isConnected ? 1 + audioLevel * 0.24 : 1;
  const ringScaleMid = isConnected ? 1 + audioLevel * 0.14 : 1;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onSendText(draft);
    setDraft("");
  };

  return (
    <div
      id="jarvis-console"
      className="flex h-full flex-col justify-between rounded-2xl border border-stone-900/10 bg-[#FDFBF7] p-6 sm:p-8"
    >
      {/* Top Identity & Live State */}
      <div>
        <div className="flex items-start justify-between gap-4 border-b border-stone-900/8 pb-5">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-900">
              {copy.title}
            </h2>
            <p className="mt-1 text-xs font-medium text-stone-500">
              {copy.subtitle}
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-stone-600">
            {isConnected && (
              <span
                className={`h-2 w-2 rounded-full ${
                  isSpeaking ? "bg-[#1B2A4A]" : isMuted ? "bg-stone-400" : "bg-emerald-700"
                }`}
                aria-hidden="true"
              />
            )}
            <span className="whitespace-nowrap">{statusLabel}</span>
          </div>
        </div>

        {/* Minimalist Acoustic Ring & Action Trigger */}
        <div className="my-7 flex flex-col items-center text-center">
          <div className="relative flex h-40 w-40 items-center justify-center">
            {/* Outer breathing acoustic circle */}
            <div
              className="pointer-events-none absolute inset-0 rounded-full border border-[#1B2A4A]/15 transition-transform duration-150 ease-out"
              style={{
                transform: `scale(${ringScaleOuter})`,
                opacity: isConnected ? 0.9 : 0.45,
              }}
            />
            {/* Middle concentric ring */}
            <div
              className="pointer-events-none absolute inset-3 rounded-full border border-stone-900/10 bg-[#F3EFE6]/60 transition-transform duration-150 ease-out"
              style={{
                transform: `scale(${ringScaleMid})`,
              }}
            />
            {/* Core tactile button */}
            <button
              type="button"
              onClick={() => (isConnected ? onEnd() : onStart())}
              disabled={isConnecting}
              aria-label={isConnected ? copy.disconnect : copy.connect}
              className={`relative z-10 flex h-24 w-24 cursor-pointer flex-col items-center justify-center rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B2A4A] ${
                isConnected
                  ? "bg-[#1B2A4A] text-[#FAF7F2] hover:bg-[#121d35]"
                  : "border border-stone-900/15 bg-[#FAF7F2] text-stone-900 hover:border-[#1B2A4A]/50 hover:bg-[#F3EFE6]"
              } disabled:cursor-wait disabled:opacity-60`}
            >
              {isConnected ? (
                isSpeaking ? (
                  <Volume2 className="h-7 w-7" strokeWidth={1.6} />
                ) : (
                  <Mic className="h-7 w-7" strokeWidth={1.6} />
                )
              ) : (
                <Mic className="h-7 w-7 text-[#1B2A4A]" strokeWidth={1.6} />
              )}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {!isConnected ? (
              <button
                type="button"
                onClick={() => onStart()}
                disabled={isConnecting}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#1B2A4A] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors duration-200 hover:bg-[#121d35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A4A] disabled:opacity-60"
              >
                <Mic className="h-4 w-4" />
                <span>{isConnecting ? copy.statusConnecting : copy.connect}</span>
              </button>
            ) : (
              <>
                {micAvailable && (
                  <button
                    type="button"
                    onClick={onToggleMute}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-stone-900/15 bg-[#FAF7F2] px-4 py-2 text-sm font-medium text-stone-800 transition-colors duration-200 hover:bg-[#F3EFE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A4A]"
                  >
                    {isMuted ? (
                      <>
                        <MicOff className="h-4 w-4 text-stone-500" />
                        <span>{copy.unmute}</span>
                      </>
                    ) : (
                      <>
                        <Mic className="h-4 w-4 text-[#1B2A4A]" />
                        <span>{copy.mute}</span>
                      </>
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onEnd}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-stone-900/15 bg-stone-900 px-4 py-2 text-sm font-medium text-[#FAF7F2] transition-colors duration-200 hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
                >
                  <PhoneOff className="h-4 w-4" />
                  <span>{copy.disconnect}</span>
                </button>
              </>
            )}
          </div>

          {errorMessage && (
            <p
              role="alert"
              className="mt-3 max-w-md rounded-lg border border-red-900/15 bg-red-50/70 px-3.5 py-2 text-xs text-red-900"
            >
              {errorMessage}
            </p>
          )}
        </div>

        {/* Live Transcript Feed */}
        <div className="mb-5 h-36 overflow-y-auto rounded-xl border border-stone-900/8 bg-[#FAF7F2] p-4">
          {transcripts.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="text-xs leading-relaxed text-stone-500">
                {copy.greetingNote}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <AnimatePresence initial={false}>
                {transcripts.map((entry) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18 }}
                    className={`text-xs leading-relaxed ${
                      entry.role === "user"
                        ? "text-stone-500"
                        : "font-medium text-stone-900"
                    }`}
                  >
                    <span className="mr-2 font-tabular text-[11px] uppercase tracking-wider text-stone-400">
                      {entry.role === "user" ? "You" : "Jarvis"}
                    </span>
                    <span>{entry.text}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={transcriptEndRef} />
            </div>
          )}
        </div>
      </div>

      {/* Quick Prompts & Direct Written Input */}
      <div className="space-y-3">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {copy.quickPrompts.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onSendText(item.prompt)}
              className="min-h-[38px] cursor-pointer truncate rounded-lg border border-stone-900/10 bg-[#F3EFE6]/70 px-3 py-2 text-left text-xs font-medium text-stone-800 transition-colors duration-200 hover:border-[#1B2A4A]/35 hover:bg-[#F3EFE6] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1B2A4A]"
            >
              {item.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={copy.inputPlaceholder}
            aria-label={copy.inputPlaceholder}
            className="min-h-[42px] w-full rounded-lg border border-stone-900/12 bg-[#FAF7F2] px-3.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#1B2A4A] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            aria-label={copy.send}
            className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#1B2A4A] px-4 py-2 text-xs font-medium text-[#FAF7F2] transition-colors duration-200 hover:bg-[#121d35] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{copy.send}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
