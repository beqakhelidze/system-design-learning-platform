import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  advanceLimiterTime,
  createLimiterState,
  replayLimiterActions,
  sendLimiterRequest,
} from "./rateLimiters.ts";

const config = { limit: 2, windowMs: 10_000 };

describe("sliding window rate limiter", () => {
  it("rejects a request that would exceed the limit inside the sliding window", () => {
    let state = createLimiterState("sliding-window", config);

    state = sendLimiterRequest(state, config);
    state = sendLimiterRequest(state, config);
    state = sendLimiterRequest(state, config);

    assert.equal(state.kind, "sliding-window");
    if (state.kind !== "sliding-window") {
      return;
    }

    assert.equal(state.timestamps.length, 2);
    assert.equal(state.rejected, 1);
  });

  it("accepts again after old timestamps leave the window", () => {
    const state = replayLimiterActions("sliding-window", config, [
      { type: "request" },
      { type: "request" },
      { type: "advance", deltaMs: 10_000 },
      { type: "request" },
    ]);

    assert.equal(state.kind, "sliding-window");
    if (state.kind !== "sliding-window") {
      return;
    }

    assert.equal(state.accepted, 3);
    assert.equal(state.rejected, 0);
    assert.equal(state.timestamps.length, 1);
  });
});

describe("token bucket rate limiter", () => {
  it("spends one token per accepted request and rejects when empty", () => {
    let state = createLimiterState("token-bucket", config);

    state = sendLimiterRequest(state, config);
    state = sendLimiterRequest(state, config);
    state = sendLimiterRequest(state, config);

    assert.equal(state.kind, "token-bucket");
    if (state.kind !== "token-bucket") {
      return;
    }

    assert.equal(state.tokens, 0);
    assert.equal(state.accepted, 2);
    assert.equal(state.rejected, 1);
  });

  it("refills tokens as time advances", () => {
    let state = createLimiterState("token-bucket", config);

    state = sendLimiterRequest(state, config);
    state = sendLimiterRequest(state, config);
    state = advanceLimiterTime(state, config, 10_000);

    assert.equal(state.kind, "token-bucket");
    if (state.kind !== "token-bucket") {
      return;
    }

    assert.equal(state.tokens, 2);
  });
});

