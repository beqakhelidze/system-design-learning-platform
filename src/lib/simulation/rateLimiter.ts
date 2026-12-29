export type RateLimitDecision = "accepted" | "rejected";

export type RateLimiterConfig = {
  limit: number;
  windowMs: number;
};

export type RateLimiterState = {
  nowMs: number;
  windowStartMs: number;
  count: number;
  accepted: number;
  rejected: number;
  lastDecision: RateLimitDecision | null;
  windowReset: boolean;
};

export type RateLimiterAction =
  | { type: "request" }
  | { type: "advance"; deltaMs: number };

export function getWindowStartMs(nowMs: number, windowMs: number) {
  return Math.floor(nowMs / windowMs) * windowMs;
}

export function createRateLimiterState(
  config: RateLimiterConfig,
  nowMs = 0,
): RateLimiterState {
  return {
    nowMs,
    windowStartMs: getWindowStartMs(nowMs, config.windowMs),
    count: 0,
    accepted: 0,
    rejected: 0,
    lastDecision: null,
    windowReset: false,
  };
}

export function syncWindow(
  state: RateLimiterState,
  config: RateLimiterConfig,
): RateLimiterState {
  const windowStartMs = getWindowStartMs(state.nowMs, config.windowMs);

  if (windowStartMs === state.windowStartMs) {
    return { ...state, windowReset: false };
  }

  return {
    ...state,
    windowStartMs,
    count: 0,
    windowReset: true,
  };
}

export function sendRequest(
  state: RateLimiterState,
  config: RateLimiterConfig,
): RateLimiterState {
  const synced = syncWindow(state, config);

  if (synced.count < config.limit) {
    return {
      ...synced,
      count: synced.count + 1,
      accepted: synced.accepted + 1,
      lastDecision: "accepted",
    };
  }

  return {
    ...synced,
    rejected: synced.rejected + 1,
    lastDecision: "rejected",
  };
}

export function advanceTime(
  state: RateLimiterState,
  config: RateLimiterConfig,
  deltaMs: number,
): RateLimiterState {
  return syncWindow(
    {
      ...state,
      nowMs: state.nowMs + deltaMs,
    },
    config,
  );
}

export function applyAction(
  state: RateLimiterState,
  config: RateLimiterConfig,
  action: RateLimiterAction,
): RateLimiterState {
  if (action.type === "request") {
    return sendRequest(state, config);
  }

  return advanceTime(state, config, action.deltaMs);
}

export function replayActions(
  config: RateLimiterConfig,
  actions: RateLimiterAction[],
): RateLimiterState {
  return actions.reduce(
    (state, action) => applyAction(state, config, action),
    createRateLimiterState(config),
  );
}

export function getWindowRemainingMs(
  state: RateLimiterState,
  config: RateLimiterConfig,
) {
  return state.windowStartMs + config.windowMs - state.nowMs;
}
