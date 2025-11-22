import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonProps =
  | ({
      as?: 'button'
      variant?: 'primary' | 'ghost'
      className?: string
      children: ReactNode
    } & ButtonHTMLAttributes<HTMLButtonElement>)
  | ({
      as: 'a'
      variant?: 'primary' | 'ghost'
      className?: string
      children: ReactNode
    } & AnchorHTMLAttributes<HTMLAnchorElement>)

const Button = (props: ButtonProps) => {
  const { as = 'button', variant = 'primary', className = '', children, ...rest } = props
  const classes = `btn ${variant} ${className}`.trim()

  if (as === 'a') {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}

export default Button
