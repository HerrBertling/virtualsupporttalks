import { data } from "react-router";
import ContentBlocks from "~/components/ContentBlocks";
import { getSeoMeta } from "~/seo";
import { publicCacheHeaders } from "~/utils/cacheHeaders";
import { getLatestBlogposts, getPageById } from "~/utils/contentful";
import { entryCacheTags } from "~/utils/entryCacheTags";
import { assertSupportedLocale } from "~/utils/locales";
import pageIds from "~/utils/pageIds";
import type { IBlogpost } from "../../types/contentful";
import type { Route } from "./+types/$locale._index";

export const meta: Route.MetaFunction = ({ loaderData }) => {
  if (!loaderData?.page) {
    return [{ title: "Redezeit" }];
  }

  const { title, seo } = loaderData.page.fields;

  const seoMeta = getSeoMeta({
    title: seo?.fields?.title || title,
    description: seo?.fields?.description || undefined,
  });
  return seoMeta;
};

export async function loader({ params, request }: Route.LoaderArgs) {
  const { locale } = params;
  assertSupportedLocale(locale, request);

  const [page, latestPosts] = await Promise.all([
    getPageById(pageIds.STARTPAGE, locale),
    getLatestBlogposts(locale) as Promise<IBlogpost[]>,
  ]);

  if (!page) {
    throw new Response("Not Found", { status: 404 });
  }

  return data(
    { page, locale, latestPosts },
    {
      headers: {
        "Cache-Tag": `${entryCacheTags(page)},collection:blogpost,nav:${locale}`,
      },
    }
  );
}

export function headers({ loaderHeaders }: Route.HeadersArgs) {
  return publicCacheHeaders(loaderHeaders);
}

export default function Index({ loaderData }: Route.ComponentProps) {
  const { page, locale } = loaderData;
  return <ContentBlocks content={page.fields.content} locale={locale} />;
}
