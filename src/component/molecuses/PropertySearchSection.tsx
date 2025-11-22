import { useState } from 'react'
import { Button, IconLabel, Tab } from '../atoms'
import PropertyCard from './PropertyCard'

type Property = {
  id: string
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

type PropertySearchSectionProps = {
  properties: Property[]
}

const PropertySearchSection = ({ properties }: PropertySearchSectionProps) => {
  const [activeTab, setActiveTab] = useState<'sale' | 'rent'>('sale')

  return (
    <section className="property-section">
      <p className="section-kicker">Ready to find your perfect place?</p>
      <h2 className="section-title">Find Your Dream Property</h2>

      <div className="property-tabs">
        <Tab active={activeTab === 'sale'} onClick={() => setActiveTab('sale')}>
          Sale
        </Tab>
        <Tab active={activeTab === 'rent'} onClick={() => setActiveTab('rent')}>
          Rent
        </Tab>
      </div>

      <div className="property-filter">
        <div className="property-filter__item">
          <IconLabel icon="location" label="Location" />
          <span className="property-filter__value">Jakarta</span>
        </div>
        <div className="property-filter__item">
          <IconLabel icon="bed" label="Type" />
          <span className="property-filter__value">Apartment</span>
        </div>
        <div className="property-filter__item">
          <IconLabel icon="area" label="Price Range" />
          <span className="property-filter__value muted">Choose a range</span>
        </div>
        <Button variant="primary" type="button" className="property-filter__search">
          Search
        </Button>
      </div>

      <div className="property-grid">
        {properties.map((property) => (
          <PropertyCard key={property.id} {...property} />
        ))}
      </div>
    </section>
  )
}

export default PropertySearchSection
