import { motion } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'
import { FiExternalLink } from 'react-icons/fi'

const Projects = () => {

  const projects = [
    {
      title: 'Portfolio Website',
      description: 'Modern responsive portfolio website built using React and Tailwind CSS.',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
      github: 'https://github.com/karanraika03/Portfolio',
      live: 'http://localhost:5174/'
    },

    {
      title: 'E-Commerce UI',
      description: 'Clean ecommerce frontend design with smooth animations and modern layout.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
      github: 'https://github.com/karanraika03/Portfolio',
      live: 'http://localhost:5174/'
    },

    {
      title: 'E-Commerce UI',
      description: 'Clean ecommerce frontend design with smooth animations and modern layout.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
      github: 'https://github.com/karanraika03/Portfolio',
      live: 'http://localhost:5174/'
    }
  ]

  return (
    <section className="min-h-screen bg-[#0f172a] text-white px-6 py-32 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-20 left-10 w-[250px] h-[250px] bg-cyan-500/10 rounded-full blur-3xl"></div>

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
            MY WORK
          </p>

          <h1 className="text-5xl font-bold">
            Featured Projects
          </h1>

        </motion.div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {projects.map((project, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-lg hover:-translate-y-3 duration-300"
            >

              {/* Image */}
              <div className="overflow-hidden">

                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-[230px] object-cover hover:scale-110 duration-500"
                />

              </div>

              {/* Content */}
              <div className="p-6">

                <h2 className="text-2xl font-semibold mb-4">
                  {project.title}
                </h2>

                <p className="text-gray-400 leading-7 mb-6">
                  {project.description}
                </p>

                {/* Buttons */}
                <div className="flex items-center gap-4">

                  <a
                    href={project.github}
                    target="_blank"
                    className="flex items-center gap-2 px-5 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-cyan-400 hover:text-black duration-300"
                  >

                    <FaGithub />

                    GitHub

                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    className="flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 hover:scale-105 duration-300"
                  >

                    <FiExternalLink />

                    Live

                  </a>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Projects