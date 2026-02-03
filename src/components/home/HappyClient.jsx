import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import TestimonialCard from './TestimonialCard'
import AnimatedSection from '../../reuseable/AnimatedSection'

const testimonials = [
  {
    id: 1,
    name: 'David Smith',
    role: 'Founder & Leader',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    text: "I recently worked with dixom for my home renovation project, and I couldn't be happier with the results.",
    rating: 4
  },
  {
    id: 2,
    name: 'David Smith',
    role: 'Founder & Leader',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    text: "I recently worked with dixom for my home renovation project, and I couldn't be happier with the results.",
    rating: 4
  },
  {
    id: 3,
    name: 'David Smith',
    role: 'Founder & Leader',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    text: "I recently worked with dixom for my home renovation project, and I couldn't be happier with the results.",
    rating: 4
  },
  {
    id: 4,
    name: 'David Smith',
    role: 'Founder & Leader',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    text: "I recently worked with dixom for my home renovation project, and I couldn't be happier with the results.",
    rating: 4
  }
]

const HappyClient = () => {
  return (
    <section className="py-16 px-5 ">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection animation="fade-up">
          <h2 className="text-center text-3xl font-semibold mb-10 text-gray-800">
            Happy Client Says About Us
          </h2>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={1}>
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          // pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            640: {
              slidesPerView: 2
            },
            1024: {
              slidesPerView: 3
            }
          }}
          className="pb-12"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} />
            </SwiperSlide>
          ))}
        </Swiper>
        </AnimatedSection>
      </div>
    </section>
  )
}

export default HappyClient
