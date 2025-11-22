import { Button, Eyebrow, Stat } from '../atoms'

type StatInfo = {
  value: string
  label: string
}

type HeroSectionProps = {
  eyebrowText: string
  title: string
  description: string
  ctaLabel: string
  backgroundImage: string
  stats: StatInfo[]
}

const HeroSection = ({
  eyebrowText,
  title,
  description,
  ctaLabel,
  backgroundImage,
  stats,
}: HeroSectionProps) => {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div
        className="hero__media"
        style={{ backgroundImage: `url(${backgroundImage})` }}
        role="presentation"
      />
      <div className="hero__overlay" />
      <div className="hero__content">
        <Eyebrow>{eyebrowText}</Eyebrow>
        <h1 id="hero-title" className="hero__title">
          {title}
        </h1>
        <p className="hero__lead">{description}</p>
        <div className="hero__actions">
          <Button variant="primary" type="button">
            {ctaLabel}
          </Button>
        </div>
      </div>

      <div className="hero__stats" aria-label="Hoose highlights">
        {stats.map((item) => (
          <Stat key={item.value} value={item.value} label={item.label} />
        ))}
      </div>
    </section>
  )
}

export default HeroSection
