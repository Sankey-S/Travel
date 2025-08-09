import './App.css'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Nav from './components/Nav/Nav.jsx'
import Index from './components/Page/Index.jsx'
import About from './components/Page/About.jsx'
import Tours from './components/Page/Tours.jsx'
import Footer from './components/Footer/Footer.jsx'
import ToursDetails from './components/Page/Tours-Details.jsx'
import Destination from './components/Page/Destination.jsx'
import DestinationDetails from './components/Page/Destination-Details.jsx'
import Blog from './components/Page/Blog.jsx'
import Contact from './components/Page/Contact.jsx'

function App() {
  const location = useLocation();
  return (
    <>
      <Nav />
      <Routes>
        <Route path='/' element={<Index />} />
        <Route path='/about' element={<About />} />
        <Route path='/tour' element={<Tours />} />
        <Route path='/tours-details/:id' element={<ToursDetails />} />
        <Route path='/destination' element={<Destination />} />
        <Route path='/destinationDetails' element={<DestinationDetails/>}/>
        <Route path='/blog' element={<Blog/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
      {location.pathname !== '/' && <Footer/>}
    </>
  )
}

export default App
