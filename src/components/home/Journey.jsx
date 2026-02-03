import containerImg from '../../assets/images/container.png'
import containerImgs from '../../assets/images/containers.png'
import link from '../../assets/images/link.png'
import AnimatedSection from '../../reuseable/AnimatedSection'

const cardsData = [
  {
    id: 1,
    image: containerImg,
    tag: 'Activism Basics',
    title: 'From Every Little Local Voices to Global Impact',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod...',
  },
  {
    id: 2,
    image: containerImgs,
    tag: 'Fundraising & Support',
    title: 'Fundraising Change for Every Contribution',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod...',
  },
  {
    id: 3,
    image: link,
    tag: 'Activism Basics',
    title: 'Digital Activism: Spreading Awareness',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod...',
  },
]

const Journey = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">

        {/* LEFT CONTENT */}
        <AnimatedSection animation="fade-left">
          <div className="lg:sticky lg:top-20 text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
              Our Journey That's Matter
            </h2>
            <p className="mt-3 sm:mt-4 text-sm text-gray-500 leading-relaxed max-w-md mx-auto lg:mx-0">
              Every movement begins with courage and hope.
              Discover stories showing how unity creates lasting impact.
            </p>
          </div>
        </AnimatedSection>

        {/* RIGHT CONTENT */}
        <div className="space-y-5">
          {cardsData.map((card, index) => (
            <AnimatedSection key={card.id} animation="fade-right" delay={index + 1}>
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 hover-lift rounded-xl">
                <div className="hover-zoom rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full sm:w-[280px] h-[200px] sm:h-[180px] object-cover"
                  />
                </div>

                <div className="flex flex-col justify-center py-1 sm:py-2">
                  <span className="inline-block w-fit mb-2 sm:mb-3 text-xs px-3 py-1 bg-slate-100 rounded-full text-slate-600 font-medium">
                    {card.tag}
                  </span>

                  <h3 className="text-sm sm:text-base font-semibold text-gray-900 leading-snug">
                    {card.title}
                  </h3>

                  <p className="mt-1.5 sm:mt-2 text-sm text-gray-500 leading-relaxed">
                    {card.description}
                  </p>

                  <button className="mt-2 sm:mt-3 text-left text-sm font-medium text-gray-900 hover-underline w-fit">
                    Read More
                  </button>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Journey
