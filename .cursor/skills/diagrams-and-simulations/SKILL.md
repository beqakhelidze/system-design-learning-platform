---
name: diagrams-and-simulations
description: Build technically accurate architecture diagrams and interactive system design simulations. Use when creating or modifying Mermaid diagrams, React Flow diagrams, visual explanations, simulation logic, simulation controls, or interactive architecture views for this platform.
---

# Diagrams and Simulations

## 1. Technical Diagram Standards

Diagrams are a core part of this product.

They must explain architecture, not simply decorate pages.

### Diagram requirements

Every diagram should:

- Have a clear purpose.
- Come after the explanation it illustrates.
- Use meaningful component names.
- Show directional relationships.
- Distinguish synchronous and asynchronous communication.
- Identify important boundaries.
- Avoid unnecessary connections.
- Include a legend when visual semantics are not obvious.
- Stay compact and readable on smaller screens.
- Remain usable without shrinking labels into unreadability. On small screens, allow horizontal scrolling when needed.

### Component visual language

Establish consistent visual representations for:

- Clients.
- API gateways.
- Load balancers.
- Application servers.
- Databases.
- Cache systems.
- Message queues.
- Workers.
- External services.
- Monitoring systems.

Use consistent colors and shapes for the same component types across the entire platform.

### Mermaid

Prefer Mermaid for:

- Sequence diagrams.
- Simple flowcharts.
- State diagrams.
- Entity relationships.
- Static architecture explanations.

### React Flow

Use React Flow when users need to:

- Explore architecture interactively.
- Zoom and pan.
- Select individual components.
- Inspect component details.
- Follow connections.
- Modify simulation parameters.

Do not use React Flow when a simple Mermaid diagram is sufficient.

---

## 2. Interactive Simulations

Interactive simulations are one of the platform's most important features.

The goal is to allow users to understand how systems behave, not merely observe static diagrams.

Examples:

### Rate Limiter Simulation

Give each limiter type on the page its own interactive diagram.

Cover the types the page includes. The current Rate limiting page uses:
- Fixed window
- Sliding window
- Token bucket

Allow users to:
- Configure request limits.
- Configure time windows.
- Generate requests.
- Observe accepted requests.
- Observe rejected requests.
- Visualize the limiter state with animation driven by the real simulation.
- Understand window resets, sliding expiry, and token refill.

Place the main controls directly under the visual.

### Load Balancer Simulation

Allow users to:
- Add application instances.
- Generate incoming requests.
- Observe request distribution.
- Simulate an instance failure.
- Understand health checks.
- Compare balancing strategies.

### Message Queue Simulation

Allow users to:
- Produce messages.
- Add workers.
- Observe queue growth.
- Simulate worker failures.
- Demonstrate retries.
- Visualize message processing.

### Cache Simulation

Allow users to:
- Configure cache capacity.
- Generate reads and writes.
- Observe cache hits and misses.
- Compare eviction policies.
- Demonstrate cache expiration.

### Simulation engineering rules

- Keep simulation logic separate from React components.
- Use deterministic simulation inputs when possible.
- Model state transitions explicitly.
- Keep the UI synchronized with simulation state.
- Provide reset and replay functionality.
- Explain what each simulation step represents.
- Do not fake technical behavior with animations.

A visualization must reflect the actual underlying simulation logic.

---

## 3. Interaction review

Before considering a page complete, evaluate:

- Are controls intuitive?
- Do animations communicate actual behavior?
- Are loading and error states handled?
- Can users reset simulations?
- Are diagrams understandable?

Never create diagrams that contradict the written explanation.

Never implement fake simulations.
