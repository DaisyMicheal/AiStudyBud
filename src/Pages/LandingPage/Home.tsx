import Nav from '../../components/layout /Nav'
import Cards from './Cards'
import Footer from './Footer'
import Header from './Header'
import PrincingCard from './PricingCard'
import Slider from './slider'
import StackCard from './StackCard'
import Student from './Student'
import Foo from './foo'

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-2 py-6 sm:px-4 lg:py-8">
      <Nav />
      <Header />
      <Slider />
      <Cards />
      <Student />
      <PrincingCard />
      <StackCard />
      <Foo />
      <Footer />
    </div>
  )
}
