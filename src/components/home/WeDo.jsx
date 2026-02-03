import { NavLink } from 'react-router-dom'
import first from '../../assets/images/first.png'
import second from '../../assets/images/second.png'
import third from '../../assets/images/third.jpg'
import AnimatedSection from '../../reuseable/AnimatedSection'

const WeDo = () => {
  return (
    <section className="pt-16 md:pt-24 bg-white max-w-7xl mx-auto px-4 md:px-8 lg:px-16 ">
      {/* Gold background container with rounded top */}
      <AnimatedSection animation="fade-up">
        <div className="bg-[#BF9B4F] pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-15 rounded-2xl">
          <div className=" px-4 md:px-8 lg:px-16">
            {/* Header */}
            <div className="text-center mb-10 md:mb-14">
              {/* Badge */}
              <span className="inline-block bg-[#E8D9B5] text-[#8B7635] text-sm font-medium px-4 py-1.5 rounded-full mb-4">
                What We do
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                Our Impact & Services
              </h2>
              <p className="text-white text-sm md:text-base max-w-xl mx-auto">
                We use lived experience to inform, educate, and challenge existing narratives around child sexual abuse and exploitation.
              </p>
            </div>

          {/* Bento Grid - Desktop */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-3 gap-5">
              {/* Column 1 - Left */}
              <div className="flex flex-col gap-5">
                {/* Top Left - Image 1 (shorter) */}
                <NavLink to="/" className="rounded-3xl overflow-hidden h-[200px] block">
                  <img src={first} alt="Meeting room" className="w-full h-full object-cover" />
                </NavLink>
                {/* Bottom Left - Card 2: Training & Workshops (taller) */}
                <div className="bg-white rounded-3xl p-6 min-h-[370px] flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#1F2937] mb-3">
                      Training & Workshops
                    </h3>
                    <p className="text-[#6B7280] text-sm leading-relaxed">
                      We deliver trauma-informed training for professionals and students, including social workers, teachers, health professionals, and safeguarding teams. Our sessions help participants better understand abuse, its impact, and how to respond appropriately and compassionately.
                    </p>
                  </div>
                  <a href="#" className="inline-flex items-center gap-2 text-[#1F2937] text-sm font-medium mt-4 hover:gap-3 transition-all underline underline-offset-2">
                    Learn More
                  </a>
                </div>
              </div>

              {/* Column 2 - Center */}
              <div className="flex flex-col gap-5">
                {/* Top Center - Card 1: Talks & Presentations (offset down) */}
                <div className="bg-white rounded-3xl p-6 min-h-[350px] flex flex-col justify-between ">
                  <div>
                    <h3 className="text-lg font-bold text-[#1F2937] mb-3">
                      Talks & Presentations
                    </h3>
                    <p className="text-[#6B7280] text-sm leading-relaxed">
                      We provide talks and presentations at conferences, universities, and events, offering survivor perspectives that challenge myths and stereotypes around abuse and exploitation.
                    </p>
                  </div>
                  <a href="#" className="inline-flex items-center gap-2 text-[#1F2937] text-sm font-medium mt-4 hover:gap-3 transition-all underline underline-offset-2">
                    Learn More
                  </a>
                </div>
                {/* Bottom Center - Image 2 (shorter) */}
                <div className="rounded-3xl overflow-hidden h-[220px]">
                  <img src={second} alt="Speaker presenting" className="w-full h-full object-cover" />
                </div>
              </div>

              {/* Column 3 - Right */}
              <div className="flex flex-col gap-5">
                {/* Top Right - Image 3 (shorter) */}
                <div className="rounded-3xl overflow-hidden h-[200px]">
                  <img src={third} alt="Outdoor event" className="w-full h-full object-cover" />
                </div>
                {/* Bottom Right - Card 3: Campaigning & Advocacy (taller) */}
                <div className="bg-white rounded-3xl p-6 min-h-[370px] flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#1F2937] mb-3">
                      Campaigning & Advocacy
                    </h3>
                    <p className="text-[#6B7280] text-sm leading-relaxed">
                      We work to reduce stigma, influence policy, and improve the systems that interact with victims and survivors, ensuring responses are survivor-focused and respectful.
                    </p>
                  </div>
                  <a href="#" className="inline-flex items-center gap-2 text-[#1F2937] text-sm font-medium mt-4 hover:gap-3 transition-all underline underline-offset-2">
                    Learn More
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile/Tablet Grid */}
          <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Image 1 */}
            <div className="rounded-2xl overflow-hidden h-40 sm:h-44">
              <img src={first} alt="Meeting room" className="w-full h-full object-cover" />
            </div>

            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-5 flex flex-col justify-between min-h-[180px]">
              <div>
                <h3 className="text-base font-bold text-[#1F2937] mb-2">Talks & Presentations</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">
                  We provide talks and presentations at conferences, universities, and events, offering survivor perspectives.
                </p>
              </div>
              <a href="#" className="inline-flex items-center gap-2 text-[#1F2937] text-sm font-medium mt-3 underline underline-offset-2">
                Learn More
              </a>
            </div>

            {/* Image 3 */}
            <div className="rounded-2xl overflow-hidden h-40 sm:h-44">
              <img src={third} alt="Outdoor event" className="w-full h-full object-cover" />
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-5 flex flex-col justify-between min-h-[180px]">
              <div>
                <h3 className="text-base font-bold text-[#1F2937] mb-2">Training & Workshops</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">
                  We deliver trauma-informed training for professionals and students, including social workers and teachers.
                </p>
              </div>
              <a href="#" className="inline-flex items-center gap-2 text-[#1F2937] text-sm font-medium mt-3 underline underline-offset-2">
                Learn More
              </a>
            </div>

            {/* Image 2 */}
            <div className="rounded-2xl overflow-hidden h-40 sm:h-44">
              <img src={second} alt="Speaker presenting" className="w-full h-full object-cover" />
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl p-5 flex flex-col justify-between min-h-[180px]">
              <div>
                <h3 className="text-base font-bold text-[#1F2937] mb-2">Campaigning & Advocacy</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">
                  We work to reduce stigma, influence policy, and improve the systems that interact with victims and survivors.
                </p>
              </div>
              <a href="#" className="inline-flex items-center gap-2 text-[#1F2937] text-sm font-medium mt-3 underline underline-offset-2">
                Learn More
              </a>
            </div>
          </div>

        </div>
      </div>
      </AnimatedSection>
    </section>
  )
}

export default WeDo
