import { motion } from 'framer-motion'
import myPhoto from '../assets/me.jpeg'

const About = () => {
  return (
    <section className="min-h-screen bg-[#0f172a] text-white px-6 py-32 flex items-center justify-center relative overflow-hidden">

      <div className="absolute top-20 right-10 w-[250px] h-[250px] bg-cyan-500/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-10 left-10 w-[250px] h-[250px] bg-violet-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-20 items-center z-10">

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >

          <div className="relative">

            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-violet-500 rounded-3xl blur-2xl opacity-30"></div>

            <img
              src={myPhoto}
              alt="about"
              className="relative w-[320px] rounded-3xl border border-white/10"
            />

          </div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p className="text-cyan-400 text-lg tracking-widest mb-4">
            ABOUT ME
          </p>

          <h1 className="text-5xl font-bold leading-tight mb-6">
            Creating modern websites with clean user experiences.
          </h1>

          <p className="text-gray-300 text-lg leading-8 mb-6">
            I'm a frontend developer passionate about building modern, responsive and interactive websites using React and Tailwind CSS.
          </p>

          <p className="text-gray-400 leading-8 mb-10">
            I enjoy creating visually attractive interfaces with smooth animations and clean layouts that improve user experience and performance.
          </p>

          <div className="grid grid-cols-2 gap-6">

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-lg">
              <h2 className="text-3xl font-bold text-cyan-400 mb-2">
                1+
              </h2>

              <p className="text-gray-300">
                Years Experience
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-lg">
              <h2 className="text-3xl font-bold text-violet-400 mb-2">
                10+
              </h2>

              <p className="text-gray-300">
                Projects Completed
              </p>
            </div>

          </div>

        </motion.div>

      </div>

    </section>
  )
}

export default About