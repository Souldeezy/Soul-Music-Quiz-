import { notFound } from "next/navigation";
import { withSocialMetadata } from "../../socialMetadata";
import SiteHeader from "../../../components/shared/SiteHeader";
import SiteFooter from "../../../components/shared/SiteFooter";
import NewsArticleTemplate from "../../../components/news/NewsArticleTemplate";
import { articleProfiles } from "../../../data/news/articleProfiles";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = articleProfiles[slug];
  if (article) return withSocialMetadata(
    { title: { absolute: article.metaTitle }, description: article.description },
    `/news/${slug}`,
  );
  return { title: "Article introuvable" };
}

export default async function NewsArticlePage({ params }) {
  const { slug } = await params;
  const article = articleProfiles[slug];

  if (!article) notFound();

  return <div className="artist-detail-enter">
    <SiteHeader />
    <NewsArticleTemplate article={article} />
    <SiteFooter />
  </div>;
}
