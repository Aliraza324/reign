import AnimatedSection from '../../reuseable/AnimatedSection'

const OurValues = () => {
  const values = [
    {
      title: 'Survivor-Led',
      description: 'Centring lived experience in all our work'
    },
    {
      title: 'Trauma-Informed',
      description: 'Understanding and responding to trauma'
    },
    {
      title: 'Ethical Practice',
      description: 'Respectful and responsible approaches'
    },
    {
      title: 'Education Through Experience',
      description: 'Learning from those who lived it'
    },
    {
      title: 'Social Change',
      description: 'Transforming systems and attitudes'
    },
    {
      title: 'Accountability',
      description: 'Holding systems to higher standards'
    }
  ]

  return (
    <section className="pb-16 md:pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        {/* Header */}
        <AnimatedSection animation="fade-up">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1F2937] mb-4">
              Our Values
            </h2>
            <p className="text-[#6B7280] text-base md:text-lg">
              The principles that guide everything we do
            </p>
          </div>
        </AnimatedSection>

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {values.map((value, index) => (
            <AnimatedSection key={index} animation="scale-up" delay={index + 1}>
              <div className="rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300 border-t-4 border-[#BF9B4F] hover-lift h-full">
                {/* Icon + Title */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="shrink-0 w-6 h-6 md:w-7 md:h-7 bg-[#BF9B4F] rounded-full flex items-center justify-center hover-bounce">
                    <svg className="w-3.5 h-3.5 md:w-4 md:h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-[#1F2937]">
                    {value.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-[#6B7280] text-sm md:text-base">
                  {value.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

export default OurValues
