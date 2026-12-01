import { ContentMethods } from "@/src/queryFactory/Article";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/src/utils/ogImage";

export const dynamicParams = false;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "DinDrenering";

export async function generateStaticParams() {
  const pages = await ContentMethods.getAll("tjenester");
  return pages.map((page) => ({ slug: page.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await ContentMethods.getBySlug("tjenester", slug);
  return renderOgImage(page?.title ?? "DinDrenering", "Tjeneste");
}
