import type { AnchorHTMLAttributes, ReactNode } from 'react'

type NavLinkProps = {
  children: ReactNode
} & AnchorHTMLAttributes<HTMLAnchorElement>

const NavLink = ({ children, className = '', ...rest }: NavLinkProps) => {
  return (
    <a className={`nav__link ${className}`.trim()} {...rest}>
      {children}
    </a>
  )
}

export default NavLink
