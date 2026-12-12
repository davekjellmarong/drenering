// PARKED ROUTE. Next.js ignores folders starting with "_", and a static export
// fails on a dynamic route with no pages. When the first content/avlop/*.md
// exists, rename this folder to app/avlop/[slug] in the same commit.

import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentMethods } from "@/src/queryFactory/Article";
import { ArticleLayout } from "@/src/components/site/ArticleLayout";

export const dynamicParams = false;

export async function generateStaticParams() {
  const articles = await ContentMethods.getAll("avlop");
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await ContentMethods.getBySlug("avlop", slug);
  if (!article) return { title: "Siden finnes ikke" };

  return {
    title: `${article.metaTitle || article.title} | DinDrenering`,
    description: article.description,
    alternates: { canonical: `/avlop/${slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      url: `/avlop/${slug}`,
      publishedTime: article.date,
      modifiedTime: article.updated,
    },
  };
}

export default async function AvlopPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await ContentMethods.getBySlug("avlop", slug);
  if (!article) notFound();

  const related = (await ContentMethods.getAll("avlop"))
    .filter((other) => other.slug !== slug)
    .slice(0, 4)
    .map((other) => ({
      href: `/avlop/${other.slug}`,
      title: other.title,
      description: other.description,
    }));

  return (
    <ArticleLayout
      article={article}
      url={`/avlop/${slug}`}
      breadcrumbs={[
        { name: "Avløp", href: "/avlop" },
        { name: article.title, href: `/avlop/${slug}` },
      ]}
      related={related}
    />
  );
}
