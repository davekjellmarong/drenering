import { CityMethods } from "@/src/queryFactory/City";
import { ContentMethods } from "@/src/queryFactory/Article";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/src/utils/ogImage";

export const dynamicParams = false;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "DinDrenering";

export async function generateStaticParams() {
  const guides = await ContentMethods.getAll("guides");
  const cities = await CityMethods.getAll();
  return [
    ...guides.map((guide) => ({ slug: guide.slug })),
    ...cities.map((city) => ({ slug: city.slug })),
  ];
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = await ContentMethods.getBySlug("guides", slug);
  if (guide) return renderOgImage(guide.title, "Guide");
  const city = await CityMethods.getBySlugOrName(slug);
  return renderOgImage(
    city ? `Drenering i ${city.name}` : "Drenering",
    "Lokal guide"
  );
}
