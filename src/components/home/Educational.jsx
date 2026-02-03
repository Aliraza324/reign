import React from 'react'
import { NavLink } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import groupimage from '../../assets/images/groupimage.png'
import tarazo from '../../assets/images/tarazo.png'
import chart from '../../assets/images/chart.png'
import group2 from '../../assets/images/group2.png'
import background from '../../assets/images/background.png'
import AnimatedSection from '../../reuseable/AnimatedSection'


// hisssssssssssss
const Educational = () => {
  return (
    <section className="pb-10 md:pb-16 px-4 md:px-5">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">

        {/* First Card - Education & Awareness */}
        <AnimatedSection animation="fade-up" delay={1}>
          <div className="bg-gray-50 rounded-2xl p-5 md:p-6 relative shadow-sm h-auto min-h-[380px] md:h-[420px] w-full hover-lift">
            <img src={groupimage} alt="Group" className=" mb-4" />
            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 leading-tight">
              Education & Awareness
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">
              Empowering professionals with lived-experience insights to improve safeguarding
            </p>
            <NavLink to="/education" className="text-sm text-gray-900 font-medium inline-flex items-center gap-2 hover:text-yellow-600 transition-colors hover-underline">
              Read More <ArrowRight size={16} />
            </NavLink>
            <img src={tarazo} alt="Justice Scale" className="absolute bottom-4 md:bottom-5 left-15 w-36 md:w-44 h-auto max-h-[180px] md:max-h-[200px] object-contain" />
          </div>
        </AnimatedSection>

        {/* Second Card - 10,000+ Active Users */}
        <AnimatedSection animation="fade-up" delay={2}>
          <div className="rounded-2xl shadow-sm overflow-hidden relative lg:top-36 bg-[#BF9B4F] h-auto min-h-[280px] md:h-[280px] w-full hover-lift">
            <img src={background} alt="Background" className="absolute w-full  object-cover" />
            <div className="relative z-10 p-5 md:p-6 h-full flex flex-col justify-center">
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-2 text-shimmer">
                10,000+
              </h2>
              <h4 className="text-base md:text-lg font-bold text-gray-900 mb-3">
                Active Users Worldwide
              </h4>
              <p className="text-sm text-gray-800 leading-relaxed">
                Professionals, students, and organisations reached through survivor-led training and awareness..
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Third Card - Let's Connect */}
        <AnimatedSection animation="fade-up" delay={3}>
          <div className="bg-gray-50 rounded-2xl p-5 md:p-6 shadow-sm flex flex-col h-auto min-h-[320px] md:h-[360px] lg:top-15 relative w-full hover-lift">
            <h3 className="text-lg md:text-xl lg:text-[22px] font-bold text-gray-900 leading-snug mb-4 md:mb-6">
              "Let's Connect and Create Change Together "
            </h3>
            <div className="">

                <img src={chart} alt="Chart" className="w-full h-full mb-2 object-contain" />

            </div>
          </div>
        </AnimatedSection>

        {/* Fourth Card - Reach Out Today */}
        <AnimatedSection animation="fade-up" delay={4}>
          <div className="bg-gray-50 rounded-2xl p-5 md:p-6 shadow-sm flex flex-col h-auto min-h-[380px] md:h-[420px] w-full hover-lift">
            <h3 className="text-lg md:text-xl lg:text-[22px] font-bold text-gray-900 leading-tight mb-4">
              Reach Out Today and Help Create Safer Futures
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-5">
              Survivor-led education and advocacy working to transform how child sexual abuse and exploitation are understood and responded to.
            </p>
            <img src={group2} alt="Tags" className="w-full h-auto mt-auto" />
          </div>
        </AnimatedSection>

      </div>
    </section>
  )
}

export default Educational
