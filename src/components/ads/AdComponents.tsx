import { useEffect, useRef } from 'react'

const ADS_ENABLED = true
const ADSENSE_CLIENT = import.meta.env.VITE_ADSENSE_CLIENT_ID || 'ca-pub-XXXXXXXXXXXXXXXX'

interface AdProps {
  slot?: string
  format?: 'auto' | 'rectangle' | 'vertical' | 'horizontal'
  className?: string
  label?: string
}

function AdBase({ slot = '1234567890', format = 'auto', className = '', label = 'Advertisement' }: AdProps) {
  const adRef = useRef<HTMLModElement>(null)
  const initialized = useRef(false)

  useEffect(() => {
    if (!ADS_ENABLED || initialized.current) return
    try {
      initialized.current = true
      // @ts-ignore
      if (window.adsbygoogle) {
        // @ts-ignore
        ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      }
    } catch (e) {
      // Silently fail in dev/preview
    }
  }, [])

  if (!ADS_ENABLED) return null

  return (
    <div className={`ad-container relative ${className}`} role="complementary" aria-label={label}>
      <span className="absolute top-1 left-2 text-[10px] text-gray-400 font-mono uppercase tracking-wider z-10">
        {label}
      </span>
      <ins
        ref={adRef}
        className="adsbygoogle block"
        style={{ display: 'block', width: '100%', height: '100%' }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  )
}

export function BannerAd({ slot, className = '' }: { slot?: string; className?: string }) {
  return (
    <AdBase
      slot={slot || '1111111111'}
      format="horizontal"
      className={`min-h-[90px] w-full ${className}`}
      label="Advertisement"
    />
  )
}

export function SidebarAd({ slot, className = '' }: { slot?: string; className?: string }) {
  return (
    <AdBase
      slot={slot || '2222222222'}
      format="vertical"
      className={`min-h-[600px] w-[300px] ${className}`}
      label="Advertisement"
    />
  )
}

export function InArticleAd({ slot, className = '' }: { slot?: string; className?: string }) {
  return (
    <AdBase
      slot={slot || '3333333333'}
      format="auto"
      className={`min-h-[200px] w-full my-6 ${className}`}
      label="Sponsored"
    />
  )
}

export function ResponsiveAd({ slot, className = '' }: { slot?: string; className?: string }) {
  return (
    <AdBase
      slot={slot || '4444444444'}
      format="auto"
      className={`min-h-[100px] w-full ${className}`}
      label="Advertisement"
    />
  )
}

// Placeholder shown in dev/preview
export function AdPlaceholder({ label = 'Ad Space', size = 'banner' }: { label?: string; size?: 'banner' | 'sidebar' | 'inline' | 'large' }) {
  const sizes = {
    banner: 'h-[90px] w-full',
    sidebar: 'h-[250px] w-full',
    inline: 'h-[200px] w-full',
    large: 'h-[400px] w-full',
  }

  return (
    <div className={`${sizes[size]} border-2 border-dashed border-gray-200 rounded-xl bg-gray-50 flex flex-col items-center justify-center gap-1 my-4`}>
      <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">{label}</span>
      <span className="text-xs text-gray-300">Google AdSense</span>
    </div>
  )
}
