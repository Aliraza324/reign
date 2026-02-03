import React, { useState, useEffect, useRef } from 'react'
import { Heart, BookOpen, Flag } from 'lucide-react'

const useCountUp = (end, duration = 2000, start = 0, shouldStart = false) => {
  const [count, setCount] = useState(start)

  useEffect(() => {
    if (!shouldStart) return

    let startTime = null
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      const easeOutQuad = 1 - (1 - progress) * (1 - progress)
      setCount(Math.floor(easeOutQuad * (end - start) + start))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    requestAnimationFrame(animate)
  }, [end, duration, start, shouldStart])

  return count
}

const WhoWeAre = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const communitiesCount = useCountUp(800, 2000, 0, isVisible)
  const volunteersCount = useCountUp(1100, 2000, 0, isVisible)
  const impactCount = useCountUp(95, 2000, 0, isVisible)

  const features = [
    {
      icon: Heart,
      title: 'Survivor-Led',
      description: 'Run by and for those with lived experience'
    },
    {
      icon: BookOpen,
      title: 'Education Focused',
      description: 'Training professionals to respond better'
    },
    {
      icon: Flag,
      title: 'Advocacy & Change',
      description: 'Challenging stigma and improving systems'
    }
  ]

  const stats = [
    { value: communitiesCount, suffix: '+', label: 'Communities Reached' },
    { value: volunteersCount, suffix: '+', label: 'Volunteers Involved' },
    { value: impactCount, suffix: '%', label: 'Impact Success' }
  ]

  return (
    <section ref={sectionRef} className="pb-16 md:pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        {/* Main container */}
        <div className="relative">

          {/* Main Gold Card */}
          <div className="bg-[#BF9B4F] p-6 sm:p-8 md:p-12 lg:p-16 rounded-tl-[30px] sm:rounded-tl-[40px] md:rounded-tl-[50px] rounded-tr-[30px] sm:rounded-tr-[40px] md:rounded-tr-[50px] rounded-br-0 rounded-bl-[30px] sm:rounded-bl-[40px] md:rounded-bl-[50px]">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
              {/* Left Content */}
              <div className="flex-1 lg:max-w-[55%]">
                {/* Badge */}
                <span className="inline-block bg-white text-[#BF9B4F] text-sm font-medium px-4 py-1.5 rounded-full mb-6">
                  Who We Are
                </span>

                {/* Heading */}
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
                  Survivor-Led.
                  <br />
                  Expert by Experience.
                </h2>

                {/* Description */}
                <p className="text-white/90 text-base md:text-lg leading-relaxed mb-4">
                  The REIGN Collective is a UK-based, survivor-led organisation run by adults who have lived experience of child sexual abuse and exploitation.
                </p>
                <p className="text-white/90 text-base md:text-lg leading-relaxed">
                  We believe survivors are experts by experience and should be at the centre of education, policy, and change.
                </p>
              </div>

              {/* Right Card */}
              <div className="flex-1 lg:max-w-[45%]">
                <div className="bg-[#FDF8F3] rounded-3xl p-6 md:p-8 shadow-lg hover-lift">
                  <div className="space-y-6">
                    {features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-4 group">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#BF9B4F] rounded-xl flex items-center justify-center hover-bounce animate-pulse-gold">
                          <feature.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-[#BF9B4F] transition-colors">
                            {feature.title}
                          </h3>
                          <p className="text-gray-600 text-sm">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex h-24 sm:h-28 md:h-32 lg:h-36">
            {/* LEFT: Stats on white background */}
            <div className="flex-1 flex items-center pl-1 sm:pl-4 md:pl-8">
              <div className="flex flex-wrap gap-2 xs:gap-3 sm:gap-6 md:gap-10 lg:gap-14">
                {stats.map((stat, index) => (
                  <div key={index} className="text-left min-w-[60px] sm:min-w-[80px]">
                    <div className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#2F4057] mb-0.5 sm:mb-1 whitespace-nowrap">
                      {stat.value}
                      <span className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-3xl ml-0.5 text-[#BF9B4F]">{stat.suffix}</span>
                    </div>
                    <p className="text-[#6B7280] text-[8px] xs:text-[9px] sm:text-xs md:text-sm font-medium leading-tight">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Concave curve - LEFT side of gold */}
            <div className="shrink-0 bg-[#BF9B4F] w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-[50px] lg:h-[50px]">
              <div className="w-full h-full bg-white rounded-tr-[24px] sm:rounded-tr-[32px] md:rounded-tr-[40px] lg:rounded-tr-[50px]"></div>
            </div>

            {/* RIGHT: Gold L extension */}
            <div className="bg-[#BF9B4F] h-full shrink-0 w-16 sm:w-28 md:w-48 lg:w-[400px] xl:w-[500px] rounded-bl-[20px] sm:rounded-bl-[30px] md:rounded-bl-[40px] lg:rounded-bl-[50px] rounded-br-[20px] sm:rounded-br-[30px] md:rounded-br-[40px] lg:rounded-br-[50px]"></div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default WhoWeAre
