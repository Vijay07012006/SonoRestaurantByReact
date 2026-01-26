import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import Reservation from './Pages/Reservation'
import Events from './Pages/Events'
import SonoSakuru from './Pages/SonoSakuru'
import GiftCards from './Pages/GiftCards'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Contacts from './Pages/Contacts'
import LeftLeaf from './Components/LeftLeaf'
import RightLeaf from './Components/RightLeaf'
import ALaCarte from './Pages/ÀLaCarte'
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <LeftLeaf/>
      <RightLeaf/>
      <Routes>
        <Route index element={<Home />} />
        <Route path='/ALaCarte' element={<ALaCarte/>}/>
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/events" element={<Events />} />
        <Route path="/sonosakuru" element={<SonoSakuru />} />
        <Route path="/giftcards" element={<GiftCards />} />
        <Route path='/contacts' element={<Contacts/>}/>
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App
