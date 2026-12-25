import { useEffect } from 'react';
import { seoPages, SITE_NAME, SITE_URL } from '../seo/seoConfig';

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

const SEO = ({ pageKey }) => {
  const page = seoPages[pageKey] || seoPages.home;
  const canonicalUrl = `${SITE_URL}${page.path === '/' ? '/' : page.path}`;
  const robotsValue = page.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  useEffect(() => {
    document.title = page.title;

    upsertMeta('name', 'description', page.description);
    upsertMeta('name', 'keywords', page.keywords);
    upsertMeta('name', 'robots', robotsValue);

    upsertLink('canonical', canonicalUrl);

    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:title', page.title);
    upsertMeta('property', 'og:description', page.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', page.ogImage);
    upsertMeta('property', 'og:image:secure_url', page.ogImage);
    upsertMeta('property', 'og:image:type', 'image/jpeg');
    upsertMeta('property', 'og:image:width', page.ogImageWidth || '1200');
    upsertMeta('property', 'og:image:height', page.ogImageHeight || '630');
    upsertMeta('property', 'og:image:alt', page.ogImageAlt || SITE_NAME);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', page.title);
    upsertMeta('name', 'twitter:description', page.description);
    upsertMeta('name', 'twitter:image', page.ogImage);
    upsertMeta('name', 'twitter:image:alt', page.ogImageAlt || SITE_NAME);

    const existingSchema = document.getElementById('seo-jsonld');
    if (page.schema) {
      let script = existingSchema;
      if (!script) {
        script = document.createElement('script');
        script.id = 'seo-jsonld';
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(page.schema);
    } else if (existingSchema) {
      existingSchema.remove();
    }
  }, [page, canonicalUrl, robotsValue]);

  return null;
};

export default SEO;
