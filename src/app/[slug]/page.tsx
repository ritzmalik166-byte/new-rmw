import { notFound } from "next/navigation";
import Link from "next/link";
import { getBlogPost, getBlogsOrEmpty, type Blog } from "@/lib/blogs";
import { getCaseStudies, getCaseStudySlugs } from "@/lib/case-studies";
import { BlogImage } from "@/components/blogs/BlogImage";
import { BlogShare } from "@/components/blogs/BlogShare";
import { BlogEnquiryForm } from "@/components/blogs/BlogEnquiryForm";
import { BlogTags } from "@/components/blogs/BlogTags";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleJsonLd, blogFaqJsonLd, breadcrumbJsonLd } from "@/lib/schema";
import { POST_TITLE_OVERRIDES } from "@/lib/post-seo";
import { SEO_ORIGIN } from "@/lib/seo";
import { getCategories, tagHref } from "@/lib/taxonomy";
import "@/styles/blogs/detail.css";

export const revalidate = 60;
export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const blogs = await getBlogsOrEmpty();
  // Slugs with filename-reserved characters (e.g. ":") break prerendering on
  // Windows; they are rendered on first request instead.
  return blogs
    .filter((blog) => !/[<>:"\\|?*]/.test(blog.slug))
    .map((blog) => ({
      slug: blog.slug,
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = (await getBlogPost(slug)) ?? findBlog(await getBlogsOrEmpty(), slug);
  if (!blog) return { title: "Blog Not Found | Ritz Media World" };

  const originalTitle = blog.metaTitle || blog.title;
  const title = POST_TITLE_OVERRIDES[blog.slug.toLowerCase()] ?? originalTitle;
  const url = `${SEO_ORIGIN}/${encodeURIComponent(blog.slug)}`;

  return {
    title: { absolute: title },
    description: blog.excerpt,
    keywords: blog.keywords,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    authors: [{ name: "Ritz Media World" }],
    publisher: "Ritz Media World",
    openGraph: {
      title: originalTitle,
      description: blog.excerpt,
      url,
      images: blog.image ? [blog.image] : [],
    },
  };
}

function findBlog(blogs: Blog[], slug: string) {
  const wanted = slug.toLowerCase();
  return blogs.find((blog) => blog.slug.toLowerCase() === wanted);
}

// Show "Updated on" only when the blog was edited after it was first posted
// (ignores the few seconds between create and the first save).
function isUpdatedAfterPost(createdAt: string | null, updatedAt: string | null) {
  if (!updatedAt) return false;
  const updated = Date.parse(updatedAt);
  if (Number.isNaN(updated)) return false;
  if (!createdAt) return true;
  const created = Date.parse(createdAt);
  if (Number.isNaN(created)) return true;
  return updated - created > 60 * 1000;
}

function formatDate(date: string | null) {
  if (!date) return "Ritz Media World";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(date));
}

/** Plain, comparable text of an HTML fragment: tags stripped, common entities decoded,
 *  whitespace collapsed, lower-cased. */
function headingText(html: string) {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;|&#38;/gi, "&")
    .replace(/&quot;|&#34;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/** Removes the body's first heading (h1/h2 – h1s are demoted to h2 anyway) when it just
 *  repeats the post's meta title or page title. Any other heading is left untouched. */
function removeDuplicateTitleHeading(html: string, titles: (string | null | undefined)[]) {
  const match = /<h([12])\b[^>]*>([\s\S]*?)<\/h\1\s*>/i.exec(html);
  if (!match) return html;

  const heading = headingText(match[2]);
  const wanted = titles.filter(Boolean).map((t) => headingText(t as string));
  if (!heading || !wanted.includes(heading)) return html;

  return html.slice(0, match.index) + html.slice(match.index + match[0].length);
}

function escapeAttr(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function imageNameFromSrc(src: string) {
  if (!src || /^data:/i.test(src)) return "";
  const cleaned = src.split(/[?#]/)[0].replace(/\/+$/, "");
  const segment = cleaned.split("/").pop() ?? "";
  try {
    return decodeURIComponent(segment).trim();
  } catch {
    return segment.trim();
  }
}

function readAttr(tag: string, name: "src" | "alt" | "title") {
  const match = new RegExp(`(?:^|\\s)(${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'=<>\`]+)))`, "i").exec(tag);
  if (!match) return null;
  return { raw: match[1], value: (match[2] ?? match[3] ?? match[4] ?? "").trim() };
}

function ensureImageAltAndTitle(tag: string) {
  const src = readAttr(tag, "src")?.value ?? "";
  const fallbackName = imageNameFromSrc(src);
  if (!fallbackName) return tag;

  const altAttr = readAttr(tag, "alt");
  const titleAttr = readAttr(tag, "title");
  const existingAlt = altAttr?.value ?? "";
  const existingTitle = titleAttr?.value ?? "";

  const resolvedAlt = existingAlt || fallbackName;
  const resolvedTitle = existingTitle || resolvedAlt;

  let next = tag;
  if (!existingAlt) {
    const attr = `alt="${escapeAttr(resolvedAlt)}"`;
    next = altAttr
      ? next.replace(altAttr.raw, attr)
      : next.replace(/(\s*\/?>)$/, ` ${attr}$1`);
  }
  if (!existingTitle) {
    const attr = `title="${escapeAttr(resolvedTitle)}"`;
    next = titleAttr
      ? next.replace(titleAttr.raw, attr)
      : next.replace(/(\s*\/?>)$/, ` ${attr}$1`);
  }
  return next;
}

/** Normalises content pasted from Google Docs: scrollable tables, and "•   text"
 *  paragraphs (manual bullets padded with spaces) rendered as real bullet points. */
function prepareContent(html: string) {
  const normalized = html
    // The page already renders the post title as its only <h1>; demote any in the body.
    .replace(/<(\/?)h1\b/gi, "<$1h2")
    .replace(/<img\b[^>]*>/gi, ensureImageAltAndTitle)
    .replace(/<table\b/gi, '<div class="blog-table-wrap"><table')
    .replace(/<\/table>/gi, "</table></div>")
    .replace(/<p\b([^>]*)>\s*(?:•|&bull;|●|▪)(?:\s|&nbsp;|&#160;)*/gi, "<p data-blog-bullet$1>")
    .replace(
      /href=(["'])call:\s*(?:\+?91\s*)?([\d\s-]+)\1/gi,
      (_match, quote: string, number: string) =>
        `href=${quote}tel:+91${number.replace(/\D/g, "")}${quote}`,
    )
    .replace(
      /href=(["'])(?:https?:\/\/(?:www\.)?ritzmediaworld\.com)?\/contact(?:-us)?\/?(?=[?#"'])/gi,
      "href=$1/contact.html",
    );

  let insideAnchor = false;
  return normalized
    .split(/(<[^>]*>)/g)
    .map((part) => {
      if (part.startsWith("<")) {
        if (/^<a\b/i.test(part)) insideAnchor = true;
        if (/^<\/a\b/i.test(part)) insideAnchor = false;
        return part;
      }
      if (insideAnchor) return part;

      return part.replace(
        /(\+91\s*[-–]?\s*\d{5}\s*[-–]?\s*\d{5})/g,
        (phone) => {
          const digits = phone.replace(/\D/g, "");
          return `<a href="tel:+${digits}" class="blog-phone-link">${phone}</a>`;
        },
      );
    })
    .join("");
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const allBlogs = await getBlogsOrEmpty();
  let blog = (await getBlogPost(slug)) ?? findBlog(allBlogs, slug);
  // console.log("Blog ", blog);
  
  if (!blog) {
    // Unknown URLs (mostly bots) used to build the whole case-study list, which costs
    // two API calls per case study. The slug list is one cached call, so check it first.
    if (!(await getCaseStudySlugs()).has(slug.toLowerCase())) notFound();
    const caseStudy = (await getCaseStudies()).find((item) => item.slug.toLowerCase() === slug.toLowerCase());
    if (caseStudy) {
      blog = {
        slug: caseStudy.slug,
        title: caseStudy.title,
        metaTitle: caseStudy.title,
        image: caseStudy.image,
        excerpt: caseStudy.excerpt,
        content: "",
        createdAt: caseStudy.createdAt,
        updatedAt: null,
        keywords: caseStudy.keywords,
      };
    } else {
      notFound();
    }
  }

  const isCaseStudy = (await getCaseStudySlugs()).has(blog.slug.toLowerCase());
  const section = isCaseStudy
    ? { href: "/case-study", label: "Case Studies", back: "Back to all case studies", related: "More Case Studies" }
    : { href: "/blog", label: "Blog", back: "Back to all blogs", related: "Related Blogs" };

  const tags = [
    ...new Set(
      blog.keywords
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    ),
  ];
  const categories = isCaseStudy ? [] : await getCategories();
  // This post's own category: matched by id (older posts) or name (admin-panel posts) so the
  // link uses the same /category/{slug} as the sidebar list.
  const postCategory = isCaseStudy
    ? null
    : categories.find((c) => blog.categoryId != null && c.id === blog.categoryId) ??
      categories.find((c) => blog.category && c.name.toLowerCase() === blog.category.name.toLowerCase()) ??
      blog.category ??
      null;
  const relatedPool: { slug: string; title: string; image: string | null; createdAt: string | null }[] =
    isCaseStudy ? await getCaseStudies() : allBlogs;
  const relatedBlogs = relatedPool.filter((b) => b.slug !== blog.slug).slice(0, 3);

  return (
    <div className="hm blog-post-page">
      <JsonLd data={articleJsonLd(blog, isCaseStudy)} />
      <JsonLd data={blogFaqJsonLd(blog)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: section.label, path: section.href },
          { name: blog.title, path: `/${blog.slug}` },
        ])}
      />
      <div className="blog-post-layout">
        <article className="blog-post-main">
          <nav className="blog-breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href={section.href}>{section.label}</Link>
              </li>
              <li aria-current="page">{blog.title}</li>
            </ol>
          </nav>

          <h1 className="blog-post-title">{blog.title}</h1>

          <p className="blog-post-meta">
            {isUpdatedAfterPost(blog.createdAt, blog.updatedAt) ? (
              <span>
                Updated on{" "}
                <time dateTime={blog.updatedAt ?? undefined}>{formatDate(blog.updatedAt)}</time>
              </span>
            ) : (
              <span>
                Posted on{" "}
                <time dateTime={blog.createdAt ?? undefined}>{formatDate(blog.createdAt)}</time>
              </span>
            )}
          </p>

          {blog.image ? (
            <BlogImage
              src={blog.image}
              alt={blog.title}
              className="blog-featured-img"
              preload
              sizes="(max-width: 900px) 100vw, 800px"
            />
          ) : null}

          <div
            className="blog-prose blog-post-content"
            dangerouslySetInnerHTML={{
              __html: prepareContent(
                removeDuplicateTitleHeading(blog.content, [blog.metaTitle, blog.title]),
              ),
            }}
          />

          <footer className="blog-post-footer">
            {tags.length > 0 && (
              <div className="blog-post-tags">
                <span className="blog-post-footer-label">Tags</span>
                <BlogTags tags={tags.map((tag) => ({ label: tag, href: tagHref(tag) ?? null }))} />
              </div>
            )}
            {categories.length > 0 && (
              <nav className="blog-post-tags blog-aside-categories" aria-label="Blog categories">
                <span className="blog-post-footer-label">Categories</span>
                <div className="blog-post-tag-list">
                  {categories.map((category) => (
                    <Link key={category.slug} href={`/category/${category.slug}`} className="blog-tag-chip">
                      {category.name}
                    </Link>
                  ))}
                </div>
              </nav>
            )}
            <div className="blog-post-share">
              <span className="blog-post-footer-label">Share</span>
              <BlogShare title={blog.title} />
            </div>
          </footer>
        </article>

        <aside className="blog-post-aside">
          <div className="blog-post-aside-sticky">
            <BlogEnquiryForm source={`${isCaseStudy ? "Case study" : "Blog"}: ${blog.title}`} />
            {postCategory && (
              <nav className="blog-aside-categories" aria-label="This blog's category">
                <span className="blog-post-footer-label">Posted in</span>
                <div className="blog-post-tag-list">
                  <Link href={`/category/${postCategory.slug}`} className="blog-tag-chip">
                    {postCategory.name}
                  </Link>
                </div>
              </nav>
            )}
            <Link href={section.href} className="blog-back-link">
              <span aria-hidden="true">←</span> {section.back}
            </Link>
          </div>
        </aside>

        {relatedBlogs.length > 0 && (
          <section className="blog-related" aria-labelledby="blog-related-heading">
            <h2 id="blog-related-heading" className="blog-related-heading">
              {section.related}
            </h2>
            <div className="blog-related-grid">
              {relatedBlogs.map((rb) => (
                <Link key={rb.slug} href={`/${rb.slug}`} className="blog-related-card">
                  <BlogImage
                    src={rb.image}
                    alt={rb.title}
                    className="blog-related-media"
                  />
                  <span className="blog-related-date">{formatDate(rb.createdAt)}</span>
                  <h3 className="blog-related-title">{rb.title}</h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
