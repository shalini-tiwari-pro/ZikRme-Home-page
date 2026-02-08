import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./components/Home/Home"
import DestinationExploreMore from "./components/DestinationSection/DestinationExploreMore"
import NextSectionViewMore from "./components/NextTripSection/NextSectionViewMore"
import AdventureExploreMore from "./components/AdventureSection/AdventureExploreMore"
import StateSection from "./components/StateSection/StateSection"

function App() {


  return (
    
   
      <BrowserRouter>
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinationexploremore" element={<DestinationExploreMore />} />
          <Route path="/next-trip-view-more" element={<NextSectionViewMore />} />
          <Route path="/adventure-explore-more" element={<AdventureExploreMore />} />
          <Route path="/state-section" element={<StateSection/>}/>
        </Routes>
        </div>
      </BrowserRouter>
     
      
  )
}

export default App
