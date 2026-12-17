import type { ReactNode } from "react";
import Header from "./Header";
import PagePhotoHero, { type PagePhotoHeroProps } from "./PagePhotoHero";
import ProjectDecision from "./ProjectDecision";
import Footer from "./Footer";
import FloatingButtons from "./FloatingButtons";

export default function SiteLayout({ children, className = "", mainClassName = "", photoHero }: {
  children: ReactNode;
  className?: string;
  mainClassName?: string;
  photoHero?: PagePhotoHeroProps;
}) {
  return (
    <div className={`min-h-screen bg-background ${className}`}>
      <Header />
      <main id="main-content" tabIndex={-1} className={mainClassName}>{photoHero && <PagePhotoHero {...photoHero} />}{children}<ProjectDecision /></main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
