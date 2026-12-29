---
name: system-design-learning-platform
description: Build and maintain the system design learning platform. Use when creating or modifying frontend architecture, project structure, shared components, performance, TypeScript setup, or development workflow for this platform. Also use as the entry skill for any platform work, then follow the related design, content, and diagrams skills.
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

## 3. Related skills

Read the matching skill before doing that kind of work:

- Visual identity, layout, accessibility, and responsive design: `.cursor/skills/platform-design/SKILL.md`
- Topic structure, educational writing, and content modeling: `.cursor/skills/educational-content/SKILL.md`. Follow the topic page pattern there when writing or changing a topic.
- Architecture diagrams and interactive simulations: `.cursor/skills/diagrams-and-simulations/SKILL.md`

---

## 4. Frontend Architecture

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

## 5. Development Workflow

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

## 6. Engineering review

Before considering a page complete, evaluate:

- Is the implementation maintainable?
- Are components appropriately separated?
- Is TypeScript strict?
- Is the page performant?
- Is accessibility considered?

Do not mark a feature complete just because it renders without errors.

---

## 7. Important Rules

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
