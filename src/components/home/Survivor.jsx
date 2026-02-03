import sectionImg from '../../assets/images/section.png'
import AnimatedSection from '../../reuseable/AnimatedSection'

const Survivor = () => {
  return (
    <div
      className="relative pb-20 px-4 min-h-[500px] flex flex-col items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${sectionImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >

      {/* Title */}
      <AnimatedSection animation="fade-up">
        <h2 className="text-white text-3xl md:text-4xl font-bold text-center mb-4">
          Why Survivor Voices Matter
        </h2>
      </AnimatedSection>

      {/* Yellow underline */}
      <AnimatedSection animation="scale-up" delay={1}>
        <div className="w-16 h-1 bg-yellow-500 mb-10"></div>
      </AnimatedSection>

      {/* Glassmorphism card */}
      <AnimatedSection animation="fade-up" delay={2}>
        <div className="relative z-10 max-w-3xl w-full mx-auto backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8 md:p-12 hover-glow">
          <p className="text-white text-center text-lg md:text-xl mb-6">
            Survivors bring insight that cannot be learned from textbooks alone.
          </p>
          <p className="text-gray-300 text-center text-sm md:text-base">
            By centring lived experience, we help organisations develop safer, more informed, and more
            effective approaches to safeguarding and support.
          </p>
        </div>
      </AnimatedSection>
    </div>
  )
}

export default Survivor
