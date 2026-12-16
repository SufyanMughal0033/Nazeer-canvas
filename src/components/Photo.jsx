import { useState } from 'react'
import { ImageOff } from 'lucide-react'

// Original photograph with a quiet fallback so a missing file never shows a broken-image icon.
export default function Photo({ src, alt, className = '', style, eager = false }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div role="img" aria-label={alt} className={`grid place-items-center bg-graphite text-paper/30 ${className}`}>
        <ImageOff size={32} aria-hidden="true" />
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading={eager ? 'eager' : 'lazy'}
      fetchpriority={eager ? 'high' : undefined}
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}
