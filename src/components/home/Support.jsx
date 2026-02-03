import { Users, Presentation, HeartPulse, GraduationCap, Building2 } from 'lucide-react'
import AnimatedSection from '../../reuseable/AnimatedSection'

const Support = () => {
  const categories = [
    {
      icon: Users,
      title: 'Social Workers & Safeguarding',
      highlighted: false
    },
    {
      icon: Presentation,
      title: 'Teachers & Education Providers',
      highlighted: false
    },
    {
      icon: HeartPulse,
      title: 'Health & Mental Health Professionals',
      highlighted: true
    },
    {
      icon: GraduationCap,
      title: 'Universities & Students',
      highlighted: false
    },
    {
      icon: Building2,
      title: 'Charities & Local Authorities',
      highlighted: false
    }
  ]

  return (
    <section className="pb-16 md:pb-24 ">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        {/* Header */}
        <AnimatedSection animation="fade-up">
          <div className="text-center mb-12 md:mb-16">
            {/* Badge */}
            <span className="inline-block bg-[#BF9B4F]/10 text-[#BF9B4F] text-sm font-medium px-4 py-1.5 rounded-full mb-4">
              Who We Support
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1F2937]">
              Who We Support & Train
            </h2>
          </div>
        </AnimatedSection>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <AnimatedSection key={index} animation="fade-up" delay={index + 1}>
              <div
                className={`rounded-2xl md:rounded-3xl p-6 md:p-8 text-center transition-shadow duration-300 hover:shadow-lg hover-lift h-full ${
                  category.highlighted
                    ? 'bg-gradient-to-b from-[#FFF8E7] to-[#FDF8F3] shadow-md'
                    : 'bg-[#FDF8F3] shadow-sm'
                }`}
              >
                {/* Icon */}
                <div className="flex justify-center mb-4 md:mb-6">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-[#BF9B4F] rounded-full flex items-center justify-center hover-bounce animate-pulse-gold">
                    <category.icon className="w-7 h-7 md:w-8 md:h-8 text-white" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-sm md:text-base font-semibold text-[#1F2937] leading-tight">
                  {category.title}
                </h3>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Support
