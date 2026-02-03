import React from 'react'
import { Link } from 'react-router-dom'
import { Volume2, Scale } from 'lucide-react'
import AnimatedSection from '../../reuseable/AnimatedSection'

const HeroSection = () => {
  return (
    <section className="relative py-12 md:py-20 lg:py-24 px-6 lg:px-16 overflow-hidden">

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Left Icon - Speaker/Megaphone */}
        <div className="absolute left-0 md:-left-16 lg:-left-24 top-8 md:top-12">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-[#C5A44E] rounded-full flex items-center justify-center shadow-lg animate-float hover-glow">
            <Volume2 className="w-5 h-5 md:w-6 md:h-6 text-white" />
          </div>
        </div>

        {/* Right Icon - Chat/Message */}
        <div className="absolute right-0 md:-right-16 lg:-right-24 top-8 md:top-12">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-[#C5A44E] rounded-full flex items-center justify-center shadow-lg animate-float hover-glow" style={{ animationDelay: '0.5s' }}>
            <Scale  className="w-5 h-5 md:w-6 md:h-6 text-white" />
          </div>
        </div>

        {/* Main Heading */}
        <AnimatedSection animation="fade-up">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Power, Not Pity. Survivor
            <br />
            Voices Leading Change.
          </h1>
        </AnimatedSection>

        {/* Subtext */}
        <AnimatedSection animation="fade-up" delay={1}>
          <p className="text-gray-600 text-sm md:text-base lg:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            A survivor-led organisation using lived experience to educate, challenge
            stigma, and transform responses to child sexual abuse and exploitation.
          </p>
        </AnimatedSection>

        {/* CTA Buttons */}
        <AnimatedSection animation="fade-up" delay={2}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/services"
              className="bg-[#C5A44E] text-white text-sm md:text-base font-medium px-8 py-3 rounded-full hover:bg-[#B8943F] transition-colors duration-200 hover-shine hover-glow"
            >
              Explore Services
            </Link>
            <Link
              to="/about"
              className="text-gray-700 text-sm md:text-base font-medium hover-underline hover:text-[#C5A44E] transition-colors duration-200"
            >
              Learn More
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

export default HeroSection
