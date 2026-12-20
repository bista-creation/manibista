import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  licenceFeesGuide,
  menuCostingSections,
  menuCostingWorkbook,
  restaurantGuide,
  startupCostGuide,
  startupCostSections,
} from "@/lib/articles";
import { images } from "@/lib/images";
import { articleSchema, faqSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { BackToTop } from "@/components/article/back-to-top";
import { ReadingProgress } from "@/components/article/reading-progress";
import { ShareLinks } from "@/components/article/share-links";
import { TableOfContents } from "@/components/article/table-of-contents";
import { MenuCostingPartOne } from "@/components/article/content/menu-costing/part-one";
import { MenuCostingPartTwo } from "@/components/article/content/menu-costing/part-two";
import { MenuCostingPartThree } from "@/components/article/content/menu-costing/part-three";
import { menuCostingFaqs } from "@/components/article/content/menu-costing/data";
import { ArrowRight } from "@/components/icons";

const url = new URL(menuCostingWorkbook.path, siteConfig.url).toString();
const publishedIso = `${menuCostingWorkbook.published}T00:00:00+05:45`;
const modifiedIso = `${menuCostingWorkbook.updated}T00:00:00+05:45`;

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));

export const metadata: Metadata = buildMetadata({
  title: menuCostingWorkbook.title,
  description: menuCostingWorkbook.description,
  path: menuCostingWorkbook.path,
  image: menuCostingWorkbook.image.src,
  imageAlt: menuCostingWorkbook.image.alt,
  imageWidth: menuCostingWorkbook.image.width,
  imageHeight: menuCostingWorkbook.image.height,
  type: "article",
  keywords: menuCostingWorkbook.keywords,
  authors: [menuCostingWorkbook.author.name],
  publishedTime: publishedIso,
  modifiedTime: modifiedIso,
  section: menuCostingWorkbook.category,
  tags: menuCostingWorkbook.keywords,
});

export default function MenuCostingWorkbookPage() {
  return (
    <>
      <ReadingProgress />
      <article className="article-page">
        <header className="article-hero">
          <div className="container-luxe">
            <nav className="article-breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/blog">Journal</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">Restaurant menu costing workbook</li>
              </ol>
            </nav>

            <div className="article-hero-top">
              <div>
                <p className="eyebrow article-kicker">
                  Journal · {menuCostingWorkbook.category}
                </p>
                <h1 className="display article-title">
                  The Restaurant Menu Costing Workbook:
                  <br />
                  <span className="display-italic gold-text">
                    Recipe Yields, Plate Cost, and Menu Engineering
                  </span>
                </h1>
                <p className="article-deck">{menuCostingWorkbook.excerpt}</p>
              </div>

              <ShareLinks url={url} title={menuCostingWorkbook.title} />
            </div>

            <div className="article-byline">
              <div className="article-byline-author">
                <span className="article-byline-avatar">
                  <Image
                    src={menuCostingWorkbook.author.image.src}
                    alt={menuCostingWorkbook.author.image.alt}
                    width={56}
                    height={56}
                    className="h-full w-full object-cover"
                  />
                </span>
                <span>
                  <span className="article-byline-name">
                    By {menuCostingWorkbook.author.name}
                  </span>
                  <span className="article-byline-role">
                    {menuCostingWorkbook.author.role}
                  </span>
                </span>
              </div>

              <div className="article-byline-meta">
                <span>Published {formatDate(menuCostingWorkbook.published)}</span>
                <span>{`Last research update ${formatDate(menuCostingWorkbook.updated)}`}</span>
                <span>{menuCostingWorkbook.readingMinutes} min read</span>
              </div>
            </div>
          </div>
        </header>

        <figure className="article-hero-figure container-luxe">
          <div className="article-hero-image">
            <Image
              src={menuCostingWorkbook.image.src}
              alt={menuCostingWorkbook.image.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="article-hero-image-shade" aria-hidden="true" />
          </div>
          <figcaption>
            A chef&apos;s signature plate. Behind every composed dish is a
            recipe card, a yield, and a portion cost. Photograph by Chef Mani
            Bista.
          </figcaption>
        </figure>

        <div className="container-luxe article-layout">
          <aside className="article-sidebar">
            <div className="article-sidebar-inner">
              <TableOfContents
                sections={menuCostingSections}
                variant="desktop"
              />

              <div className="article-sidebar-card">
                <p className="eyebrow">Price the whole project</p>
                <p className="article-sidebar-title">
                  Menu cost is one line inside the investment model.
                </p>
                <p className="article-sidebar-copy">
                  The startup cost guide shows how fit-out, equipment,
                  licences, working capital, and food cost fit into one
                  investment envelope.
                </p>
                <Link href={startupCostGuide.path} className="btn btn-gold">
                  Read the cost guide
                </Link>
              </div>
            </div>
          </aside>

          <div className="article-content">
            <TableOfContents sections={menuCostingSections} variant="mobile" />

            <MenuCostingPartOne />
            <MenuCostingPartTwo />
            <MenuCostingPartThree />

            <section className="article-author" aria-labelledby="author-title">
              <div className="article-author-image">
                <Image
                  src={images.portrait.src}
                  alt={images.portrait.alt}
                  fill
                  sizes="(max-width: 768px) 30vw, 180px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="eyebrow">About the author</p>
                <h2 id="author-title" className="display article-author-name">
                  Chef Mani Bista
                </h2>
                <p className="article-author-copy">
                  Chef Mani Bista is a Kathmandu-based private chef with more
                  than fifteen years in professional kitchens. He cooks private
                  dinners, chef&apos;s table experiences, and cooking sessions
                  across Nepal and India. This workbook draws on that kitchen
                  experience and on the arithmetic every operator needs to run
                  a menu with confidence.
                </p>
                <div className="article-author-links">
                  <Link href="/story" className="article-inline-link">
                    Read the story
                  </Link>
                  <Link href="/reserve" className="article-inline-link">
                    Reserve the chef&apos;s table
                  </Link>
                </div>
              </div>
            </section>

            <section
              className="article-related"
              aria-labelledby="related-title"
            >
              <div className="article-related-head">
                <p className="eyebrow">The Journal</p>
                <h2 id="related-title" className="display article-related-title">
                  Related reading
                </h2>
                <p>
                  The workbook is one layer. These guides cover the investment
                  model and the operating sequence around it.
                </p>
              </div>

              <div className="article-related-grid">
                <article className="article-related-card">
                  <p className="article-related-category">
                    {startupCostGuide.category}
                  </p>
                  <h3 className="article-related-card-title">
                    <Link
                      href={startupCostGuide.path}
                      className="article-related-card-link"
                    >
                      {startupCostGuide.navLabel}
                    </Link>
                  </h3>
                  <p className="article-related-card-copy">
                    Five 2026 investment models, detailed cost tables, working
                    capital, break-even math, and the geographic differences
                    that change the budget.
                  </p>
                  <Link
                    href={startupCostGuide.path}
                    className="article-related-link"
                  >
                    Read the cost guide
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </article>

                <article className="article-related-card">
                  <p className="article-related-category">
                    {licenceFeesGuide.category}
                  </p>
                  <h3 className="article-related-card-title">
                    <Link
                      href={licenceFeesGuide.path}
                      className="article-related-card-link"
                    >
                      {licenceFeesGuide.navLabel}
                    </Link>
                  </h3>
                  <p className="article-related-card-copy">
                    The official 2083/84 licence fees that are fixed, the
                    local charges that are not, and the checks to run before
                    paying.
                  </p>
                  <Link
                    href={licenceFeesGuide.path}
                    className="article-related-link"
                  >
                    Read the licence guide
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </article>
              </div>

              <div className="article-related-grid">
                <article className="article-related-card">
                  <p className="article-related-category">
                    {restaurantGuide.category}
                  </p>
                  <h3 className="article-related-card-title">
                    <Link
                      href={restaurantGuide.path}
                      className="article-related-card-link"
                    >
                      {restaurantGuide.navLabel}
                    </Link>
                  </h3>
                  <p className="article-related-card-copy">
                    The complete step-by-step guide to feasibility, location,
                    licensing, staffing, menu costing, marketing, and the first
                    90 days.
                  </p>
                  <Link
                    href={restaurantGuide.path}
                    className="article-related-link"
                  >
                    Read the operating guide
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </article>
              </div>

              <Link href="/blog" className="btn btn-ghost">
                Back to the Journal
              </Link>
            </section>
          </div>
        </div>
      </article>

      <BackToTop />

      <JsonLd
        data={articleSchema({
          title: menuCostingWorkbook.title,
          description: menuCostingWorkbook.description,
          path: menuCostingWorkbook.path,
          image: menuCostingWorkbook.image.src,
          imageAlt: menuCostingWorkbook.image.alt,
          imageWidth: menuCostingWorkbook.image.width,
          imageHeight: menuCostingWorkbook.image.height,
          datePublished: publishedIso,
          dateModified: modifiedIso,
          section: menuCostingWorkbook.category,
          keywords: menuCostingWorkbook.keywords,
          wordCount: menuCostingWorkbook.wordCount,
          readingMinutes: menuCostingWorkbook.readingMinutes,
          about: [
            "Restaurant menu costing",
            "Recipe yield",
            "Plate cost",
            "Food cost percentage",
            "Contribution margin",
            "Menu engineering",
            "Restaurant pricing Nepal",
            "Portion control",
          ],
        })}
      />

      <JsonLd data={faqSchema(menuCostingFaqs)} />
    </>
  );
}
