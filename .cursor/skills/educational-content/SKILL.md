---
name: educational-content
description: Structure and write educational system design content for the learning platform. Use when creating or modifying topic pages, category organization, MDX content, explanations, examples, trade-off sections, or related-concept content.
---

# Educational Content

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

## Topic page pattern

Write short explanations. Prefer a diagram over a long paragraph.

Use this order:

1. Start with why the concept became needed in real applications, and the problem it solves.
2. Give a short definition of what the mechanism does.
3. Show diagrams for where it sits and how a request is allowed or rejected.
4. If the topic has types, cover each type separately:
   - short explanation
   - Disadvantage
   - that type's diagram
5. After the types, explain the distributed or multi-server case when the single-server version is not enough. Include diagrams.

Put the explanation before the diagram.

Include only the types and sections the user asked for. Do not add extra variants.

Keep the Rate limiting page as the reference for this pattern:
- why rate limiting became needed
- short definition and request-flow diagrams
- Fixed window, Sliding window, and Token bucket, each with a disadvantage and its own diagram
- Distributed rate limiter after the types, with diagrams

---