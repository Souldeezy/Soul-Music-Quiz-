import SiteHeader from "../../components/shared/SiteHeader";
import { withSocialMetadata } from "../socialMetadata";
import SiteFooter from "../../components/shared/SiteFooter";
import CTASection from "../../components/shared/CTASection";
import QuizHero from "../../components/quiz/QuizHero";
import QuizCarousel from "../../components/quiz/QuizCarousel";
import QuizBanner from "../../components/quiz/QuizBanner";

export const metadata = withSocialMetadata({
  title: "Quiz Soul Music",
  description: "Choisissez votre quiz Soul Music : California, Chicago, Detroit, Memphis, New Orleans ou New York Soul.",
}, "/quiz");

export default function QuizPage() {
  return <><SiteHeader /><main className="quiz-page"><QuizHero /><QuizBanner variant="city" /><QuizCarousel /><QuizBanner variant="diner" /><CTASection /></main><SiteFooter /></>;
}
