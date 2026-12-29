import { LandingHeader } from "@/components/landing/landing-header";
import { SiteFooter } from "@/components/site-footer";
// The posts share their headings, tables, steps and questions with the tool pages.
import "../tools/tools.css";
import "./blog.css";

export default function BlogLayout({ children }: LayoutProps<"/blog">) {
  return (
    <div className="tools">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:bg-white focus:p-3">
        Skip to content
      </a>
      <LandingHeader />
      {children}
      <SiteFooter />
    </div>
  );
}
