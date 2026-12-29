"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/content/categories";

type SectionNavProps = {
  selectedCategoryId?: string;
  selectedTopicId?: string;
};

export function SectionNav({
  selectedCategoryId,
  selectedTopicId,
}: SectionNavProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>(
    selectedCategoryId ? [selectedCategoryId] : [],
  );
  const previousSelectedCategoryId = useRef(selectedCategoryId);

  useEffect(() => {
    if (
      selectedCategoryId &&
      selectedCategoryId !== previousSelectedCategoryId.current
    ) {
      setExpandedIds((current) =>
        current.includes(selectedCategoryId)
          ? current
          : [...current, selectedCategoryId],
      );
    }

    previousSelectedCategoryId.current = selectedCategoryId;
  }, [selectedCategoryId]);

  function toggleCategory(categoryId: string) {
    setExpandedIds((current) =>
      current.includes(categoryId)
        ? current.filter((id) => id !== categoryId)
        : [...current, categoryId],
    );
  }

  return (
    <nav aria-label="Platform sections" className="lg:sticky lg:top-8">
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-muted">
        Sections
      </p>
      <ul className="flex flex-col">
        {categories.map((category, index) => {
          const isExpanded = expandedIds.includes(category.id);
          const topicListId = `section-${category.id}`;

          return (
            <li key={category.id}>
              <button
                type="button"
                aria-expanded={isExpanded}
                aria-controls={topicListId}
                onClick={() => toggleCategory(category.id)}
                className={`flex w-full items-baseline gap-3 border-b border-border border-l-2 py-3 pl-3 text-left transition-colors duration-[var(--duration-fast)] hover:text-accent ${
                  isExpanded
                    ? "border-l-accent font-semibold text-foreground"
                    : "border-l-transparent text-foreground"
                }`}
              >
                <span className="font-mono text-xs text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm leading-6">{category.title}</span>
              </button>
              <ul
                id={topicListId}
                hidden={!isExpanded}
                className="border-b border-border py-2 pl-8"
              >
                {category.topics.map((topic) => {
                  const isTopicCurrent = topic.id === selectedTopicId;

                  return (
                    <li key={topic.id}>
                      <Link
                        href={`/${category.id}/${topic.id}`}
                        aria-current={isTopicCurrent ? "page" : undefined}
                        className={`block py-1.5 text-sm leading-6 transition-colors duration-[var(--duration-fast)] hover:text-accent ${
                          isTopicCurrent
                            ? "font-semibold text-foreground"
                            : "text-muted"
                        }`}
                      >
                        {topic.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
