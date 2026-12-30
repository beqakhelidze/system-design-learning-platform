import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PlatformShell } from "@/components/layout/PlatformShell";
import { RouteLoading } from "@/components/layout/RouteLoading";
import { getTopic, getTopicParams } from "@/content/categories";
import { hasTopicContent, TopicArticle } from "@/content/topicContent";

type TopicPageProps = {
  params: Promise<{ category: string; topic: string }>;
};

export function generateStaticParams() {
  return getTopicParams();
}

export async function generateMetadata({
  params,
}: TopicPageProps): Promise<Metadata> {
  const { category, topic } = await params;
  const match = getTopic(category, topic);

  return {
    title: match ? match.topic.title : "Learning platform",
  };
}

async function TopicPageContent({ params }: TopicPageProps) {
  const { category, topic } = await params;
  const match = getTopic(category, topic);

  if (!match) {
    notFound();
  }

  return (
    <PlatformShell
      selectedCategory={match.category}
      selectedTopic={match.topic}
    >
      {hasTopicContent(category, topic) ? (
        <article>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
            {match.category.title}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {match.topic.title}
          </h1>
          <TopicArticle categoryId={category} topicId={topic} />
        </article>
      ) : null}
    </PlatformShell>
  );
}

export default function TopicPage({ params }: TopicPageProps) {
  return (
    <Suspense fallback={<RouteLoading />}>
      <TopicPageContent params={params} />
    </Suspense>
  );
}
