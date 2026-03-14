import Head from "next/head";
import { defaultDescription, defaultTitle, ogImage, siteUrl } from "@/lib/seo";

type SEOHeadProps = {
  title?: string;
  description?: string;
  urlPath?: string;
};

export const SEOHead = ({ title, description, urlPath = "/" }: SEOHeadProps) => {
  const fullTitle = title ?? defaultTitle;
  const desc = description ?? defaultDescription;
  const url = `${siteUrl}${urlPath}`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={ogImage} />
    </Head>
  );
};

