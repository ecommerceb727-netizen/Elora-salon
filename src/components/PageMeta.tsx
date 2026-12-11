import {useEffect} from 'react';

interface PageMetaProps {
  title: string;
  description: string;
}

export function PageMeta({title, description}: PageMetaProps) {
  useEffect(() => {
    document.title = `${title} | Élora Beauty Lounge`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', `${title} | Élora Beauty Lounge`);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
}
