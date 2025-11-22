type AvatarDotsProps = {
  count?: number
}

const palette = ['#2c6cf2', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6']

const AvatarDots = ({ count = 5 }: AvatarDotsProps) => {
  return (
    <div className="avatar-dots" aria-label={`${count} avatars`}>
      {Array.from({ length: count }).map((_, idx) => (
        <span
          key={idx}
          className="avatar-dot"
          style={{ backgroundColor: palette[idx % palette.length] }}
        />
      ))}
    </div>
  )
}

export default AvatarDots
