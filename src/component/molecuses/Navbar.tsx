import assets from '../../assets'
import { Button, NavLink } from '../atoms'

type NavItem = {
  label: string
  href: string
}

type NavbarProps = {
  brandName: string
  links: NavItem[]
  onSignIn?: () => void
}

const Navbar = ({ brandName, links, onSignIn }: NavbarProps) => {
  return (
    <header className="nav">
      <div className="brand">
        <img src={assets.LogoBrand} alt={`${brandName} logo`} />
        <span>{brandName}</span>
      </div>

      <nav className="nav__links" aria-label="Primary navigation">
        {links.map((link) => (
          <NavLink key={link.label} href={link.href}>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="nav__actions">
        <Button as="a" variant="ghost" href="#">
          Contact Us
        </Button>
        <Button variant="primary" type="button" onClick={onSignIn}>
          Sign In
        </Button>
      </div>
    </header>
  )
}

export default Navbar
