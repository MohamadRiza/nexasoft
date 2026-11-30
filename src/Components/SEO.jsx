import { Helmet } from "../utils/helmet";
import { SITE_URL, SITE_NAME, OG_IMAGE } from "../data/siteConfig";

const HREFLANG_REGIONS = [
  "x-default",
  "en",
  "en-LK",
  "en-GB",
  "en-AE",
  "en-AU",
  "en-NZ",
];

const SEO = ({
  title,
  description,
  keywords,
  path = "/",
  ogTitle,
  ogDescription,
  ogImage = OG_IMAGE,
  ogImageAlt = "NexaSoft – Sri Lankan Software Company Serving Sri Lanka, UK, UAE & Worldwide",
  ogType = "website",
  noindex = false,
  structuredData = null,
}) => {
  const normalizedPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const canonicalUrl =
    normalizedPath === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;
  const resolvedOgTitle = ogTitle || title;
  const resolvedOgDesc = ogDescription || description;
  const robotsContent = noindex
    ? "noindex, follow"
    : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1";

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={robotsContent} />
      <meta name="googlebot" content={noindex ? "noindex, follow" : "index, follow"} />
      <meta name="bingbot" content={noindex ? "noindex, follow" : "index, follow"} />

      {!noindex && <link rel="canonical" href={canonicalUrl} />}

      {!noindex &&
        HREFLANG_REGIONS.map((lang) => (
          <link
            key={lang}
            rel="alternate"
            hrefLang={lang}
            href={canonicalUrl}
          />
        ))}

      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={resolvedOgTitle} />
      <meta property="og:description" content={resolvedOgDesc} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={ogImageAlt} />
      <meta property="og:locale" content="en_GB" />
      <meta property="og:locale:alternate" content="en_US" />
      <meta property="og:locale:alternate" content="en_AU" />
      <meta property="og:locale:alternate" content="en_NZ" />
      <meta property="og:locale:alternate" content="en_AE" />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@nexasoftuk" />
      <meta name="twitter:creator" content="@nexasoftuk" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={resolvedOgTitle} />
      <meta name="twitter:description" content={resolvedOgDesc} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={ogImageAlt} />

      {/* JSON-LD Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
