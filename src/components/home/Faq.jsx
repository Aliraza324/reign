import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import AnimatedSection from '../../reuseable/AnimatedSection'

const faqData = [
  {
    id: 1,
    question: 'Who is The Reign Collective?',
    answer:
      'The Reign Collective is a UK-based, survivor-led organisation run by adults with lived experience of child sexual abuse and exploitation. We use our experiences to educate, train, and advocate for better systems and responses.',
  },
  {
    id: 2,
    question: 'Who are your training sessions for?',
    answer:
      'Our training sessions are designed for professionals working with children and young people, including social workers, educators, healthcare providers, and law enforcement.',
  },
  {
    id: 3,
    question: 'What makes your work survivor-led?',
    answer:
      'Our work is survivor-led because all our programs and initiatives are developed and delivered by individuals who have lived experience of child sexual abuse and exploitation.',
  },
  {
    id: 4,
    question: 'Do you provide talks or presentations for events and conferences?',
    answer:
      'Yes, we provide talks and presentations for various events, conferences, and organizations to raise awareness and share our expertise.',
  },
  {
    id: 5,
    question: 'How can we work with or support you?',
    answer:
      'You can work with us by booking training sessions, inviting us to speak at events, partnering on projects, or supporting our mission through donations.',
  },
]

const Faq = () => {
  const [openId, setOpenId] = useState(1)

  const toggleFaq = (id) => {
    setOpenId(openId === id ? null : id)
  }

  return (
    <section
      className="py-16 px-4"
      style={{
        background: 'linear-gradient(to top,#A9DE5900 0%,  #BF9B4F 50% )',
      }}
    >
      <div className="max-w-3xl mx-auto">
        <AnimatedSection animation="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-10">
            Questions & Answers
          </h2>
        </AnimatedSection>

        <div className="space-y-3">
          {faqData.map((faq, index) => (
            <AnimatedSection key={faq.id} animation="fade-up" delay={index + 1}>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl overflow-hidden hover-lift">
              <button
                onClick={() => toggleFaq(faq.id)}
                className="w-full flex items-center justify-between px-5 py-4 text-left"
              >
                <span className="text-sm md:text-base font-medium text-gray-900">
                  {faq.question}
                </span>
                <span
                  className="w-6 h-6 flex items-center justify-center rounded-full text-white flex-shrink-0 ml-4 transition-transform duration-300"
                  style={{ backgroundColor: '#BF9B4F' }}
                >
                  {openId === faq.id ? <Minus size={14} /> : <Plus size={14} />}
                </span>
              </button>

              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  openId === faq.id ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-5 pb-4">
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Faq
