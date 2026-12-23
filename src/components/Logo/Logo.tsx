import { markPaths, taglinePaths, wordmarkPaths } from './logoPaths'
import './Logo.css'

// The Kör Body logo, drawn from the brand files.
//   mark:     the symbol only
//   wordmark: "KÖR BODY"
//   name:     "KÖR BODY" with "Chiropractic & Wellness" underneath
//   lockup:   symbol above the name
// tone "light" is for dark backgrounds and photos.
type Variant = 'mark' | 'wordmark' | 'name' | 'lockup'

const VIEW_BOX: Record<Variant, string> = {
  mark: '745 395 1520 1555',
  wordmark: '685 2110 1640 280',
  name: '685 2110 1640 500',
  lockup: '685 395 1640 2215',
}

interface LogoProps {
  variant?: Variant
  tone?: 'dark' | 'light'
  className?: string
  title?: string
}

function Logo({ variant = 'lockup', tone = 'dark', className = '', title }: LogoProps) {
  const showMark = variant === 'mark' || variant === 'lockup'
  const showWord = variant !== 'mark'
  const showTagline = variant === 'name' || variant === 'lockup'

  return (
    <svg
      viewBox={VIEW_BOX[variant]}
      className={`logo logo--${variant} logo--${tone} ${className}`.trim()}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {showMark &&
        markPaths.map((p) => <path key={p.d.slice(0, 24)} d={p.d} className={`logo__${p.tone}`} />)}
      {showWord && wordmarkPaths.map((d) => <path key={d.slice(0, 24)} d={d} className="logo__main" />)}
      {showTagline && taglinePaths.map((d) => <path key={d.slice(0, 24)} d={d} className="logo__main" />)}
    </svg>
  )
}

export default Logo
