/** The attributes of a link: one that leaves the site opens in a new tab. */
export function linkProps(href: string) {
  return href.startsWith('#') ? { href } : { href, target: '_blank', rel: 'noopener' };
}
