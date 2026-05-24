import { C } from '../data/colors'

interface DoneBoxProps {
  emoji: string
  title: string
  sub: string
}

export function DoneBox({ emoji, title, sub }: DoneBoxProps) {
  return (
    <div style={{
      margin: '14px 20px 0',
      background: C.ink,
      borderRadius: 16,
      padding: '18px',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: 32, marginBottom: 7 }}>{emoji}</div>
      <div style={{ fontFamily: 'Georgia, serif', fontSize: 18, fontWeight: 700, color: 'white', marginBottom: 4 }}>
        {title}
      </div>
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,.5)' }}>{sub}</div>
    </div>
  )
}
