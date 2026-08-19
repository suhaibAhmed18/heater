/**
 * Per-route document metadata.
 *
 * React 19 hoists <title>, <meta> and <link> into <head> from anywhere in the tree,
 * so there is no provider and no dependency. JSON-LD <script> blocks render in place;
 * crawlers read JSON-LD anywhere in the document.
 *
 * Usage:  <Meta route={routeFor("/services")} jsonLd={[service(...)]} />
 *    or:  <Meta title="AC repair" description="…" path="/services/ac-repair" />
 */
import type { ReactElement } from "react";
import { site } from "@/content/site";
import type { RouteMeta } from "@/routes/manifest";

interface Base {
  /** Absolute or root-relative social image. Defaults to /og.jpg. */
  image?: string;
  jsonLd?: object[];
  /** "website" for pages, "article" for posts. */
  ogType?: "website" | "article";
}

type Props =
  | (Base & { route: RouteMeta; title?: never; description?: never; path?: never; noindex?: never })
  | (Base & { route?: never; title: string; description: string; path: string; noindex?: boolean });

const OG_LOCALE: Record<string, string> = {
  "en-US": "en_US",
  "en-GB": "en_GB",
  "en-AE": "en_AE",
  "en-AU": "en_AU",
};

export function Meta(props: Props): ReactElement {
  const title = props.route ? props.route.title : props.title;
  const description = props.route ? props.route.description : props.description;
  const path = props.route ? props.route.path : props.path;
  const noindex = props.route ? Boolean(props.route.noindex) : Boolean(props.noindex);
  const image = props.image ?? "/og.jpg";
  const absImage = image.startsWith("http") ? image : `${site.url}${image}`;
  const fullTitle = path === "/" ? `${site.name} — ${title === "Home" ? site.tagline : title}` : `${title} · ${site.name}`;
  const canonical = `${site.url}${path === "/" ? "/" : path}`;

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {noindex && <meta name="robots" content="noindex,follow" />}

      <meta property="og:type" content={props.ogType ?? "website"} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={absImage} />
      <meta property="og:locale" content={OG_LOCALE[site.locale] ?? "en_US"} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absImage} />

      {props.jsonLd?.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          // JSON.stringify output is safe to inline; escape "<" to prevent </script> injection.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}
