import { motion } from 'framer-motion'
import { FaLaptopCode, FaPaintBrush, FaRocket } from 'react-icons/fa'

const HireMe = () => {
  return (
    <section className="min-h-screen bg-[#0f172a] text-white px-6 py-32 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-10 left-10 w-[250px] h-[250px] bg-cyan-500/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-10 right-10 w-[250px] h-[250px] bg-violet-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >

          <p className="text-cyan-400 tracking-widest mb-4">
            HIRE ME
          </p>

          <h1 className="text-5xl font-bold mb-6">
            Let's Build Something Amazing
          </h1>

          <p className="text-gray-400 max-w-[750px] mx-auto leading-8 text-lg">
            I create modern, responsive and visually attractive websites using React and Tailwind CSS with smooth user experiences and clean design.
          </p>

        </motion.div>

        {/* Services */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">

          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg hover:-translate-y-3 hover:border-cyan-400 duration-300"
          >

            <div className="w-16 h-16 rounded-2xl bg-cyan-400/10 flex items-center justify-center text-3xl text-cyan-400 mb-6">
              <FaLaptopCode />
            </div>

            <h2 className="text-2xl font-semibold mb-4">
              Frontend Development
            </h2>

            <p className="text-gray-400 leading-7">
              Responsive and modern websites using React, Tailwind CSS and clean frontend architecture.
            </p>

          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg hover:-translate-y-3 hover:border-cyan-400 duration-300"
          >

            <div className="w-16 h-16 rounded-2xl bg-violet-400/10 flex items-center justify-center text-3xl text-violet-400 mb-6">
              <FaPaintBrush />
            </div>

            <h2 className="text-2xl font-semibold mb-4">
              UI / UX Design
            </h2>

            <p className="text-gray-400 leading-7">
              Attractive user interfaces with smooth animations, modern layouts and premium user experience.
            </p>

          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg hover:-translate-y-3 hover:border-cyan-400 duration-300"
          >

            <div className="w-16 h-16 rounded-2xl bg-pink-400/10 flex items-center justify-center text-3xl text-pink-400 mb-6">
              <FaRocket />
            </div>

            <h2 className="text-2xl font-semibold mb-4">
              Fast Performance
            </h2>

            <p className="text-gray-400 leading-7">
              Optimized websites with clean code structure, responsiveness and smooth performance.
            </p>

          </motion.div>

        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-cyan-500/10 to-violet-500/10 border border-white/10 rounded-3xl p-12 text-center backdrop-blur-lg"
        >

          <h1 className="text-4xl font-bold mb-6">
            Have a project in mind?
          </h1>

          <p className="text-gray-400 text-lg leading-8 max-w-[700px] mx-auto mb-10">
            Let's work together and create a modern website that stands out with clean design and smooth user experience.
          </p>

          <a
            href="mailto:yourmail@gmail.com"
            className="inline-block px-10 py-4 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 font-semibold hover:scale-105 hover:shadow-[0px_0px_30px_rgba(6,182,212,0.6)] duration-300"
          >

            Contact Now

          </a>

        </motion.div>

      </div>

    </section>
  )
}

export default HireMe