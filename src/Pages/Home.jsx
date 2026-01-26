import EventsAndNewsSecion from '../Components/EventsAndNewsSecion'
import AwardSection from '../Components/AwardSection'
import FoodCard from '../Components/FoodCard'
import Information from '../Components/Information'
import Products from '../Components/Products'
import Slider from '../Components/Slider'
import ViewMenus from '../Components/ViewMenus'

const Home = () => {
  return (
    <>
     <Slider />
    
      <ViewMenus/>
      <AwardSection/>
      <FoodCard/>
      <Information/>
      <Products/>
      <EventsAndNewsSecion/>
    </>
  )
}

export default Home
