import type { HTMLAttributes, ReactNode } from 'react'

type BadgeProps = {
  tone?: 'primary' | 'neutral'
  children: ReactNode
} & HTMLAttributes<HTMLSpanElement>

const Badge = ({ tone = 'primary', children, className = '', ...rest }: BadgeProps) => {
  return (
    <span className={`badge ${tone} ${className}`.trim()} {...rest}>
      {children}
    </span>
  )
}

export default Badge
