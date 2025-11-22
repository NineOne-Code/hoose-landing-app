import assets from '../../assets'
import { AvatarDots, Badge, IconLabel } from '../atoms'

type Feature = {
  title: string
  description: string
}

type WhyChooseSectionProps = {
  features: Feature[]
  happyClients: string
  totalProperty: string
}

const WhyChooseSection = ({ features, happyClients, totalProperty }: WhyChooseSectionProps) => {
  return (
    <section className="why">
      <h2 className="section-title">Why Choose Us for Your Ideal Home?</h2>

      <div className="why__grid">
        <div className="why__list">
          {features.map((feature) => (
            <div key={feature.title} className="why__item">
              <span className="why__icon" aria-hidden />
              <div>
                <h3 className="why__item-title">{feature.title}</h3>
                <p className="why__item-desc">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="why__visual">
          <div className="why__media">
            <img src={assets.WhyChooseUsForYourIdealHomeImage} alt="Modern home exterior" />

            <div className="why__card why__card--top">
              <IconLabel icon="bed" label="Happy Client" />
              <div className="why__card-number">{happyClients}</div>
              <AvatarDots />
            </div>

            <div className="why__card why__card--bottom">
              <Badge tone="primary">
                <IconLabel icon="location" label="Total Property" />
              </Badge>
              <div className="why__card-number">{totalProperty}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseSection
