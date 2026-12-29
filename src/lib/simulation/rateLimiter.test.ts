import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  advanceTime,
  createRateLimiterState,
  replayActions,
  sendRequest,
} from "./rateLimiter.ts";

const config = { limit: 2, windowMs: 10_000 };

describe("fixed window rate limiter", () => {
  it("accepts requests until the limit is reached", () => {
    let state = createRateLimiterState(config);

    state = sendRequest(state, config);
    state = sendRequest(state, config);

    assert.equal(state.count, 2);
    assert.equal(state.accepted, 2);
    assert.equal(state.lastDecision, "accepted");
  });

  it("rejects requests after the limit", () => {
    let state = createRateLimiterState(config);

    state = sendRequest(state, config);
    state = sendRequest(state, config);
    state = sendRequest(state, config);

    assert.equal(state.count, 2);
    assert.equal(state.rejected, 1);
    assert.equal(state.lastDecision, "rejected");
  });

  it("resets the counter when the window changes", () => {
    let state = createRateLimiterState(config);

    state = sendRequest(state, config);
    state = sendRequest(state, config);
    state = advanceTime(state, config, 10_000);

    assert.equal(state.windowReset, true);
    assert.equal(state.count, 0);

    state = sendRequest(state, config);
    assert.equal(state.count, 1);
    assert.equal(state.accepted, 3);
    assert.equal(state.rejected, 0);
  });

  it("replays a recorded sequence from the initial state", () => {
    const state = replayActions(config, [
      { type: "request" },
      { type: "request" },
      { type: "request" },
      { type: "advance", deltaMs: 10_000 },
      { type: "request" },
    ]);

    assert.equal(state.accepted, 3);
    assert.equal(state.rejected, 1);
    assert.equal(state.count, 1);
  });
});
