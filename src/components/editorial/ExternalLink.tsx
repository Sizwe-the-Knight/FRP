import type { ReactNode } from 'react';
import { externalAttributes, isExternal, newTabHint } from '../../lib/links';
/** Use for every link that leaves FRP. Anything that is not http(s), such as mailto:, stays an ordinary link. */
export function ExternalLink({ href, className='', children }: { href: string; className?: string; children?: ReactNode }) {
  if (!isExternal(href)) return <a href={href} className={className || undefined}>{children}</a>;
  return <a href={href} className={`external-link ${className}`.trim()} {...externalAttributes}>{children}{'\u00a0'}<span className="external-arrow" aria-hidden="true">↗</span><span className="sr-only">{newTabHint}</span></a>;
}
