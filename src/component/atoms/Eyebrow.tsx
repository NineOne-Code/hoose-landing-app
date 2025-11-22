import type { HTMLAttributes, ReactNode } from 'react'

type EyebrowProps = {
  children: ReactNode
} & HTMLAttributes<HTMLSpanElement>

const Eyebrow = ({ children, className = '', ...rest }: EyebrowProps) => {
  return (
    <span className={`eyebrow ${className}`.trim()} {...rest}>
      {children}
    </span>
  )
}

export default Eyebrow
