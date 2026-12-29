import {
  advanceTime as advanceFixedWindow,
  createRateLimiterState,
  sendRequest as sendFixedWindow,
  type RateLimitDecision,
  type RateLimiterAction,
  type RateLimiterConfig,
} from "./rateLimiter.ts";

export type RateLimiterKind =
  | "fixed-window"
  | "sliding-window"
  | "token-bucket";

type BaseState = {
  nowMs: number;
  accepted: number;
  rejected: number;
  lastDecision: RateLimitDecision | null;
};

export type FixedWindowViewState = BaseState & {
  kind: "fixed-window";
  windowStartMs: number;
  count: number;
  windowReset: boolean;
};

export type SlidingWindowViewState = BaseState & {
  kind: "sliding-window";
  timestamps: number[];
  history: number[];
};

export type TokenBucketViewState = BaseState & {
  kind: "token-bucket";
  tokens: number;
  lastRefillMs: number;
};

export type RateLimiterViewState =
  | FixedWindowViewState
  | SlidingWindowViewState
  | TokenBucketViewState;

function recordDecision(
  state: BaseState,
  decision: RateLimitDecision,
): BaseState {
  return {
    ...state,
    accepted: state.accepted + (decision === "accepted" ? 1 : 0),
    rejected: state.rejected + (decision === "rejected" ? 1 : 0),
    lastDecision: decision,
  };
}

export function createLimiterState(
  kind: RateLimiterKind,
  config: RateLimiterConfig,
): RateLimiterViewState {
  if (kind === "fixed-window") {
    const state = createRateLimiterState(config);
    return { kind, ...state };
  }

  if (kind === "sliding-window") {
    return {
      kind,
      nowMs: 0,
      accepted: 0,
      rejected: 0,
      lastDecision: null,
      timestamps: [],
      history: [],
    };
  }

  return {
    kind: "token-bucket",
    nowMs: 0,
    accepted: 0,
    rejected: 0,
    lastDecision: null,
    tokens: config.limit,
    lastRefillMs: 0,
  };
}

function refillTokens(
  state: TokenBucketViewState,
  config: RateLimiterConfig,
  nowMs: number,
): TokenBucketViewState {
  const elapsedMs = Math.max(0, nowMs - state.lastRefillMs);
  const refill = (elapsedMs / config.windowMs) * config.limit;

  return {
    ...state,
    nowMs,
    tokens: Math.min(config.limit, state.tokens + refill),
    lastRefillMs: nowMs,
  };
}

export function sendLimiterRequest(
  state: RateLimiterViewState,
  config: RateLimiterConfig,
): RateLimiterViewState {
  if (state.kind === "fixed-window") {
    const next = sendFixedWindow(state, config);
    return { kind: "fixed-window", ...next };
  }

  if (state.kind === "sliding-window") {
    const timestamps = state.timestamps.filter(
      (timestamp) => timestamp > state.nowMs - config.windowMs,
    );

    if (timestamps.length < config.limit) {
      return {
        kind: "sliding-window",
        ...recordDecision(state, "accepted"),
        timestamps: [...timestamps, state.nowMs],
        history: [...state.history, state.nowMs],
      };
    }

    return {
      kind: "sliding-window",
      ...recordDecision(state, "rejected"),
      timestamps,
      history: state.history,
    };
  }

  const refilled = refillTokens(state, config, state.nowMs);

  if (refilled.tokens >= 1) {
    return {
      ...refilled,
      ...recordDecision(refilled, "accepted"),
      tokens: refilled.tokens - 1,
    };
  }

  return {
    ...refilled,
    ...recordDecision(refilled, "rejected"),
  };
}

export function advanceLimiterTime(
  state: RateLimiterViewState,
  config: RateLimiterConfig,
  deltaMs: number,
): RateLimiterViewState {
  const nowMs = state.nowMs + deltaMs;

  if (state.kind === "fixed-window") {
    const next = advanceFixedWindow(state, config, deltaMs);
    return { kind: "fixed-window", ...next };
  }

  if (state.kind === "sliding-window") {
    return {
      ...state,
      nowMs,
      timestamps: state.timestamps.filter(
        (timestamp) => timestamp > nowMs - config.windowMs,
      ),
    };
  }

  return refillTokens(state, config, nowMs);
}

export function applyLimiterAction(
  state: RateLimiterViewState,
  config: RateLimiterConfig,
  action: RateLimiterAction,
): RateLimiterViewState {
  if (action.type === "request") {
    return sendLimiterRequest(state, config);
  }

  return advanceLimiterTime(state, config, action.deltaMs);
}

export function replayLimiterActions(
  kind: RateLimiterKind,
  config: RateLimiterConfig,
  actions: RateLimiterAction[],
): RateLimiterViewState {
  return actions.reduce(
    (state, action) => applyLimiterAction(state, config, action),
    createLimiterState(kind, config),
  );
}

export const rateLimiterDemoActions: RateLimiterAction[] = [
  { type: "request" },
  { type: "request" },
  { type: "request" },
  { type: "request" },
  { type: "request" },
  { type: "request" },
  { type: "advance", deltaMs: 10_000 },
  { type: "request" },
];
