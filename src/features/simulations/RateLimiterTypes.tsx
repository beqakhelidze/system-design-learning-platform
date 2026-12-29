"use client";

import { useMemo, useRef, useState } from "react";
import {
  getWindowRemainingMs,
  type RateLimiterAction,
} from "@/lib/simulation/rateLimiter";
import {
  createLimiterState,
  replayLimiterActions,
  type RateLimiterKind,
  type RateLimiterViewState,
} from "@/lib/simulation/rateLimiters";

const DEFAULT_LIMIT = 5;
const DEFAULT_WINDOW_SECONDS = 10;
const MAX_LIMIT = 8;

const limiterTypes: {
  id: RateLimiterKind;
  label: string;
  summary: string;
}[] = [
  {
    id: "fixed-window",
    label: "Fixed window",
    summary:
      "Counts requests in a fixed clock window. The counter resets when the window ends.",
  },
  {
    id: "sliding-window",
    label: "Sliding window",
    summary:
      "Counts only the requests from the last window length, so the limit moves with time.",
  },
  {
    id: "token-bucket",
    label: "Token bucket",
    summary:
      "Each request spends a token. Tokens refill over time, up to the bucket size.",
  },
];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function getDemoActions(limit: number, windowMs: number): RateLimiterAction[] {
  const requests = Array.from({ length: limit + 1 }, () => [
    { type: "request" as const },
    { type: "advance" as const, deltaMs: 200 },
  ]).flat();

  return [
    ...requests,
    { type: "advance", deltaMs: windowMs },
    { type: "request" },
  ];
}

function Meter({
  value,
  max,
  label,
}: {
  value: number;
  max: number;
  label: string;
}) {
  const percent = max === 0 ? 0 : Math.max(0, Math.min(100, (value / max) * 100));

  return (
    <div className="flex items-end gap-4">
      <div
        className="relative h-24 w-14 border border-border bg-background"
        aria-hidden="true"
      >
        <div
          className="absolute inset-x-0 bottom-0 bg-accent transition-[height] duration-[var(--duration-move)] motion-reduce:transition-none"
          style={{ height: `${percent}%` }}
        />
      </div>
      <p className="pb-1 text-sm text-foreground">{label}</p>
    </div>
  );
}

function SlotRow({ filled, total }: { filled: number; total: number }) {
  return (
    <div className="flex flex-wrap gap-2" aria-hidden="true">
      {Array.from({ length: total }, (_, index) => {
        const isFilled = index < filled;

        return (
          <span
            key={index}
            className={`h-6 w-6 border transition-[background-color,border-color] duration-[var(--duration-fast)] motion-reduce:transition-none ${
              isFilled ? "border-accent bg-accent" : "border-border bg-background"
            }`}
          />
        );
      })}
    </div>
  );
}

function SlidingTimeline({
  nowMs,
  windowMs,
  timestamps,
  history,
}: {
  nowMs: number;
  windowMs: number;
  timestamps: number[];
  history: number[];
}) {
  const axisEnd = Math.max(nowMs, windowMs);
  const windowStart = Math.max(0, nowMs - windowMs);
  const active = new Set(timestamps);

  return (
    <div className="mt-3">
      <div className="relative h-9 border border-border bg-background">
        <div
          className="absolute inset-y-0 bg-rail transition-[left,width] duration-[var(--duration-move)] motion-reduce:transition-none"
          style={{
            left: `${(windowStart / axisEnd) * 100}%`,
            width: `${((nowMs - windowStart) / axisEnd) * 100}%`,
          }}
        />
        {history.map((timestamp, index) => {
          const inside = active.has(timestamp);

          return (
            <span
              key={`${timestamp}-${index}`}
              className={`absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 transition-[left,background-color,opacity] duration-[var(--duration-move)] motion-reduce:transition-none ${
                inside ? "bg-accent opacity-100" : "bg-muted opacity-40"
              }`}
              style={{ left: `${(timestamp / axisEnd) * 100}%` }}
            />
          );
        })}
        <span
          className="absolute inset-y-0 w-px bg-foreground transition-[left] duration-[var(--duration-move)] motion-reduce:transition-none"
          style={{ left: `${(nowMs / axisEnd) * 100}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-muted">
        Shaded band is the current window. Dark marks are counted. Faded marks
        have left the window.
      </p>
    </div>
  );
}

function LimiterVisual({
  state,
  limit,
  windowMs,
}: {
  state: RateLimiterViewState;
  limit: number;
  windowMs: number;
}) {
  if (state.kind === "fixed-window") {
    const elapsedMs = state.nowMs - state.windowStartMs;
    const progress = Math.min(100, (elapsedMs / windowMs) * 100);

    return (
      <div>
        <p className="text-sm text-muted">
          Current window counter: {state.count} / {limit}
        </p>
        <div className="mt-2">
          <SlotRow filled={state.count} total={limit} />
        </div>
        <div className="mt-3 h-2 border border-border bg-background" aria-hidden="true">
          <div
            className="h-full bg-accent transition-[width] duration-[var(--duration-move)] motion-reduce:transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-muted">
          Window progress. When this bar fills, the counter resets.
        </p>
      </div>
    );
  }

  if (state.kind === "sliding-window") {
    return (
      <div>
        <p className="text-sm text-muted">
          Requests still inside the sliding window: {state.timestamps.length} /{" "}
          {limit}
        </p>
        <SlidingTimeline
          nowMs={state.nowMs}
          windowMs={windowMs}
          timestamps={state.timestamps}
          history={state.history}
        />
      </div>
    );
  }

  return (
    <Meter
      value={state.tokens}
      max={limit}
      label={`${state.tokens.toFixed(1)} of ${limit} tokens`}
    />
  );
}

export function RateLimiterTypes({ kind }: { kind: RateLimiterKind }) {
  const [limit, setLimit] = useState(DEFAULT_LIMIT);
  const [windowSeconds, setWindowSeconds] = useState(DEFAULT_WINDOW_SECONDS);
  const [actions, setActions] = useState<RateLimiterAction[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const playIdRef = useRef(0);

  const config = useMemo(
    () => ({
      limit,
      windowMs: windowSeconds * 1000,
    }),
    [limit, windowSeconds],
  );

  const state = useMemo(
    () =>
      actions.length === 0
        ? createLimiterState(kind, config)
        : replayLimiterActions(kind, config, actions),
    [actions, config, kind],
  );

  const selectedType = limiterTypes.find((type) => type.id === kind);
  const lastAction = actions.at(-1);
  const titleId = `rate-limiter-${kind}-title`;

  function stopPlayback() {
    playIdRef.current += 1;
    setIsPlaying(false);
  }

  function reset(nextLimit = limit, nextWindow = windowSeconds) {
    stopPlayback();
    setLimit(nextLimit);
    setWindowSeconds(nextWindow);
    setActions([]);
  }

  function record(action: RateLimiterAction) {
    if (isPlaying) {
      return;
    }

    setActions((current) => [...current, action]);
  }

  async function playSequence(sequence: RateLimiterAction[]) {
    if (isPlaying || sequence.length === 0) {
      return;
    }

    const playId = playIdRef.current + 1;
    playIdRef.current = playId;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    setIsPlaying(true);
    setActions([]);

    if (reduceMotion) {
      setActions(sequence);
      setIsPlaying(false);
      return;
    }

    for (let index = 1; index <= sequence.length; index += 1) {
      await new Promise((resolve) => {
        window.setTimeout(resolve, 400);
      });

      if (playIdRef.current !== playId) {
        return;
      }

      setActions(sequence.slice(0, index));
    }

    setIsPlaying(false);
  }

  return (
    <section
      aria-labelledby={titleId}
      className="mt-4 border border-border bg-surface p-3 sm:p-4"
    >
      <h3
        id={titleId}
        className="text-base font-semibold tracking-tight text-foreground"
      >
        {selectedType?.label} diagram
      </h3>

      <div className="mt-3">
        <LimiterVisual state={state} limit={limit} windowMs={config.windowMs} />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => record({ type: "request" })}
          disabled={isPlaying}
          className="border border-accent bg-accent px-3 py-2 text-sm text-surface disabled:opacity-50"
        >
          Send request
        </button>
        <button
          type="button"
          onClick={() => record({ type: "advance", deltaMs: 1000 })}
          disabled={isPlaying}
          className="border border-border bg-background px-3 py-2 text-sm text-foreground disabled:opacity-50"
        >
          Advance 1 second
        </button>
        <button
          type="button"
          onClick={() => {
            void playSequence(getDemoActions(limit, config.windowMs));
          }}
          disabled={isPlaying}
          className="border border-border bg-background px-3 py-2 text-sm text-foreground disabled:opacity-50"
        >
          Play demo
        </button>
        <button
          type="button"
          onClick={() => {
            void playSequence(actions);
          }}
          disabled={actions.length === 0 || isPlaying}
          className="border border-border bg-background px-3 py-2 text-sm text-foreground disabled:opacity-50"
        >
          Replay
        </button>
        <button
          type="button"
          onClick={() => reset()}
          className="border border-border bg-background px-3 py-2 text-sm text-foreground"
        >
          Reset
        </button>
      </div>

      <p className="mt-3 font-mono text-sm text-foreground">
        Accepted {state.accepted} · Rejected {state.rejected} · Time{" "}
        {Math.floor(state.nowMs / 1000)}s
        {state.kind === "fixed-window"
          ? ` · Window left ${Math.ceil(getWindowRemainingMs(state, config) / 1000)}s`
          : ""}
      </p>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="text-sm text-foreground">
          Request limit
          <input
            type="number"
            min={1}
            max={MAX_LIMIT}
            value={limit}
            onChange={(event) =>
              reset(
                clamp(Number(event.target.value) || 1, 1, MAX_LIMIT),
                windowSeconds,
              )
            }
            className="mt-1 w-full border border-border bg-background px-2 py-1.5 font-mono text-sm"
          />
        </label>
        <label className="text-sm text-foreground">
          Window length in seconds
          <input
            type="number"
            min={1}
            max={60}
            value={windowSeconds}
            onChange={(event) =>
              reset(limit, clamp(Number(event.target.value) || 1, 1, 60))
            }
            className="mt-1 w-full border border-border bg-background px-2 py-1.5 font-mono text-sm"
          />
        </label>
      </div>

      <p
        className={`mt-3 text-sm leading-6 ${
          lastAction?.type === "advance"
            ? "text-foreground"
            : state.lastDecision === "rejected"
              ? "text-rejected"
              : state.lastDecision === "accepted"
                ? "text-accepted"
                : "text-foreground"
        }`}
        aria-live="polite"
      >
        {lastAction?.type === "advance" &&
        state.kind === "fixed-window" &&
        state.windowReset
          ? "The fixed window reset, so the counter returned to 0."
          : lastAction?.type === "advance"
            ? "Time advanced. The limiter state updated for the new clock."
            : state.lastDecision === "accepted"
              ? "Accepted: this request stayed inside the limit."
              : state.lastDecision === "rejected"
                ? "Rejected: this request exceeded the limit."
                : "No requests have been sent in this run."}
      </p>
    </section>
  );
}
