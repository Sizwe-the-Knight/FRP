/** One definition of how links that leave FRP behave: new tab, arrow, and a spoken hint for screen readers. */
export const isExternal = (href: string) => /^https?:\/\//i.test(href);
export const externalAttributes = { target: '_blank', rel: 'noopener' } as const;
export const newTabHint = ' (opens in a new tab)';
/** Markdown has no component for links, so its rendered HTML gets the same treatment as ExternalLink.tsx. */
export function markExternalLinks(html: string) {
  return html.replace(/<a href="(https?:\/\/[^"]*)"([^>]*)>([\s\S]*?)<\/a>/gi, (_, href, rest, label) =>
    `<a href="${href}"${rest} class="external-link" target="${externalAttributes.target}" rel="${externalAttributes.rel}">${label}&nbsp;<span class="external-arrow" aria-hidden="true">↗</span><span class="sr-only">${newTabHint}</span></a>`);
}
