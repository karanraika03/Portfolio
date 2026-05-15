import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaInstagram, FaPhoneAlt } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'

const Contact = () => {
  return (
    <section className="min-h-screen bg-[#0f172a] text-white px-6 py-32 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-10 left-10 w-[250px] h-[250px] bg-cyan-500/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-10 right-10 w-[250px] h-[250px] bg-violet-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >

          <p className="text-cyan-400 tracking-widest mb-4">
            CONTACT
          </p>

          <h1 className="text-5xl font-bold">
            Let's Work Together
          </h1>

          <p className="text-gray-400 mt-6 max-w-[700px] mx-auto leading-8">
            Feel free to contact me for collaborations, freelance projects or frontend development opportunities.
          </p>

        </motion.div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          <motion.a
            href="mailto:karanraika251@gmail.com"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center backdrop-blur-lg hover:-translate-y-3 hover:border-cyan-400 duration-300"
          >

            <div className="w-16 h-16 mx-auto rounded-full bg-cyan-400/10 flex items-center justify-center text-3xl text-cyan-400 mb-6">
              <MdEmail />
            </div>

            <h2 className="text-2xl font-semibold mb-3">
              Email
            </h2>

            <p className="text-gray-400 break-all">
              karanraika251@gmail.com
            </p>

          </motion.a>

          <motion.a
            href="tel:+919518605270"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center backdrop-blur-lg hover:-translate-y-3 hover:border-cyan-400 duration-300"
          >

            <div className="w-16 h-16 mx-auto rounded-full bg-cyan-400/10 flex items-center justify-center text-3xl text-cyan-400 mb-6">
              <FaPhoneAlt />
            </div>

            <h2 className="text-2xl font-semibold mb-3">
              Phone
            </h2>

            <p className="text-gray-400">
              +91 9518605270
            </p>

          </motion.a>

          <motion.a
            href="https://github.com/karanraika03"
            target="_blank"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center backdrop-blur-lg hover:-translate-y-3 hover:border-cyan-400 duration-300"
          >

            <div className="w-16 h-16 mx-auto rounded-full bg-cyan-400/10 flex items-center justify-center text-3xl text-cyan-400 mb-6">
              <FaGithub />
            </div>

            <h2 className="text-2xl font-semibold mb-3">
              GitHub
            </h2>

            <p className="text-gray-400">
              github.com/karanraika03
            </p>

          </motion.a>
          
          <motion.a
            href="https://linkedin.com/in/karanraika"
            target="_blank"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center backdrop-blur-lg hover:-translate-y-3 hover:border-cyan-400 duration-300"
          >

            <div className="w-16 h-16 mx-auto rounded-full bg-cyan-400/10 flex items-center justify-center text-3xl text-cyan-400 mb-6">
              <FaLinkedin />
            </div>

            <h2 className="text-2xl font-semibold mb-3">
              LinkedIn
            </h2>

            <p className="text-gray-400">
              linkedin.com/in/karanraika
            </p>

          </motion.a>

        </div>

      </div>

    </section>
  )
}

export default Contact