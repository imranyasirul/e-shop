import { SOCIAL_LINKS } from '../../Data/ThemeConfig.js'

const colorClasses = {
  dark: 'text-dark',
  muted: 'text-muted',
  primary: 'text-primary',
  white: 'text-white',
}

function SocialIcon({ platform, size }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      {platform === 'Facebook' && <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z"/>}
      {platform === 'Twitter' && <path d="M22 5.9a8 8 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.4 8.4 0 0 1-2.7 1 4.2 4.2 0 0 0-7.2 3.8 12 12 0 0 1-8.7-4.4 4.2 4.2 0 0 0 1.3 5.6 4.2 4.2 0 0 1-1.9-.5v.1a4.2 4.2 0 0 0 3.4 4.1 4.2 4.2 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9A8.4 8.4 0 0 1 1.4 19a11.9 11.9 0 0 0 6.4 1.9c7.7 0 11.9-6.4 11.9-11.9v-.5A8.5 8.5 0 0 0 22 5.9Z"/>}
      {platform === 'Instagram' && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/>
          <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/>
          <circle cx="17.5" cy="6.8" r="1.2"/>
        </>
      )}
    </svg>
  )
}

export default function SocialLinks({
  size = 16,
  color = 'dark',
  className = '',
  itemClassName = '',
  showLabels = false,
  platforms,
  hrefs = {},
  actions = {},
  asButtons = false,
  onClick,
}) {
  const items = platforms
    ? platforms.map((platform) => SOCIAL_LINKS.find((item) => item.platform === platform)).filter(Boolean)
    : SOCIAL_LINKS

  return (
    <div className={`${colorClasses[color] ?? colorClasses.dark} ${className}`}>
      {items.map(({ platform, href }) => {
        const content = (
          <>
            <SocialIcon platform={platform} size={size}/>
            {showLabels && <span>{platform}</span>}
          </>
        )
        const action = actions[platform]
        const classNameValue = `inline-flex items-center justify-center gap-2 ${itemClassName}`

        if (asButtons || action) {
          return (
            <button key={platform} type="button" aria-label={showLabels ? undefined : platform} onClick={() => (action ?? onClick)?.(platform)} className={classNameValue}>
              {content}
            </button>
          )
        }

        return (
          <a key={platform} href={hrefs[platform] ?? href} target="_blank" rel="noreferrer" aria-label={showLabels ? undefined : platform} className={classNameValue}>
            {content}
          </a>
        )
      })}
    </div>
  )
}
