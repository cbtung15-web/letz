import { C } from '../data/colors'

interface YesNoProps {
  onYes: () => void
  onNo: () => void
  yesActive: boolean
  noActive: boolean
  yesLabel?: string
  noLabel?: string
}

export function YesNo({
  onYes, onNo, yesActive, noActive,
  yesLabel = '✓ Works for me',
  noLabel = '✕ Nope',
}: YesNoProps) {
  const dividerColor = noActive ? `${C.red}55` : C.border

  return (
    <div style={{ display: 'flex', borderTop: `1px solid ${dividerColor}` }}>
      <button
        onClick={onYes}
        style={{
          flex: 1, padding: 11, border: 'none',
          borderRight: `1px solid ${dividerColor}`,
          background: yesActive ? C.sage : 'transparent',
          color: yesActive ? 'white' : C.sage,
          fontSize: 12, fontWeight: 600, cursor: 'pointer',
          transition: 'all .15s',
        }}
      >{yesLabel}</button>
      <button
        onClick={onNo}
        style={{
          flex: 1, padding: 11, border: 'none',
          background: noActive ? C.red : 'transparent',
          color: noActive ? 'white' : C.muted,
          fontSize: 12, fontWeight: 600, cursor: 'pointer',
          transition: 'all .15s',
        }}
      >{noLabel}</button>
    </div>
  )
}
