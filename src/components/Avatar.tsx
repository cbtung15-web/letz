interface AvatarProps {
  init: string
  color: string
  size?: number
  ml?: number
}

export function Avatar({ init, color, size = 26, ml = -7 }: AvatarProps) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: color,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.38, fontWeight: 700, color: 'white',
      border: '2px solid white',
      marginLeft: ml, flexShrink: 0,
    }}>
      {init}
    </div>
  )
}
