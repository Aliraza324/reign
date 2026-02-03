import React from 'react'
import HeroSection from '../components/home/Herosection'
import Educational from '../components/home/Educational'
import WhoWeAre from '../components/home/WhoWeAre'
import OurValues from '../components/home/OurValues'
import Support from '../components/home/Support'
import WeDo from '../components/home/WeDo'
import HappyClient from '../components/home/HappyClient'
import Survivor from '../components/home/Survivor'
import Journey from '../components/home/Journey'
import Faq from '../components/home/Faq'

const Home = () => {
  return (
    <>
     <HeroSection/> 
     <Educational/>
     <WhoWeAre/>
     <OurValues/>
     <Support/>
     <WeDo/>
     <HappyClient/>
     <Survivor/>
     <Journey/>
     <Faq/>
    </>
  )
}

export default Home
