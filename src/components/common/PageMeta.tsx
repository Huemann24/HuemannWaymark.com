import { useEffect } from 'react';
import type { PageMeta as PageMetaType } from '../../types';
import { organizationName, siteUrl } from '../../data/siteContent';

interface PageMetaProps {
  meta: PageMetaType;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  const selector = `meta[${attr}="${key}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function PageMeta({ meta }: PageMetaProps) {
  useEffect(() => {
    document.title = meta.title;

    upsertMeta('name', 'description', meta.description);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', `${siteUrl}${meta.path}`);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);

    const canonicalUrl = `${siteUrl}${meta.path === '/' ? '/' : meta.path}`;
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = canonicalUrl;

    upsertMeta('property', 'og:site_name', organizationName);
  }, [meta]);

  return null;
}