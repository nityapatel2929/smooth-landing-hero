import { useEffect } from 'react';
import { getSiteSettings } from './cms';
import { normalizePublicPath, SEO_BASE_URL, withBrandTitle } from './seo-content';

type PageSeoOptions = {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  type?: 'website' | 'article';
  robots?: string;
  structuredData?: Record<string, unknown> | null;
};

function setMeta(attribute: 'name' | 'property', key: string, value: string) {
  let element = Array.from(document.head.querySelectorAll<HTMLMetaElement>('meta')).find((meta) => meta.getAttribute(attribute) === key);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = value;
}

function removeMeta(attribute: 'name' | 'property', key: string) {
  document.head.querySelector(`meta[${attribute}="${key}"]`)?.remove();
}

export function usePageSeo({ title, description, path, image, type = 'website', robots = 'index, follow', structuredData }: PageSeoOptions) {
  const structuredDataText = structuredData ? JSON.stringify(structuredData) : '';

  useEffect(() => {
    let active = true;
    const canonicalUrl = `${SEO_BASE_URL}${normalizePublicPath(path)}`;
    const pageTitle = withBrandTitle(title);
    const applyMeta = (shareImage: string | null) => {
      if (!active) return;
      document.title = pageTitle;
      setMeta('name', 'description', description);
      setMeta('name', 'robots', robots);
      setMeta('property', 'og:title', pageTitle);
      setMeta('property', 'og:description', description);
      setMeta('property', 'og:url', canonicalUrl);
      setMeta('property', 'og:type', type);
      setMeta('name', 'twitter:card', 'summary_large_image');
      setMeta('name', 'twitter:title', pageTitle);
      setMeta('name', 'twitter:description', description);
      if (shareImage) {
        setMeta('property', 'og:image', shareImage);
        setMeta('name', 'twitter:image', shareImage);
      } else {
        removeMeta('property', 'og:image');
        removeMeta('name', 'twitter:image');
      }

      let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = canonicalUrl;

      document.getElementById('route-structured-data')?.remove();
      if (structuredDataText) {
        const script = document.createElement('script');
        script.id = 'route-structured-data';
        script.type = 'application/ld+json';
        script.textContent = structuredDataText;
        document.head.appendChild(script);
      }
    };

    applyMeta(image || null);
    if (!image) {
      void getSiteSettings().then((settings) => applyMeta(settings.default_share_image_url)).catch(() => applyMeta(null));
    }
    return () => { active = false; };
  }, [description, image, path, robots, structuredDataText, title, type]);
}