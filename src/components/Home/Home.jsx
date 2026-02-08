import React from 'react'
import HomeImageSection from '../HomeImageSection/HomeImageSection'
import DestinationSection from '../DestinationSection/DestinationSection'
import NextTripSection from '../NextTripSection/NextTripSection'
import Celebration from '../Celebration/Celebration'
import AdventureSection from '../AdventureSection/AdventureSection'
import MonthSection from '../MonthSection/MonthSection'

import FooterSection from '../FooterSection/FooterSection'
import HolidaySection from '../HolidaySection/HolidaySection'
import OfferSection from '../OfferSection/OfferSection'

import SubscribeSection from '../SubscribeSection/SubscribeSection'

import "./Home.css"



const Home = () => {
  return (
    <div>
      <HomeImageSection />
      <DestinationSection />
      <NextTripSection />
   
      <Celebration />
      <AdventureSection />
      <HolidaySection />
     
      <MonthSection />
      <OfferSection />
      <SubscribeSection />
      
 
    <FooterSection/>
    </div>
  );
}

export default Home