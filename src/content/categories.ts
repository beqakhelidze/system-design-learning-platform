export type Topic = {
  id: string;
  title: string;
};

export type Category = {
  id: string;
  title: string;
  topics: Topic[];
};

export const categories: Category[] = [
  {
    id: "fundamentals",
    title: "Fundamentals",
    topics: [
      { id: "scalability", title: "Scalability" },
      { id: "availability", title: "Availability" },
      { id: "reliability", title: "Reliability" },
      { id: "consistency", title: "Consistency" },
      { id: "fault-tolerance", title: "Fault tolerance" },
      { id: "cap-theorem", title: "CAP theorem" },
      { id: "latency-and-throughput", title: "Latency and throughput" },
    ],
  },
  {
    id: "infrastructure-components",
    title: "Infrastructure Components",
    topics: [
      { id: "load-balancers", title: "Load balancers" },
      { id: "api-gateways", title: "API gateways" },
      { id: "cdns", title: "CDNs" },
      { id: "caching-systems", title: "Caching systems" },
      { id: "message-brokers", title: "Message brokers" },
    ],
  },
  {
    id: "design-patterns",
    title: "Design Patterns",
    topics: [
      { id: "rate-limiting", title: "Rate limiting" },
      { id: "circuit-breaker", title: "Circuit breaker" },
      { id: "retry", title: "Retry" },
      { id: "bulkhead", title: "Bulkhead" },
      { id: "cqrs", title: "CQRS" },
      { id: "event-sourcing", title: "Event sourcing" },
      { id: "saga", title: "Saga" },
      { id: "transactional-outbox", title: "Transactional outbox" },
      { id: "idempotency", title: "Idempotency" },
    ],
  },
  {
    id: "distributed-systems",
    title: "Distributed Systems",
    topics: [
      { id: "replication", title: "Replication" },
      { id: "sharding", title: "Sharding" },
      { id: "distributed-locks", title: "Distributed locks" },
      { id: "leader-election", title: "Leader election" },
      { id: "eventual-consistency", title: "Eventual consistency" },
      { id: "partitioning", title: "Partitioning" },
      { id: "distributed-transactions", title: "Distributed transactions" },
    ],
  },
  {
    id: "real-world-system-design",
    title: "Real-world System Design",
    topics: [
      { id: "url-shortener", title: "URL shortener" },
      { id: "instagram", title: "Instagram" },
      { id: "notification-service", title: "Notification service" },
      { id: "chat-application", title: "Chat application" },
      { id: "ride-sharing-platform", title: "Ride-sharing platform" },
      { id: "video-streaming-platform", title: "Video streaming platform" },
    ],
  },
];

export function getCategory(id: string | undefined) {
  if (!id) {
    return undefined;
  }

  return categories.find((category) => category.id === id);
}

export function getTopic(categoryId: string | undefined, topicId: string | undefined) {
  const category = getCategory(categoryId);

  if (!category || !topicId) {
    return undefined;
  }

  const topic = category.topics.find((item) => item.id === topicId);

  if (!topic) {
    return undefined;
  }

  return { category, topic };
}

export function getTopicParams() {
  return categories.flatMap((category) =>
    category.topics.map((topic) => ({
      category: category.id,
      topic: topic.id,
    })),
  );
}
