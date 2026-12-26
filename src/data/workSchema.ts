import type { Work } from './works';

export function workSchema(work: Work, site: URL) {
  const url = new URL(work.href, site).href;
  const artist = { '@type': 'Person', '@id': new URL('/#person', site).href };
  const publisher = work.publisher ? { '@type': 'Organization', name: work.publisher } : undefined;

  // 作品の名義は本文に残し、別名義もトップと同じ人物を参照する。
  const contribution = work.originalAuthor || work.format === 'コミカライズ'
    ? { contributor: { '@type': 'Role', roleName: work.role, contributor: artist } }
    : work.role === '画' || work.role === '挿絵'
      ? { illustrator: artist }
      : work.type === 'CreativeWork' ? { creator: artist } : { author: artist };

  return {
    '@context': 'https://schema.org',
    '@type': work.type,
    '@id': url + '#work',
    url,
    name: work.title,
    genre: work.format,
    description: work.summary,
    image: new URL('/images/thumbnails/' + work.image, site).href,
    publisher,
    ...contribution,
    isBasedOn: work.originalAuthor ? {
      '@type': 'CreativeWork',
      author: { '@type': 'Person', name: work.originalAuthor },
    } : undefined,
    hasPart: work.volumes?.map(volume => ({
      '@type': 'Book',
      '@id': url + '#vol-' + volume.number,
      name: work.title + ' 第' + volume.number + '巻',
      datePublished: volume.published,
      isbn: volume.isbn,
      image: new URL('/images/thumbnails/' + volume.image, site).href,
      bookFormat: volume.digital ? 'https://schema.org/EBook' : undefined,
      publisher,
      ...contribution,
    })),
  };
}
