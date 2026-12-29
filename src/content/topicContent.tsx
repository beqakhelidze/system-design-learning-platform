import Scalability from "@/content/fundamentals/scalability.mdx";
import RateLimiting from "@/content/patterns/rate-limiting.mdx";

type TopicArticleProps = {
  categoryId: string;
  topicId: string;
};

export function TopicArticle({ categoryId, topicId }: TopicArticleProps) {
  if (categoryId === "fundamentals" && topicId === "scalability") {
    return <Scalability />;
  }

  if (categoryId === "design-patterns" && topicId === "rate-limiting") {
    return <RateLimiting />;
  }

  return null;
}

export function hasTopicContent(categoryId: string, topicId: string) {
  return (
    (categoryId === "fundamentals" && topicId === "scalability") ||
    (categoryId === "design-patterns" && topicId === "rate-limiting")
  );
}
