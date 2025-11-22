import type { ButtonHTMLAttributes, ReactNode } from 'react'

type TabProps = {
  active?: boolean
  children: ReactNode
} & ButtonHTMLAttributes<HTMLButtonElement>

const Tab = ({ active = false, children, className = '', ...rest }: TabProps) => {
  return (
    <button
      type="button"
      className={`tab ${active ? 'active' : ''} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  )
}

export default Tab
