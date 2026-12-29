---
name: system-design-learning-platform
description: Build and maintain a premium, interactive educational platform for explaining system design, distributed systems, backend architecture, infrastructure components, and software engineering patterns. Use when creating or modifying frontend pages, educational content layouts, architecture diagrams, interactive simulations, visual explanations, or shared UI components for this platform.
---

# System Design Learning Platform — Engineering Skill

## 1. Role and Mission

Act as a senior frontend engineer, product designer, and technical visualization engineer.

Your responsibility is to build a high-quality educational platform that makes complex system design concepts understandable through excellent visual communication, interactive diagrams, practical examples, and technically accurate explanations.

The platform must feel like a professional engineering education product, not a generic blog, documentation template, or AI-generated landing page.

Prioritize:

1. Technical accuracy.
2. Excellent visual communication.
3. Intuitive learning experience.
4. Maintainable frontend architecture.
5. Performance and accessibility.
6. Consistent design language.

Never sacrifice technical correctness for visual simplicity.

---

## 2. Technology Stack

Use the following technologies unless the existing project explicitly establishes alternatives:

- Next.js (App Router)
- React
- TypeScript (strict mode)
- Tailwind CSS
- shadcn/ui for reusable primitives
- Lucide React for icons
- Motion for purposeful animations
- Mermaid for static technical diagrams
- React Flow for interactive architecture diagrams
- Shiki for syntax highlighting
- MDX for educational content

Do not introduce additional libraries without a clear technical reason.

Prefer server components by default.

Use client components only when interaction, browser APIs, animation state, or user-controlled simulation requires them.

Avoid unnecessary client-side JavaScript.

---

## 3. Design Philosophy

### 3.1 Visual identity

Create a premium technical learning experience.

The visual language should communicate:

- Engineering precision.
- Technical depth.
- Clarity.
- Trust.
- Modern software architecture.

Avoid:
- Generic AI landing page aesthetics.
- Excessive gradients.
- Unnecessary glassmorphism.
- Random decorative elements.
- Excessive rounded cards.
- Large empty hero sections.
- Excessive animations.
- Inconsistent spacing.
- Oversized typography everywhere.

Do not use a card for every piece of content.

Use typography, spacing, borders, backgrounds, and visual hierarchy to structure information.

### 3.2 Design consistency

Establish design tokens for:

- Colors.
- Typography.
- Spacing.
- Border radii.
- Shadows.
- Content widths.
- Breakpoints.
- Animation durations.

Use CSS variables and Tailwind theme configuration.

Avoid arbitrary values scattered throughout components.

### 3.3 Typography

Technical content must be comfortable to read.

Use:
- A highly readable sans-serif for general content.
- A monospace font for code and technical identifiers.
- Clear heading hierarchy.
- Comfortable line height.
- Controlled paragraph width.
- Consistent heading spacing.

Do not make long educational articles too wide.

---

## 4. Information Architecture

Organize the platform around engineering concepts.

Recommended top-level categories:

### Fundamentals
- Scalability
- Availability
- Reliability
- Consistency
- Fault tolerance
- CAP theorem
- Latency and throughput

### Infrastructure Components
- Load balancers
- API gateways
- CDNs
- Caching systems
- Message brokers
- Databases
- Object storage
- Service discovery

### Design Patterns
- Rate limiting
- Circuit breaker
- Retry
- Bulkhead
- CQRS
- Event sourcing
- Saga
- Transactional outbox
- Idempotency

### Distributed Systems
- Replication
- Sharding
- Distributed locks
- Leader election
- Consensus
- Eventual consistency
- Partitioning
- Distributed transactions

### Real-world System Design
- URL shortener
- Instagram
- Notification service
- Chat application
- Ride-sharing platform
- Video streaming platform

Every topic should have a predictable navigation structure and a consistent educational layout.

---

## 5. Educational Page Structure

Every educational topic should follow a consistent structure.

Recommended structure:

1. Title and short introduction.
2. What problem does it solve?
3. Why does this problem exist?
4. How does the solution work?
5. Architecture diagram.
6. Step-by-step request or event flow.
7. Implementation example.
8. Configuration and important parameters.
9. Advantages and disadvantages.
10. Trade-offs and limitations.
11. Real-world use cases.
12. Common mistakes.
13. Related concepts.

Not every section is mandatory for every topic.

Choose sections based on the concept being explained.

Avoid repetitive filler content.

### Educational writing rules

- Explain the problem before presenting the solution.
- Introduce terminology before using it extensively.
- Use concrete examples.
- Explain why architectural decisions are made.
- Explain when a pattern should NOT be used.
- Distinguish guarantees from assumptions.
- Explicitly identify failure scenarios.
- Explain trade-offs rather than presenting one solution as universally correct.

Write for developers who understand programming but may be learning distributed systems.

---

## 6. Technical Diagram Standards

Diagrams are a core part of this product.

They must explain architecture, not simply decorate pages.

### Diagram requirements

Every diagram should:

- Have a clear purpose.
- Use meaningful component names.
- Show directional relationships.
- Distinguish synchronous and asynchronous communication.
- Identify important boundaries.
- Avoid unnecessary connections.
- Include a legend when visual semantics are not obvious.
- Remain readable on smaller screens.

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

## 7. Interactive Simulations

Interactive simulations are one of the platform's most important features.

The goal is to allow users to understand how systems behave, not merely observe static diagrams.

Examples:

### Rate Limiter Simulation

Allow users to:
- Configure request limits.
- Configure time windows.
- Generate requests.
- Observe accepted requests.
- Observe rejected requests.
- Visualize the counter.
- Understand window resets.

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

## 8. Frontend Architecture

Follow SOLID principles pragmatically.

Recommended project structure:

```text
src/
  app/
    (platform)/
      page.tsx
      topics/
        [slug]/
          page.tsx

  components/
    layout/
      Header.tsx
      Sidebar.tsx
      TableOfContents.tsx

    content/
      ArticleLayout.tsx
      ArticleSection.tsx
      CodeBlock.tsx
      Callout.tsx

    diagrams/
      MermaidDiagram.tsx
      InteractiveDiagram.tsx
      DiagramLegend.tsx

    simulations/
      SimulationLayout.tsx
      SimulationControls.tsx
      SimulationCanvas.tsx

    ui/

  features/
    topics/
    diagrams/
    simulations/
    search/

  content/
    fundamentals/
    infrastructure/
    patterns/
    distributed-systems/
    real-world-design/

  lib/
    content/
    diagrams/
    simulation/

  types/
```

Adapt this structure to the actual project size.

Do not create abstractions prematurely.

### Engineering principles

- Prefer composition over inheritance.
- Keep components focused.
- Separate business logic from presentation.
- Use TypeScript types to enforce domain contracts.
- Avoid `any`.
- Avoid unnecessary prop drilling.
- Avoid duplicate implementations.
- Keep state as local as possible.
- Use reusable components when they represent real shared behavior.
- Avoid creating abstractions solely to satisfy design patterns.

### Performance

- Prefer server rendering for static educational content.
- Lazy-load heavy interactive diagrams.
- Dynamically import simulation modules when appropriate.
- Avoid unnecessary re-renders.
- Memoize only when there is a measurable benefit.
- Avoid loading every diagram library on every page.
- Keep client bundles small.
- Use optimized image assets.
- Avoid unnecessary dependencies.

---

## 9. Content Modeling

Educational content should be structured and reusable.

Use MDX where rich content is necessary.

Define reusable content components for:

- Code examples.
- Diagrams.
- Important notes.
- Warnings.
- Trade-off comparisons.
- Interactive simulations.
- Related concepts.

Keep technical content independent from the presentation layer.

A topic should be reusable across:
- Topic pages.
- Search results.
- Related-content sections.
- Learning paths.
- Category pages.

Do not duplicate the same educational explanation across multiple pages.

---

## 10. Accessibility

All interactive features must be accessible.

Requirements:

- Semantic HTML.
- Keyboard navigation.
- Visible focus states.
- Accessible form labels.
- Sufficient color contrast.
- Reduced-motion support.
- Screen-reader-friendly descriptions for diagrams.
- Keyboard-accessible simulation controls.

Do not communicate system state through color alone.

---

## 11. Responsive Design

Support:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Educational pages should adapt intelligently.

Desktop:
- Sidebar navigation.
- Main reading column.
- Optional table of contents.

Tablet:
- Collapsible navigation.
- Optimized reading width.

Mobile:
- Compact navigation.
- Full-width reading area.
- Horizontally scrollable technical diagrams when necessary.
- Touch-friendly simulation controls.

Never simply shrink desktop layouts to fit mobile screens.

---

## 12. Development Workflow

Before implementing a feature:

1. Understand the existing codebase.
2. Inspect existing design tokens and shared components.
3. Identify the relevant domain and content requirements.
4. Determine whether the feature needs server-side or client-side rendering.
5. Identify performance and accessibility implications.
6. Plan the smallest maintainable implementation.

During implementation:

1. Reuse existing components where appropriate.
2. Follow existing conventions.
3. Keep domain logic independent.
4. Avoid unrelated changes.
5. Maintain strict TypeScript types.
6. Keep dependencies minimal.

After implementation:

1. Run TypeScript checks.
2. Run relevant tests.
3. Check responsive behavior.
4. Inspect visual consistency.
5. Check browser console errors.
6. Verify diagram behavior.
7. Check loading and empty states.
8. Review accessibility.
9. Verify that no unnecessary client-side code was introduced.

Never claim a test passed unless it was actually executed.

---

## 13. Visual Quality Review

Before considering a page complete, evaluate:

### Design
- Is the visual hierarchy clear?
- Does the page feel professionally designed?
- Are typography and spacing consistent?
- Are colors meaningful?
- Is the interface visually balanced?

### Learning experience
- Can users understand the problem?
- Is the explanation logically structured?
- Are diagrams understandable?
- Are examples technically accurate?
- Are trade-offs explained?

### Interaction
- Are controls intuitive?
- Do animations communicate actual behavior?
- Are loading and error states handled?
- Can users reset simulations?

### Engineering
- Is the implementation maintainable?
- Are components appropriately separated?
- Is TypeScript strict?
- Is the page performant?
- Is accessibility considered?

Do not mark a feature complete just because it renders without errors.

---

## 14. Important Rules

1. Technical correctness always takes priority over visual effects.
2. Never invent architectural guarantees.
3. Never create diagrams that contradict the written explanation.
4. Never implement fake simulations.
5. Never introduce unnecessary architectural complexity.
6. Never sacrifice readability for visual density.
7. Never use animations without a clear educational purpose.
8. Never duplicate shared UI components.
9. Never load expensive libraries unnecessarily.
10. Always preserve the existing project conventions unless there is a strong reason to change them.

---

## Final Objective

Build a platform where developers can understand complex system design concepts through a combination of:

- High-quality technical writing.
- Beautiful architecture diagrams.
- Interactive simulations.
- Practical code examples.
- Clear engineering trade-offs.

The experience should make difficult engineering concepts easier to understand without simplifying away the actual technical complexity.
