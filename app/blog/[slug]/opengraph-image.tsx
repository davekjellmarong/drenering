import { ArticleMethods } from "@/src/queryFactory/Article";
import { OG_SIZE, renderOgImage } from "@/src/utils/ogImage";

export const dynamic = "force-static";
export const dynamicParams = false;
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "DinDrenering";

export async function generateStaticParams() {
  const articles = await ArticleMethods.getAll();
  return articles.map((article) => ({ slug: article.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await ArticleMethods.getBySlug(slug);
  return renderOgImage(article?.title ?? "Drenering", "Blogg");
}
