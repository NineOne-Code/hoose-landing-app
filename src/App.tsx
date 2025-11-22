import assets from './assets'
import './App.css'
import { HeroSection, Navbar, PropertySearchSection, WhyChooseSection } from './component/molecuses'

const navLinks = [
  { label: 'Career', href: '#' },
  { label: 'Blog', href: '#' },
  { label: 'Contact Us', href: '#' },
]

const stats = [
  { value: '450K+', label: 'Amazing Listings' },
  { value: '12+ Years', label: 'Experience' },
  { value: '18+', label: 'Happy Homeowners' },
]

const properties = [
  {
    id: 'prop-1',
    status: 'For Rent' as const,
    image: assets.DummyPropertyImage1,
    price: 'Rp 20.000.000',
    priceNote: '/year',
    title: 'Apartment, South Jakarta',
    location: 'Jakarta, Apartment',
    beds: 2,
    baths: 2,
    area: '2200 m²',
  },
  {
    id: 'prop-2',
    status: 'For Rent' as const,
    image: assets.DummyPropertyImage2,
    price: 'Rp 3.000.000',
    priceNote: '/month',
    title: 'Apartment, Bandung',
    location: 'Bandung, Apartment',
    beds: 2,
    baths: 2,
    area: '1220 m²',
  },
  {
    id: 'prop-3',
    status: 'For Sale' as const,
    image: assets.DummyPropertyImage3,
    price: 'Rp 2.500.000.000',
    title: 'Wiyoto, Balikpapan',
    location: 'Balikpapan, Housing',
    beds: 4,
    baths: 2,
    area: '4480 m²',
  },
]

const whyFeatures = [
  {
    title: 'Easy Payment',
    description: 'We provide several payment methods that are easy and of course safe',
  },
  {
    title: 'Property Insurance',
    description: 'Not 1 year already damaged? Don’t worry we have provided insurance for your home',
  },
  {
    title: 'Open House',
    description:
      'Still not sure about occupying it? You can see the house directly and an additional free guide tour',
  },
]

function App() {
  return (
    <div className="page">
      <Navbar brandName="Hoose" links={navLinks} />

      <main>
        <HeroSection
          eyebrowText="Hoose"
          title="Every Home Has a Story, Let's Find Yours"
          description="We make the buying, selling, or renting process easier with the best deals. You can make your choice from the comfort of your home to find your dream house."
          ctaLabel="Get started"
          backgroundImage={assets.HeroImage}
          stats={stats}
        />
        <PropertySearchSection properties={properties} />
        <WhyChooseSection
          features={whyFeatures}
          happyClients="950K+"
          totalProperty="900K+ Units"
        />
      </main>
    </div>
  )
}

export default App
