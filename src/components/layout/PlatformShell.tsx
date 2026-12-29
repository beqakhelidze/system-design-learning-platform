import { Logo } from "@/components/brand/Logo";
import { Header } from "@/components/layout/Header";
import { SectionNav } from "@/components/layout/SectionNav";
import type { Category, Topic } from "@/content/categories";

type PlatformShellProps = {
  selectedCategory?: Category;
  selectedTopic?: Topic;
  children?: React.ReactNode;
};

export function PlatformShell({
  selectedCategory,
  selectedTopic,
  children,
}: PlatformShellProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <div className="grid w-full flex-1 gap-10 py-8 pl-5 pr-[var(--page-gutter-right)] sm:pl-8 lg:grid-cols-[var(--rail-width)_minmax(0,1fr)] lg:gap-16 lg:pb-0 lg:pt-12">
        <aside className="border-b border-border pb-8 lg:border-b-0 lg:border-r lg:pb-12 lg:pr-8">
          <SectionNav
            selectedCategoryId={selectedCategory?.id}
            selectedTopicId={selectedTopic?.id}
          />
        </aside>
        <main className="min-w-0 w-full lg:pb-12">
          {children ? (
            children
          ) : selectedTopic && selectedCategory ? (
            <>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
                {selectedCategory.title}
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {selectedTopic.title}
              </h1>
              <p className="mt-4 text-base leading-7 text-muted">
                This topic is not written yet.
              </p>
            </>
          ) : (
            <>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
                Engineer view
              </p>
              <h1 className="mt-3">
                <Logo className="h-20 w-20" />
                <span className="sr-only">Home</span>
              </h1>
              <div className="mt-4 space-y-4 text-base leading-7 text-muted">
                <p>
                  A developer&apos;s perspective on the concepts, patterns, and architectures that shape modern software engineering.
                </p>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
