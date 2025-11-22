import { Badge, Button, IconLabel } from '../atoms'

type PropertyCardProps = {
  status: 'For Sale' | 'For Rent'
  image: string
  price: string
  priceNote?: string
  title: string
  location: string
  beds: number
  baths: number
  area: string
}

const PropertyCard = ({
  status,
  image,
  price,
  priceNote,
  title,
  location,
  beds,
  baths,
  area,
}: PropertyCardProps) => {
  return (
    <article className="property-card">
      <div className="property-card__media">
        <img src={image} alt={title} />
        <Badge tone="primary" className="property-card__badge">
          {status}
        </Badge>
      </div>

      <div className="property-card__body">
        <div className="property-card__price">
          <span>{price}</span>
          {priceNote ? <small>{priceNote}</small> : null}
        </div>
        <p className="property-card__title">{title}</p>
        <IconLabel icon="location" label={location} />

        <div className="property-card__meta">
          <IconLabel icon="bed" label={`${beds} bed`} />
          <IconLabel icon="bath" label={`${baths} bath`} />
          <IconLabel icon="area" label={area} />
        </div>
      </div>

      <div className="property-card__actions">
        <Button variant="primary" type="button">
          Book Now
        </Button>
        <Button as="a" variant="ghost" href="#">
          View Details
        </Button>
      </div>
    </article>
  )
}

export default PropertyCard
