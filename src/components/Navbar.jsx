import { Link, useLocation } from "react-router-dom";
import { motion } from 'framer-motion'

const Navbar = () => {
    const location = useLocation();
    const navItems = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Projects', path: '/projects' },
        { name: 'Contact', path: '/contact' },
    ];
    return (

        <motion.nav

            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}

            transition={{
                duration: 0.8
            }}

            className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[90%] lg:w-[75%]
             backdrop-blur-xl bg-white/10 border border-white/10 shadow-[0px_0px_40px_rgba(139,92,246,0.3)]
             rounded-3xl px-8 py-5 flex items-center justify-between" >


            <h1
                className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent" >
                RAIKA
            </h1>



            <ul className="flex items-center gap-10">

                {navItems.map((item, index) => (

                    <Link
                        key={index}
                        to={item.path} >

                        <li className={`relative text-lg font-medium duration-300 
                        ${location.pathname === item.path
                                ? 'text-cyan-400'
                                : 'text-white hover:text-cyan-300'
                            }`}>

                            {item.name}

                            <span
                                className={`absolute left-0 -bottom-1 h-[3px]
                bg-gradient-to-r from-cyan-400 to-violet-500
                rounded-full duration-300

                ${location.pathname === item.path
                                        ? 'w-full'
                                        : 'w-0'
                                    }`}
                            ></span>

                        </li>

                    </Link>

                ))}

            </ul>

            <Link to="/hireme">
                <button
                    className="px-6 py-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 hover:scale-105 hover:shadow-[0px_0px_30px_rgba(6,182,212,0.8)] 
                    duration-300 text-white font-semibold" >
                    Hire Me
                </button>
            </Link>
        </motion.nav >

    )
}

export default Navbar