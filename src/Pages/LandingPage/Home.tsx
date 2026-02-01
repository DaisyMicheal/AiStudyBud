import Nav from "../../components/layout /Nav";
import Header from "./Header";
import Slider from "./slider";
import Cards from "./Cards";


export default function Home() {
 return (
  <div className='py-10'>
   <Nav />
   <Header />
   <Slider />
   <Cards />
  </div>
 )
}