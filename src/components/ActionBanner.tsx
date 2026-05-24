import { C } from '../data/colors'

interface ActionBannerProps {
  emoji: string
  title: string
  sub: string
  cta: string
  onClick: () => void
  color?: string
  badge?: string
}

export function ActionBanner({ emoji, title, sub, cta, onClick, color, badge }: ActionBannerProps) {
  return (
    <div
      onClick={onClick}
      style={{
        margin: '0 20px 10px',
        background: color ?? C.ink,
        borderRadius: 16,
        padding: '14px 16px',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {badge && (
        <div style={{
          position: 'absolute', top: 10, right: 10,
          background: C.terra, color: 'white',
          fontSize: 9, fontWeight: 700,
          padding: '2px 7px', borderRadius: 20,
        }}>{badge}</div>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 10 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 12,
          background: 'rgba(255,255,255,.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 19, flexShrink: 0,
        }}>{emoji}</div>
        <div style={{ flex: 1, paddingRight: badge ? 40 : 0 }}>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 13, fontWeight: 700, color: 'white', marginBottom: 2 }}>{title}</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,.6)' }}>{sub}</div>
        </div>
      </div>
      <div style={{
        background: 'rgba(255,255,255,.15)', borderRadius: 9,
        padding: '9px 13px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: 'white' }}>{cta}</span>
        <span style={{ color: 'rgba(255,255,255,.6)', fontSize: 16 }}>›</span>
      </div>
    </div>
  )
}
