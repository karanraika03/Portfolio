import { Link } from 'react-router-dom'
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa'

const Footer = () => {

  const navLinks = [
    {
      name: 'Home',
      path: '/'
    },
    {
      name: 'About',
      path: '/about'
    },
    {
      name: 'Projects',
      path: '/projects'
    },
    {
      name: 'Contact',
      path: '/contact'
    }
  ]

  return (
    <footer className="bg-[#0b1120] border-t border-white/10 text-white px-6 py-10">

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">

        <div className="text-center lg:text-left">

          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent mb-3">
            RAIKA
          </h1>

          <p className="text-gray-400 max-w-[350px] leading-7">
            Building modern and visually attractive web experiences using React and modern frontend technologies.
          </p>

        </div>

        <ul className="flex items-center gap-8 text-gray-300">

          {navLinks.map((link, index) => (
            <Link
              key={index}
              to={link.path}
              className="hover:text-cyan-400 duration-300"
            >
              {link.name}
            </Link>
          ))}

        </ul>
        <div className="flex items-center gap-5">

          <a
            href="https://github.com/"
            target="_blank"
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xl hover:bg-cyan-400 hover:text-black duration-300"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xl hover:bg-cyan-400 hover:text-black duration-300"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://instagram.com/"
            target="_blank"
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xl hover:bg-cyan-400 hover:text-black duration-300"
          >
            <FaInstagram />
          </a>

        </div>

      </div>

      <div className="border-t border-white/10 mt-10 pt-6 text-center text-gray-500">
        © 2026 RAIKA. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer