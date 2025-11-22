import type { ReactElement } from 'react'

type IconName = 'location' | 'bed' | 'bath' | 'area'

type IconLabelProps = {
  icon: IconName
  label: string
}

const icons: Record<IconName, ReactElement> = {
  location: (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12 2.5A6.5 6.5 0 0 0 5.5 9c0 4.35 4.6 9.35 6 10.8c.3.32.7.32 1 0c1.4-1.45 6-6.45 6-10.8A6.5 6.5 0 0 0 12 2.5m0 9.5a3.5 3.5 0 1 1 0-7a3.5 3.5 0 0 1 0 7"
      />
    </svg>
  ),
  bed: (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M4 7.5A2.5 2.5 0 0 1 6.5 5H9a3 3 0 0 1 3 3v.5h9v9h-1.5V17h-21v1.5H0v-11A2.5 2.5 0 0 1 2.5 5H4zM1.5 9v6.5h4V12a3 3 0 0 1 3-3zM10.5 12v3.5h10V12z"
      />
    </svg>
  ),
  bath: (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M7 4a3 3 0 0 1 5.91-.75l.34 1.74l.98-.19l-.34-1.74A4 4 0 0 0 6 4v7H4v2.5A3.5 3.5 0 0 0 7.5 17h11a2.5 2.5 0 0 0 2.5-2.5V11H7zm12.5 9.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5.5 13V13H19zM6 18.5h15v1H6z"
      />
    </svg>
  ),
  area: (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M4 6h2V4h1v2h4V4h1v2h4V4h1v2h2v1h-2v4h2v1h-2v4h2v1h-2v2h-1v-2h-4v2h-1v-2H7v2H6v-2H4v-1h2v-4H4v-1h2V7H4zm3 1v4h4V7zm5 0v4h4V7zm-5 5v4h4v-4zm5 0v4h4v-4z"
      />
    </svg>
  ),
}

const IconLabel = ({ icon, label }: IconLabelProps) => {
  return (
    <span className="icon-label">
      {icons[icon]}
      <span>{label}</span>
    </span>
  )
}

export default IconLabel
