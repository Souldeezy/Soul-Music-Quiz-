import { notFound } from "next/navigation";
import SiteHeader from "../../../components/shared/SiteHeader";
import SiteFooter from "../../../components/shared/SiteFooter";
import NewsArticleTemplate from "../../../components/news/NewsArticleTemplate";
import { articleProfiles } from "../../../data/news/articleProfiles";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = articleProfiles[slug];
  if (article) return { title: { absolute: article.metaTitle }, description: article.description };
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
